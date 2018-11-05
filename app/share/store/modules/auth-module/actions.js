import * as types from '../../mutation-types'
import UserService from '../../../services/UserService'
import AuthService from '../../../services/AuthService'

const authService = new AuthService();
const userService = new UserService();

export default {
  // actionData = { userId }
  getCurrentUser(context, actionData) {
    context.commit({type: types.BEGIN_LOADING, payloadData: ''}, { root: true });
     return userService.get(actionData.userId)
      .then(result => {
        let payload = {
          type: types.SET_AUTH,
          data: result
        }
        context.commit(payload);
        context.commit({type: types.STOP_LOADING, payloadData: ''}, { root: true });

        return;
      })
  },
  // actionData = { currentUser }
  addCurrentUser(context, actionData) {
    context.commit({type: types.BEGIN_LOADING, payloadData: ''}, { root: true });
    const userService = new UserService();
    let currentUser = actionData.currentUser;
    return userService.add(currentUser)
      .then(result => {
        authService.saveAuth({id: currentUser.id});
        context.commit({type: types.STOP_LOADING, payloadData: ''}, { root: true });

        return;
      })
  },
  // actionData = { userId }
  deleteCurrentUser(context, actionData) {
    let payload = {
      type: types.DELETE_AUTH,
      data: {}
    }
    context.commit(payload);
    authService.deleteAuth();
  },
}
