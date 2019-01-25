import BackendService from './BackendService';
import Pin from '../models/Pin';
import { SketchService } from '.'

export default class PinService extends BackendService {
  convertPin(data, sketches = []) {
    var pin = new Pin();
    pin.id = data.id;
    pin.name = data.name;
    pin.longitude = data.longitude;
    pin.latitude = data.latitude;
    pin.createdAt = data.created_at;
    pin.updatedAt = data.updated_at;
    pin.sketches = [];

    sketches.forEach(item => {
      pin.sketches.push(SketchService.convertSketch(item.sketch_info, item.user, item.comments, item.favourites, item.likes));
    });

    return pin;
  }
  /**
   *
   * @param {tags} query
   */
  getAll(query) {
    var url = 'pins?';
    url += query && query.tags ? `tags=${query.tags}&` : '';

    return new Promise((resolve, reject) => {
      this.axiosAuthApi.get(url)
        .then(response => {
          var data = response.data.results;
          var result = [];

          data.forEach(item => {
            if (item.pin_info && item.sketches) {
              result.push(this.convertPin(item.pin_info, item.sketches));
            }
          });

          return resolve(result);
        })
        .catch(error => {
          return reject(error);
        });
    })

  }

  getPinById(pinId, userId) {
    var url = `pins/${pinId}`;
    url += userId ? `?user-id=${userId}` : '';

    return new Promise((resolve, reject) => {
      this.axiosAuthApi.get(url)
        .then(response => {
          var data = response.data.results;
          var result = {};
          if (data && data.length) {
            result = this.convertPin(data[0].pin_info, data, data[0]);
            result.isPinFavourited = data[0].is_pin_favourited;
          }

          return resolve(result);
        })
        .catch(error => {
          reject(error);
        });
    })
  }
}
