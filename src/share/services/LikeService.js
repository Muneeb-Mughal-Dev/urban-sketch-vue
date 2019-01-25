import BackendService from './BackendService';
import Like from '../models/Like';

export default class LikeService extends BackendService {
  convertLike(data) {
    var like = new Like();
    like.userId = data.user_id;

    return like;
  }

  /**
   *
   * @param {userId, sketchId, value} item
   * value: 1-like , 0-unlike
   */
  add(item) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.post('like', {
          user_id: item.userId,
          sketch_id: item.sketchId,
          value: item.value
        })
        .then(response => {
          var data = response.data;
          return resolve(data.results);
        })
        .catch(error => {
          return reject(error);
        });
    })
  }
}
