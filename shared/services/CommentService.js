import BackendService from './BackendService';

export default class CommentService extends BackendService {
  convertComment(data) {
    var comment = {};
    comment.id = data.comment_id;
    comment.name = data.name;
    comment.email = data.email;
    comment.imageUrl = data.image_url;
    comment.value = data.value;
    comment.userId = data.id;

    return comment;
  }
}
