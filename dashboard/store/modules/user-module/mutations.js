import * as types from '../../mutation-types'

export default {
  // payload = { type, data }
  [types.SET_LIST_USER] (state, payload) {
    state.list = payload.data;
  },
  [types.SET_DETAIL_USER] (state, payload) {
    state.detail = payload.data;
  },
}
