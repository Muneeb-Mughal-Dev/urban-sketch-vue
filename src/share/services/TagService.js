import BackendService from './BackendService';
import Tag from '../models/Tag';

export default class TagService extends BackendService {
  convertTag(data) {
    var tag = new Tag();
    tag.tag = data.tag;
    tag.createdAt = data.created_at;

    return tag;
  }
  /**
   * return array Tag
   */
  getAll() {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.get(`alltags`)
        .then(response => {
          var data = response.data.results;
          var result = [];

          data.forEach(item => {
            result.push(this.convertTag(item));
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
   * @param {sketchId, tags} item
   */
  add(item) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.post('tags', {
          sketch_id: item.sketchId,
          tags: item.tags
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

  /**
   *
   * @param {sketchId, tags} item
   */
  update(item) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.post('tags', {
          sketch_id: item.sketchId,
          tags: item.tags,
          addFlag: true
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
