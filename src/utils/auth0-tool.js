import Auth0 from "auth0-js";
import Auth0Cordova from '@auth0/cordova';

function intentHandler(url) {
  Auth0Cordova.onRedirectUri(url);
}
window.handleOpenURL = intentHandler;

const authConfig = process.env.AUTH0;
const auth0ResultNameStore = 'auth0Result';
const auth0ErrorNameStore = 'auth0Error';

const webAuth = new Auth0.WebAuth({
  domain: authConfig.domain,
  redirectUri: `${window.location.origin}/callback`,
  clientID: authConfig.clientId,
  responseType: "id_token",
  scope: "openid profile email"
});

const Auth0Tool = {
  login() {
    return new Promise((resolve, reject) => {
      if (process.env.PLATFORM_ENV === 'cordova') {
        var auth0 = new Auth0.Authentication({
          domain: 'tamphan2.auth0.com',
          clientID: '7XRL7LlxHbW4iMO6Kww2VbMVOK8reWiH'
        });

        var client = new Auth0Cordova({
          domain: 'tamphan2.auth0.com',
          clientId: '7XRL7LlxHbW4iMO6Kww2VbMVOK8reWiH',
          packageIdentifier: 'io.urbansketch.app'
        });

        var options = {
          scope: 'openid profile email',
          audience: 'https://tamphan2.auth0.com/userinfo'
        };

        client.authorize(options, (errorAuthorize, authResult) => {
          if (errorAuthorize) {
            return reject(errorAuthorize);
          }

          var accessToken = authResult.accessToken;
          auth0.userInfo(accessToken, (errorUserInfo, profile) => {
            if (errorUserInfo) {
              return reject(errorUserInfo);
            }

            var result = {
              idToken: accessToken,
              idTokenPayload: profile
            }

            return resolve(result);
          })
        });
      } else {
        webAuth.popup.authorize({
        }, function(error, authResult) {
          error = window[auth0ErrorNameStore];
          authResult = window[auth0ResultNameStore];

          if (error) {
            return reject(error);
          }

          console.log(authResult);
          return resolve(authResult);
        });
      }

    })
  },

  logout() {
    return new Promise((resolve, reject) => {
      firebase.auth().signOut().then(function () {
        return resolve('Logout success!')
      }).catch(function (error) {
        return reject(error)
      });
    })
  },

  handleAuthentication() {
    webAuth.parseHash((error, authResult) => {
      if (error) {
        opener[auth0ErrorNameStore] = error;
      } else {
        opener[auth0ResultNameStore] = authResult;
      }
      // console.log(error, authResult)
      window.close();
      return false;
    });
  }
}

export default Auth0Tool;
