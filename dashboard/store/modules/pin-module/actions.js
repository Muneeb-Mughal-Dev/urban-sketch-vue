import * as types from '../../mutation-types'
import {
  PinService
} from '../../../shared/services'

export default {
  async getAll(context, actionData = {}) {
    context.commit({type: types.BEGIN_LOADING}, {root: true});
    let pins = await PinService.getAll();
    let payload = {
      type: types.SET_LIST_PIN,
      data: pins
    };

    context.commit(payload);
    context.commit({type: types.STOP_LOADING}, {root: true});
  },

  async getDetail(context, actionData = {}) {
    context.commit({type: types.BEGIN_LOADING}, {root: true});
    let pin = await PinService.getPinById(actionData.pinId);
    let payload = {
      type: types.SET_DETAIL_PIN,
      data: pin
    };

    context.commit(payload);
    context.commit({type: types.STOP_LOADING}, {root: true});
  },
}
