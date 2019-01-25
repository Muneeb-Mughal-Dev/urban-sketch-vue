import {
  axiosApi
} from '../axios-config/axios-config'
import SearchResult from '../models/SearchResult'

export default class SearchService {
  convertSearchResult(data) {
    var result = new SearchResult();
    result.id = data.id;
    result.name = data.fields.name;
    result.type = data.fields.type;

    return result;
  }
  /**
   *
   * @param {string} type (is tag/sketch/user)
   * return SearchResult
   */
  search(query) {
    return new Promise((resolve, reject) => {
      var apiSearchUrl = process.env.API_SEARCH_URL;
      axiosApi.get(`${apiSearchUrl}?q=${query}&return=name,type`)
      .then((response) => {
        var data = response.data.hits.hit;
        var result = [];
        data.forEach(item => {
          result.push(this.convertSearchResult(item));
        });

        return resolve(result);
      })
      .catch(error => {
        return reject(error);
      });
    })

  }

}
