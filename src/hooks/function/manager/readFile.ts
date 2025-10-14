import RNFS from 'react-native-fs';

const readFile = async (file: string) => {
  try {
    const downloadPath = RNFS.DownloadDirectoryPath;
    const vmetPath = `${downloadPath}/Vmet/${file}`;
    const exists = await RNFS.exists(vmetPath);
    if (exists) return vmetPath;
    else return 'no file here';
  } catch (error) {
    console.log('Error checking or creating vmet folder:', error.message);
  }
};

export default readFile;
