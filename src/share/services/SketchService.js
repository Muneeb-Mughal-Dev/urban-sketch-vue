import BackendService from './BackendService';
import Sketch from '../models/Sketch';
import { UserService, CommentService, FavouriteService, LikeService, TagService } from '.';

export default class SketchService extends BackendService {
  convertSketch(data, users = [], comments = [], favourites = [], likes = [], tags = []) {
    var sketch = new Sketch();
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
    sketch.tags = [];

    comments.forEach(item => {
      sketch.comments.push(CommentService.convertComment(item));
    });

    favourites.forEach(item => {
      sketch.favourites.push(FavouriteService.convertFavourite(item));
    });

    likes.forEach(item => {
      sketch.likes.push(LikeService.convertLike(item));
    });

    tags.forEach(item => {
      sketch.tags.push(TagService.convertTag(item));
    });

    return sketch;
  }

  /**
   *
   * @param {*} sketchId
   */
  getById(sketchId) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.get(`sketch/${sketchId}`)
        .then(response => {
          var data = response.data.results;
          var result = this.convertSketch(data.sketch_info[0], data.user, data.comments, data.favourites, data.likes, data.tags);

          return resolve(result);
        })
        .catch(error => {
          reject(error);
        });
    })
  }

  /**
   *
   * @param {lat, long, radius, tags} query
   */
  getAll(query) {
    var url = 'sketches?';
    url += query && query.lat ? `lat=${query.lat}&` : '';
    url += query && query.long ? `long=${query.long}&` : '';
    url += query && query.radius ? `radius=${query.radius}&` : '';
    url += query && query.tags ? `tags=${query.tags}&` : '';

    return new Promise((resolve, reject) => {
      this.axiosAuthApi.get(url)
        .then(response => {
          var data = response.data.results;
          var result = [];

          data.forEach(item => {
            result.push(this.convertSketch(item.sketch_info));
          });

          return resolve(result);
        })
        .catch(error => {
          reject(error);
        });
    })
  }

  /**
   *
   * @param {Sketch} item
   * return sketch id
   */
  add(item) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.post('sketch', {
          user_id: item.userId,
          url: item.url,
          latitude: item.latitude,
          longitude: item.longitude,
          name: item.name,
          pin_id: item.pinId,
          pin_name: item.pinName
        })
        .then(response => {
          var data = response.data;
          return resolve(data.results.sketch_id);
        })
        .catch(error => {
          return reject(error);
        });
    })
  }

  /**
   *
   * @param {Sketch} item
   * return sketch id
   */
  update(item) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.post('sketch', {
          user_id: item.userId,
          url: item.url,
          latitude: item.latitude,
          longitude: item.longitude,
          name: item.name,
          sketch_id: item.sketchId,
          pin_name: item.pinName
        })
        .then(response => {
          var data = response.data;
          return resolve(data.results.sketch_id);
        })
        .catch(error => {
          return reject(error);
        });
    })
  }

  /**
   *
   * @param {sketchId} sketchId
   */
  delete(sketchId) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.delete(`sketch/${sketchId}`)
        .then(response => {
          var data = response.data;
          return resolve(data.results.sketch_id);
        })
        .catch(error => {
          return reject(error);
        });
    })
  }

}
