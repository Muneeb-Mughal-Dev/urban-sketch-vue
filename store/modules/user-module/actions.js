import * as types from '../../mutation-types'
import {
  UserService
} from '../../../shared/services'

export default {
  async getAll(context, actionData = {}) {
    let users = await UserService.getAll();

    let payload = {
      type: types.SET_LIST_USER,
      data: users
    };

    context.commit(payload);
  },

  async getDetail(context, actionData = {}) {
    let user = await UserService.getUserById(actionData.userId);
    let payload = {
      type: types.SET_DETAIL_USER,
      data: user
    };

    context.commit(payload);
  },
}
