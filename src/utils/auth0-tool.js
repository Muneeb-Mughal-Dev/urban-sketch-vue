import Auth0 from "auth0-js";
import Auth0Cordova from '@auth0/cordova';

const authConfig = process.env.AUTH0;
const packageId = process.env.PACKAGE_ID;
const auth0ResultNameStore = 'auth0Result';
const auth0ErrorNameStore = 'auth0Error';

const webAuth = new Auth0.WebAuth({
  domain: authConfig.domain,
  redirectUri: `${window.location.origin}/auth0-callback`,
  clientID: authConfig.clientId,
  responseType: "id_token",
  scope: "openid profile email"
});

const Auth0Tool = {
  login() {
    return new Promise((resolve, reject) => {
      if (process.env.PLATFORM_ENV === 'cordova') {
        window.handleOpenURL = function(url) {
          Auth0Cordova.onRedirectUri(url);
        };

        var auth0 = new Auth0.Authentication({
          domain: authConfig.domain,
          clientID: authConfig.clientId
        });

        var client = new Auth0Cordova({
          domain: authConfig.domain,
          clientId: authConfig.clientId,
          packageIdentifier: packageId
        });

        var options = {
          scope: 'openid profile email',
          audience: `https://${authConfig.domain}/userinfo`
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

          // console.log(authResult);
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
      // console.log(authResult)
      // console.log(error, authResult)
      window.close();
      return false;
    });
  }
}

export default Auth0Tool;
