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
        return axiosApi.get(`https://4o5zozgs6f.execute-api.us-east-1.amazonaws.com/prod?q=${query}&return=name,type`)
            .then((response) => {
                var data = response.data.hits.hit;
                var result = [];
                data.forEach(item => {
                    result.push(this.convertSearchResult(item));
                });

                return result;
            });
    }

}