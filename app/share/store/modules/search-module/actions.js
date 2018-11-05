import * as types from '../../mutation-types'
import SearchService from '../../../services/SearchService'

const searchService = new SearchService();

export default {
  // data = {query}
  search(context, data) {
    context.commit({type: types.BEGIN_LOADING, payloadData: ''}, { root: true });

    return searchService.search(data.query)
      .then(result => {
        context.commit({type: types.STOP_LOADING, payloadData: ''}, { root: true });

        return result;
      })
  }
}
