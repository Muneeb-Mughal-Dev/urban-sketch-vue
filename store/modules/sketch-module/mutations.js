import * as types from '../../mutation-types'

export default {
  // payload = { type, data }
  [types.SET_LIST_SKETCH] (state, payload) {
    state.list = payload.data;
  },
  [types.SET_DETAIL_SKETCH] (state, payload) {
    state.detail = payload.data;
  },
}
