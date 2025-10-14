import RNFS from 'react-native-fs';
import axios from 'axios';
import { PermissionsAndroid, Platform } from 'react-native';

const useVideoDownloaderFun = async (streamUrl: any) => {
  console.log('downloading');
  try {
    if (!streamUrl) {
      console.log('❌ streamUrl missing');
      return;
    }

    // 1️⃣ Android me storage permission lo
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message: 'App needs access to your storage to download videos.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );

      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        console.log('❌ Storage permission denied');
        return;
      }
    }

    // 2️⃣ stream_url backend pe bhejna (download karne ke liye)
    const res = await axios.post(
      'http://<your-backend>/api/youtube/stream-download',
      {
        streaming_url: streamUrl,
      },
    );

    // 3️⃣ Backend se file URL milega
    const fileUrl = res.data.file;
    if (!fileUrl) {
      console.log('❌ Backend did not return file URL');
      return;
    }

    // 4️⃣ Custom folder path define karo
    const folderPath = `${RNFS.DownloadDirectoryPath}/Vmet`;

    const exists = await RNFS.exists(folderPath);
    if (!exists) {
      await RNFS.mkdir(folderPath);
      console.log('📁 Created folder:', folderPath);
    }

    // 5️⃣ Final destination file path
    const destPath = `${folderPath}/video_${Date.now()}.mp4`;

    // 6️⃣ Download file from backend
    const download = RNFS.downloadFile({
      fromUrl: fileUrl,
      toFile: destPath,
      progressDivider: 5,
      begin: () => console.log('⬇️ Download started...'),
      progress: data => {
        const progressPercent = (data.bytesWritten / data.contentLength) * 100;
        console.log(`📥 Download progress: ${progressPercent.toFixed(2)}%`);
      },
    });

    await download.promise;
    console.log('✅ Video saved at:', destPath);
  } catch (err) {
    console.log('❌ Download failed:', err.message);
  }
};

export default useVideoDownloaderFun;
