import BackendService from './BackendService';
import Comment from '../models/Comment';

export default class CommentService extends BackendService {
  convertComment(data) {
    var comment = new Comment();
    comment.id = data.comment_id;
    comment.name = data.name;
    comment.email = data.email;
    comment.imageUrl = data.image_url;
    comment.value = data.value;
    comment.userId = data.id;

    return comment;
  }

  /**
   *
   * @param {sketchId, userId, value} item
   */
  add(item) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.post('comment', {
          sketch_id: item.sketchId,
          user_id: item.userId,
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

  delete(commentId) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.delete(`comment/${commentId}`)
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
