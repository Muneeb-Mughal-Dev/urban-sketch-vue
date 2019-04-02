import User from '../models/User';

export default class Auth0Service {
  /**
   *
   * @param {} dataFromLoginTool
   * return User
   */
  getCurrentInfo(dataFromLoginTool) {
    return new Promise((resolve, reject) => {
      var token = dataFromLoginTool.idToken;
      var auth0User = dataFromLoginTool.idTokenPayload;

      var user = new User();
      var sub = auth0User.sub;
      var listSub = sub.split('|');
      if (listSub && listSub.length === 2) {
        user.id = listSub[1];
      } else {
        user.id = auth0User.aud;
      }

      user.email = auth0User.email;
      user.name = auth0User.name;
      user.imageUrl = auth0User.picture;
      user.fbAuthToken = `AUTH0-${token}`;
      // console.log(token);
      // console.log(auth0User);
      // return resolve(user);
    })
  }
}
