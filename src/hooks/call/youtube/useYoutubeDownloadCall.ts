import ApiPath from '../../../constant/api/ApiPath';
import api from '../../../utils/api/backend/api';

const useYoutubeDownloadCall = async (
  url: string,
  setData: any,
  setLoadeing: any,
) => {
  api
    .post(ApiPath.univarsal.info, {
      url: url,
    })
    .then(res => {
      setData(res.data.data);
      console.log(res.data.data);
      setLoadeing(false);
    })
    .catch(err => {
      console.log(err);
      setLoadeing(false);
    });
};

export default useYoutubeDownloadCall;
