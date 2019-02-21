import * as types from '../../mutation-types'
import {
  UserService
} from '../../../shared/services'

export default {
  async getAll(context, actionData = {}) {
    context.commit({type: types.BEGIN_LOADING}, {root: true});
    let users = await UserService.getAll();

    let payload = {
      type: types.SET_LIST_USER,
      data: users
    };

    context.commit(payload);
    context.commit({type: types.STOP_LOADING}, {root: true});
  },

  async getDetail(context, actionData = {}) {
    context.commit({type: types.BEGIN_LOADING}, {root: true});
    let user = await UserService.getUserById(actionData.userId);
    let payload = {
      type: types.SET_DETAIL_USER,
      data: user
    };

    context.commit(payload);
    context.commit({type: types.STOP_LOADING}, {root: true});
  },
}
