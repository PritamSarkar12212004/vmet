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
      console.log(res.data.data);
      setData(res.data.data);
      setLoadeing(false);
    })
    .catch(err => {
      console.log(err);
      setLoadeing(false);
    });
};

export default useYoutubeDownloadCall;
