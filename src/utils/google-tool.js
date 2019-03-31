import firebase from "firebase";

const GoogleTool = {
  login() {
    return new Promise((resolve, reject) => {
      var provider = new firebase.auth.GoogleAuthProvider();

      if (process.env.PLATFORM_ENV === 'cordova') {
        firebase.auth().signInWithRedirect(provider).then(function () {
          return firebase.auth().getRedirectResult();
        }).then(function (result) {
          // var token = result.credential.accessToken;
          // var user = result.user;
          return resolve(result);
        }).catch(function (error) {
          // var errorCode = error.code;
          // var errorMessage = error.message;
          return reject(error);
        });
      } else {
        firebase.auth().signInWithPopup(provider).then((result) => {
          return resolve(result);
        }).catch((error) => {
          return reject(error);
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
  }
}

export default GoogleTool;
