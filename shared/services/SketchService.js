import BackendService from './BackendService';
import { UserService, CommentService, FavouriteService, LikeService } from '.';

export default class SketchService extends BackendService {
  convertSketch(data, users = [], comments = [], favourites = [], likes = []) {
    var sketch = {};
    sketch.id = data.id;
    sketch.name = data.name;
    sketch.url = data.url;
    sketch.userId = data.user_id;
    sketch.pinId = !!!users || users.length == 0 ?  null : users[0].pin_id;
    sketch.pinName = data.pin_name;
    sketch.longitude = data.longitude;
    sketch.latitude = data.latitude;
    sketch.createdAt = data.created_at;
    sketch.updatedAt = data.updated_at;
    sketch.user = !!!users || users.length == 0 ?  {} : UserService.convertUserForSketch(users[0]);
    sketch.comments = [];
    sketch.favourites = [];
    sketch.likes = [];
    comments.forEach(item => {
      sketch.comments.push(CommentService.convertComment(item));
    });

    favourites.forEach(item => {
      sketch.favourites.push(FavouriteService.convertFavourite(item));
    });

    likes.forEach(item => {
      sketch.likes.push(LikeService.convertLike(item));
    });

    return sketch;
  }

  async getAll () {
    let response = await this.apiClient.get('sketches');
    var data = response.data.results;
    var result = [];

    data.forEach(item => {
      result.push(this.convertSketch(item.sketch_info, item.user));
    });

    return result;
  }

  async getSketchById(sketchId) {
    var url = `sketch/${sketchId}`;
    let response = await this.apiClient.get(url);
    var data = response.data.results;
    var result = {};
    if (data && data.sketch_info) {
      result = this.convertSketch(data.sketch_info[0], data.user, data.comments, data.favourites, data.likes);
    }
    return result;
  }
}
