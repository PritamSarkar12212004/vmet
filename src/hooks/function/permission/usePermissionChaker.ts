import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';
import { Platform } from 'react-native';

const useStoragePermission = async () => {
  if (Platform.OS !== 'android') return;
  let readPermission, writePermission;
  if (Platform.Version >= 33) {
    readPermission = await check(PERMISSIONS.ANDROID.READ_MEDIA_VIDEO);
    if (readPermission === RESULTS.DENIED) {
      readPermission = await request(PERMISSIONS.ANDROID.READ_MEDIA_VIDEO);
    }
  } else {
    readPermission = await check(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
    writePermission = await check(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
    if (readPermission === RESULTS.DENIED) {
      readPermission = await request(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
    }
    if (writePermission === RESULTS.DENIED) {
      writePermission = await request(
        PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
      );
    }
  }

  if (
    readPermission === RESULTS.BLOCKED ||
    writePermission === RESULTS.BLOCKED
  ) {
    return false;
  }

  if (
    readPermission === RESULTS.GRANTED &&
    (Platform.Version >= 33 || writePermission === RESULTS.GRANTED)
  ) {
    return true;
  }

  return false;
};

export default useStoragePermission;
