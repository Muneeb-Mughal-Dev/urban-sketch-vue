import * as types from '../../mutation-types'
import {
  UserService,
  AuthService,
  FacebookService,
  GoogleService
} from '../../../services'
import FacebookTool from '../../../../utils/facebook-tool'
import GoogleTool from '../../../../utils/google-tool'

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

      if (provider === 'GOOGLE') {
        GoogleTool.login()
          .then(googleUser => {
            GoogleService.getCurrentInfo(googleUser)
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
      } else {
        FacebookTool.login()
          .then(resLoginFacebook => {
            FacebookService
              .getCurrentInfo(resLoginFacebook.authResponse.accessToken)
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
      }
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

      if (provider === 'GOOGLE') {
        GoogleTool.logout()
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
      } else {
        FacebookTool.logout()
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
      }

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
