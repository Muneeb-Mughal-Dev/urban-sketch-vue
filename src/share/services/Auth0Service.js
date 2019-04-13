import User from '../models/User';

export default class Auth0Service {
  /**
   *
   * @param {} dataFromLoginTool
   * return User
   */
  getCurrentInfo(dataFromLoginTool) {
    return new Promise((resolve, reject) => {
      var token = dataFromLoginTool.token;

      var user = new User();
      var sub = dataFromLoginTool.sub;
      var listSub = sub.split('|');
      if (listSub && listSub.length === 2) {
        user.id = listSub[1];
      } else {
        user.id = dataFromLoginTool.aud;
      }

      user.email = dataFromLoginTool.email;
      user.name = dataFromLoginTool.name;
      user.imageUrl = dataFromLoginTool.picture;
      user.fbAuthToken = `AUTH0-${token}`;
      // console.log(token);
      // console.log(dataFromLoginTool);
      return resolve(user);
    })
  }
}
