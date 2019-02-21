import * as types from '../../mutation-types'
import {
  PinService
} from '../../../shared/services'

export default {
  async getAll(context, actionData = {}) {
    let pins = await PinService.getAll();

    let payload = {
      type: types.SET_LIST_PIN,
      data: pins
    };

    context.commit(payload);
  },

  async getDetail(context, actionData = {}) {
    let pin = await PinService.getPinById(actionData.pinId);
    let payload = {
      type: types.SET_DETAIL_PIN,
      data: pin
    };

    context.commit(payload);
  },
}
