import * as types from '../../mutation-types'
import UserService from '../../../services/UserService'

const userService = new UserService();

export default {
  // actionData = { userId }
  getUserInfo(context, actionData) {
    context.commit({type: types.BEGIN_LOADING, payloadData: ''}, { root: true });

    return userService.get(actionData.userId)
      .then(result => {
        let payload = {
          type: types.SET_USER,
          data: result
        }
        context.commit(payload);
        context.commit({type: types.STOP_LOADING, payloadData: ''}, { root: true });

        return;
      })
  },
  // actionData = { currentUser }
  addUser(context, actionData) {
    context.commit({type: types.BEGIN_LOADING, payloadData: ''}, { root: true });

    const userService = new UserService();
    let currentUser = actionData.currentUser;
    return userService.add(currentUser)
      .then(result => {
        context.commit({type: types.STOP_LOADING, payloadData: ''}, { root: true });
        return;
      })
  }
}
