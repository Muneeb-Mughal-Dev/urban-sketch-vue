import * as types from '../../mutation-types'

import Logger from '../../../../utils/logger'

export default {
  // payload = { type, data }
  [types.SET_PINS] (state, payload) {
    Logger.log(payload);
    state.pins = payload.data;
  }
}
