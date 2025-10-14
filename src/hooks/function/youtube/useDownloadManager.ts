import { useState, useRef, useEffect } from 'react';
import { Platform, PermissionsAndroid, Alert } from 'react-native';
import RNFS from 'react-native-fs';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

const useDownloadManager = () => {
  const [downloadState, setDownloadState] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [downloadSpeed, setDownloadSpeed] = useState('0 KB/s');
  const [downloadedSize, setDownloadedSize] = useState('0 MB');
  const [totalSize, setTotalSize] = useState('0 MB');
  const [currentTask, setCurrentTask] = useState(null);

  const downloadTaskRef = useRef(null);
  const progressIntervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const lastBytesRef = useRef(0);

  // Custom folder path
  const CUSTOM_FOLDER = 'YouTubeDownloads';

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
      if (downloadTaskRef.current) {
        downloadTaskRef.current.promise.cancel();
      }
    };
  }, []);

  const requestStoragePermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        ]);

        return (
          granted['android.permission.WRITE_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted['android.permission.READ_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED
        );
      } else {
        // iOS permission handling
        const permission = PERMISSIONS.IOS.MEDIA_LIBRARY;
        const result = await check(permission);

        if (result === RESULTS.DENIED) {
          const requestResult = await request(permission);
          return requestResult === RESULTS.GRANTED;
        }

        return result === RESULTS.GRANTED;
      }
    } catch (error) {
      console.error('Permission error:', error);
      return false;
    }
  };

  const createCustomFolder = async () => {
    try {
      let folderPath;

      if (Platform.OS === 'android') {
        folderPath = `${RNFS.ExternalStorageDirectoryPath}/${CUSTOM_FOLDER}`;
      } else {
        folderPath = `${RNFS.DocumentDirectoryPath}/${CUSTOM_FOLDER}`;
      }

      const folderExists = await RNFS.exists(folderPath);
      if (!folderExists) {
        await RNFS.mkdir(folderPath);
        console.log('Folder created:', folderPath);
      }

      return folderPath;
    } catch (error) {
      console.error('Folder creation error:', error);
      // Fallback to default download directory
      return RNFS.DownloadDirectoryPath;
    }
  };

  const getSafeFileName = (title, extension = 'mp4') => {
    // Remove special characters and create safe filename
    const safeTitle = title
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .replace(/\s+/g, '_')
      .substring(0, 50);

    return `${safeTitle}_${Date.now()}.${extension}`;
  };

  const formatFileSize = bytes => {
    if (!bytes || bytes === 0) return '0 B';

    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return (bytes / Math.pow(1024, i)).toFixed(2) + ' ' + sizes[i];
  };

  const calculateDownloadSpeed = (currentBytes, startTime) => {
    const currentTime = Date.now();
    const timeElapsed = (currentTime - startTime) / 1000; // in seconds
    const bytesPerSecond = currentBytes / timeElapsed;

    if (bytesPerSecond > 1024 * 1024) {
      return (bytesPerSecond / (1024 * 1024)).toFixed(2) + ' MB/s';
    } else if (bytesPerSecond > 1024) {
      return (bytesPerSecond / 1024).toFixed(2) + ' KB/s';
    } else {
      return bytesPerSecond.toFixed(2) + ' B/s';
    }
  };

  const startDownload = async (url, videoInfo) => {
    try {
      const hasPermission = await requestStoragePermission();
      if (!hasPermission) {
        Alert.alert(
          'Permission Required',
          'Storage permission is needed to download videos',
        );
        return false;
      }

      setDownloadState('downloading');
      setProgress(0);
      setDownloadSpeed('0 KB/s');

      const folderPath = await createCustomFolder();
      const fileName = getSafeFileName(videoInfo.title);
      const filePath = `${folderPath}/${fileName}`;

      // Check if file already exists
      const fileExists = await RNFS.exists(filePath);
      if (fileExists) {
        Alert.alert(
          'File Exists',
          'A file with this name already exists. Do you want to overwrite it?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Overwrite',
              onPress: () => proceedWithDownload(url, filePath, videoInfo),
            },
          ],
        );
        return true;
      }

      return await proceedWithDownload(url, filePath, videoInfo);
    } catch (error) {
      console.error('Download start error:', error);
      setDownloadState('error');
      Alert.alert('Error', 'Failed to start download: ' + error.message);
      return false;
    }
  };

  const proceedWithDownload = async (url, filePath, videoInfo) => {
    try {
      startTimeRef.current = Date.now();
      lastBytesRef.current = 0;

      // Start progress tracking
      progressIntervalRef.current = setInterval(() => {
        if (downloadTaskRef.current) {
          const jobId = downloadTaskRef.current.jobId;
          RNFS.getFSInfo().then(info => {
            // We can't get real progress without jobId details, so we'll simulate
            // In real implementation, you might want to track this differently
          });
        }
      }, 1000);

      const downloadOptions = {
        fromUrl: url,
        toFile: filePath,
        background: true,
        discretionary: true,
        progress: res => {
          const bytesWritten = res.bytesWritten;
          const contentLength = res.contentLength;

          // Calculate progress
          const percentage =
            contentLength > 0 ? (bytesWritten / contentLength) * 100 : 0;
          setProgress(percentage);

          // Calculate download speed
          const speed = calculateDownloadSpeed(
            bytesWritten,
            startTimeRef.current,
          );
          setDownloadSpeed(speed);

          // Update sizes
          setDownloadedSize(formatFileSize(bytesWritten));
          setTotalSize(formatFileSize(contentLength));

          lastBytesRef.current = bytesWritten;
        },
      };

      downloadTaskRef.current = RNFS.downloadFile(downloadOptions);

      setCurrentTask({
        url,
        filePath,
        videoInfo,
        jobId: downloadTaskRef.current.jobId,
      });

      const result = await downloadTaskRef.current.promise;

      if (result.statusCode === 200) {
        setDownloadState('completed');
        setProgress(100);

        // Clear interval
        if (progressIntervalRef.current) {
          clearInterval(progressIntervalRef.current);
        }

        return {
          success: true,
          filePath,
          fileName: filePath.split('/').pop(),
          fileSize: result.bytesWritten,
        };
      } else {
        throw new Error(`Download failed with status: ${result.statusCode}`);
      }
    } catch (error) {
      console.error('Download error:', error);
      setDownloadState('error');

      // Clear interval
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }

      throw error;
    }
  };

  const pauseDownload = async () => {
    try {
      if (downloadTaskRef.current) {
        // React Native FS doesn't have direct pause method
        // We'll cancel the download and save the current progress
        downloadTaskRef.current.promise.cancel();
        downloadTaskRef.current = null;

        setDownloadState('paused');

        if (progressIntervalRef.current) {
          clearInterval(progressIntervalRef.current);
        }

        return true;
      }
      return false;
    } catch (error) {
      console.error('Pause error:', error);
      return false;
    }
  };

  const resumeDownload = async () => {
    try {
      if (currentTask && downloadState === 'paused') {
        // For resume, we need to implement range requests
        // This is a simplified version - in production you'd need proper range handling
        return await startDownload(currentTask.url, currentTask.videoInfo);
      }
      return false;
    } catch (error) {
      console.error('Resume error:', error);
      return false;
    }
  };

  const cancelDownload = async () => {
    try {
      if (downloadTaskRef.current) {
        downloadTaskRef.current.promise.cancel();
        downloadTaskRef.current = null;
      }

      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }

      setDownloadState('idle');
      setProgress(0);
      setDownloadSpeed('0 KB/s');
      setDownloadedSize('0 MB');
      setTotalSize('0 MB');
      setCurrentTask(null);

      return true;
    } catch (error) {
      console.error('Cancel error:', error);
      return false;
    }
  };

  const getDownloadInfo = () => {
    return {
      state: downloadState,
      progress,
      speed: downloadSpeed,
      downloaded: downloadedSize,
      total: totalSize,
      currentTask,
    };
  };

  return {
    // States
    downloadState,
    progress,
    downloadSpeed,
    downloadedSize,
    totalSize,

    // Methods
    startDownload,
    pauseDownload,
    resumeDownload,
    cancelDownload,
    getDownloadInfo,

    // Constants
    CUSTOM_FOLDER,
  };
};

export default useDownloadManager;
