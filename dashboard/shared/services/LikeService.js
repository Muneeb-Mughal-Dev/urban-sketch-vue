import BackendService from './BackendService';

export default class LikeService extends BackendService {
  convertLike(data) {
    var like = {};
    like.userId = data.user_id;

    return like;
  }
}
