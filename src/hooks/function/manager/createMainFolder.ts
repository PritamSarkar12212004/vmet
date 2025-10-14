import RNFS from 'react-native-fs';

const createMainFolder = async () => {
  try {
    const downloadPath = RNFS.DownloadDirectoryPath;
    const vmetPath = `${downloadPath}/Vmet`;
    const exists = await RNFS.exists(vmetPath);
    if (!exists) {
      await RNFS.mkdir(vmetPath);
    }
    return vmetPath;
  } catch (error) {
    console.log('Error checking or creating vmet folder:', error.message);
  }
};

export default createMainFolder;
