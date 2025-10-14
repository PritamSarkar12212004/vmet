import ApiPath from '../../../constant/api/ApiPath';
import api from '../../../utils/api/backend/api';

const useYoutubeVideoDownloader = async (
  url: any,
  qaulity: any,
  setLoading: any,
  setVideo: any,
) => {
  try {
    const text = qaulity;
    const resultQuality = text.replace('qaulity', '').trim();

    const res = await api.post(ApiPath.youtube.download.video, {
      url: url,
      quality: resultQuality,
    });

    setVideo(res.data);
    setLoading(false);
    return res.data;
  } catch (err) {
    console.log(err);
    setLoading(false);
    return null;
  }
};

export default useYoutubeVideoDownloader;
