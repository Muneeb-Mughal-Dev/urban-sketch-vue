import * as types from './mutation-types'
import Logger from '../../utils/logger'

export default {
  [types.BEGIN_LOADING](state, payload) {
    Logger.log(payload);
    state.isLoading = true;
  },
  [types.STOP_LOADING](state, payload) {
    state.isLoading = false;
  },
  // payload = { type, name }
  [types.SET_LEFT_SLIDER](state, payload) {
    Logger.log(payload);
    state.nameLeftSlider = payload.name;
  }

};
