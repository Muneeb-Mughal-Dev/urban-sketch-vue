import * as types from '../../mutation-types'

import Logger from '../../../../utils/logger'

export default {
  // payload = { type, data }
  [types.SET_SEARCH_RESULTS] (state, payload) {
    Logger.log(payload);
    state.searchResults = payload.data;
  }
}
