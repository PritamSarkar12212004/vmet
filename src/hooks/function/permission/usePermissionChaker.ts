import { request, PERMISSIONS, check } from 'react-native-permissions';

const usePermissionChaker = async () => {
  request(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE).then(status => {
    console.log(status);
  });
};

export default usePermissionChaker;
