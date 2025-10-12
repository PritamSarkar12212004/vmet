import Clipboard from '@react-native-clipboard/clipboard';

const useClipboardFunc = async () => {
  const text = await Clipboard.getString();
  return text;
};

export default useClipboardFunc;
