import * as types from '../../mutation-types'

import Logger from '../../../../utils/logger'

export default {
  // payload = { type, data }
  [types.SET_AUTH] (state, payload) {
    Logger.log(payload);
    let data = payload.data;

    state.name = data.name;
    state.id = data.id;
    state.email = data.email;
    state.imageUrl = data.imageUrl;
    state.fbAuthToken = data.fbAuthToken;
  },

  // payload = { type, data }
  [types.DELETE_AUTH] (state, payload) {
    Logger.log(payload);

    state.name = '';
    state.id = '';
    state.email = '';
    state.imageUrl = '';
    state.fbAuthToken = '';
  },
}
