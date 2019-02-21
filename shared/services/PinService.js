import BackendService from './BackendService';
import { SketchService } from '.'

export default class PinService extends BackendService {
  convertPin(data, sketches = []) {
    var pin = {};
    pin.id = data.id;
    pin.name = data.name;
    pin.longitude = data.longitude;
    pin.latitude = data.latitude;
    pin.createdAt = data.created_at;
    pin.updatedAt = data.updated_at;
    pin.countSketches = sketches ? sketches.length : 0;
    pin.sketches = [];

    sketches.forEach(item => {
      pin.sketches.push(SketchService.convertSketch(item.sketch_info, item.user));
    });

    return pin;
  }

  async getAll () {
    let response = await this.apiClient.get('pins');
    let data = response.data.results;
    let result = [];

    data.forEach(item => {
      if (item.pin_info && item.sketches) {
        result.push(this.convertPin(item.pin_info, item.sketches));
      }
    });

    return result;
  }

  async getPinById(pinId) {
    var url = `pins/${pinId}`;
    let response = await this.apiClient.get(url);
    var data = response.data.results;
    var result = {};
    if (data && data[0] && data[0].pin_info) {
      result = this.convertPin(data[0].pin_info[0], data)
    }

    return result;
  }
}
