import * as types from '../../mutation-types'
import {
  UserService,
  AuthService,
  FacebookService,
  GoogleService,
  Auth0Service
} from '../../../services'
import FacebookTool from '../../../../utils/facebook-tool'
import GoogleTool from '../../../../utils/google-tool'
import Auth0Tool from '../../../../utils/auth0-tool'

export default {
  //actionData
  login(context, actionData) {
    context.commit({
      type: types.BEGIN_LOADING
    }, {
      root: true
    });

    return new Promise((resolve, reject) => {
      var provider = actionData.provider;
      var ProviderTool = null;
      var ProviderService = null;
      var moreData = actionData.data;

      switch (provider) {
        case 'GOOGLE':
          ProviderTool = GoogleTool;
          ProviderService = GoogleService;
          break;
        case 'AUTH0':
          ProviderTool = Auth0Tool;
          ProviderService = Auth0Service;
          break;
        default:
          ProviderTool = FacebookTool;
          ProviderService = FacebookService;
      }

      ProviderTool.login(moreData)
        .then(dataFromProviderTool => {
          ProviderService.getCurrentInfo(dataFromProviderTool)
            .then(userInfo => {
              context.commit({
                type: types.STOP_LOADING
              }, {
                root: true
              });
              return resolve(userInfo);
            })
            .catch(errors => {
              context.commit({
                type: types.STOP_LOADING
              }, {
                root: true
              });

              return reject(errors);
            });
        })
        .catch(error => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return reject(errors);
        })
    })
  },
  //actionData
  logout(context, actionData) {
    context.commit({
      type: types.BEGIN_LOADING
    }, {
      root: true
    });

    return new Promise((resolve, reject) => {
      var provider = context.state.provider;
      var ProviderTool = null;

      switch (provider) {
        case 'GOOGLE':
          ProviderTool = GoogleTool;
          break;
        case 'AUTH0':
          ProviderTool = Auth0Tool;
          break;
        default:
          ProviderTool = FacebookTool;
      }

      ProviderTool.logout()
        .then(data => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return resolve(data);
        })
        .catch(error => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return reject(error);
        })
    })
  },
  resetPassword(context, actionData) {
    context.commit({
      type: types.BEGIN_LOADING
    }, {
      root: true
    });

    return new Promise((resolve, reject) => {
      Auth0Tool.changePassword(actionData.data)
        .then(data => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return resolve(data);
        })
        .catch(error => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return reject(error);
        })
    })
  },
  signup(context, actionData) {
    context.commit({
      type: types.BEGIN_LOADING
    }, {
      root: true
    });

    return new Promise((resolve, reject) => {
      Auth0Tool.signup(actionData.data)
        .then(data => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return resolve(data);
        })
        .catch(error => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return reject(error);
        })
    })
  },
  startup(context, actionData) {
    return new Promise((resolve, reject) => {
      var isLoggedIn = AuthService.isLoggedIn();
      var userId = AuthService.getAuth();
      if (!isLoggedIn) {
        return reject(false);
      }

      let payload = {
        type: types.STARTUP,
        data: {
          isLoggedIn: isLoggedIn,
          userId: userId
        }
      }
      context.commit(payload);

      return resolve(true);
    })
  },
  // actionData = { }
  getCurrentUser(context, actionData) {
    return new Promise((resolve, reject) => {
      var userId = AuthService.getAuth();
      if (!!!userId) {
        return reject('You are not login');
      }

      context.commit({
        type: types.BEGIN_LOADING
      }, {
        root: true
      });

      UserService.get(userId)
        .then(result => {
          let payload = {
            type: types.SET_AUTH,
            data: result
          }
          context.commit(payload);
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return resolve(result);
        })
        .catch(error => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });
          return reject(error);
        })
    })

  },
  // actionData = { currentUser }
  addCurrentUser(context, actionData) {
    context.commit({
      type: types.BEGIN_LOADING
    }, {
      root: true
    });

    let currentUser = actionData.currentUser;

    return new Promise((resolve, reject) => {
      UserService.addOrUpdate(currentUser)
        .then(result => {
          AuthService.saveAuth({
            id: currentUser.id
          });
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return resolve(result);
        })
        .catch(error => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });
          return reject(error);
        })
    })
  },
  // actionData = { currentUser }
  updateCurrentUser(context, actionData) {
    context.commit({
      type: types.BEGIN_LOADING
    }, {
      root: true
    });

    let currentUser = actionData.currentUser;

    return new Promise((resolve, reject) => {
      UserService.update(currentUser)
        .then(result => {
          AuthService.saveAuth({
            id: currentUser.id
          });
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });

          return resolve(result);
        })
        .catch(error => {
          context.commit({
            type: types.STOP_LOADING
          }, {
            root: true
          });
          return reject(error);
        })
    })
  },
  // actionData = { userId }
  deleteCurrentUser(context, actionData) {
    let payload = {
      type: types.DELETE_AUTH
    }
    context.commit(payload);
    AuthService.deleteAuth();
  },
}
