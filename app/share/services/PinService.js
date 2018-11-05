import BackendService from './BackendService';
import Pin from '../models/Pin';

export default class PinService extends BackendService {
  convertPin(data) {
    var sketch = new Pin();
    sketch.id = data.id;
    sketch.name = data.name;
    sketch.longitude = data.longitude;
    sketch.latitude = data.latitude;
    sketch.createdAt = data.created_at;
    sketch.updatedAt = data.updated_at;

    return sketch;
  }
  /**
   * return array Sketch
   */
  getAll() {
    return this.axiosAuthApi.get(`pins`)
      .then(response => {
        var data = response.data.results;
        var result = [];

        data.forEach(item => {
          result.push(this.convertPin(item.pin_info));
        });

        return result;
      });
  }

}