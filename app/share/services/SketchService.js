import BackendService from './BackendService';
import Sketch from '../models/Sketch';

export default class SketchService extends BackendService {
    convertSketch(data) {
        var sketch = new Sketch();
        sketch.id = data.id;
        sketch.name = data.name;
        sketch.url = data.url;
        sketch.userId = data.user_id;
        sketch.pinId = data.pin_id;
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
        return this.axiosAuthApi.get(`sketches`)
            .then(response => {
                var data = response.data.results;
                var result = [];

                data.forEach(item => {
                    result.push(this.convertSketch(item.sketch_info));
                });

                return result;
            });
    }

}