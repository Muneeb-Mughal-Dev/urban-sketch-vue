import User from '../models/User';

export default class GoogleService {
  /**
   *
   * @param {} dataFromLoginTool
   * return User
   */
  getCurrentInfo(dataFromLoginTool) {
    return new Promise((resolve, reject) => {
      var token = dataFromLoginTool.credential.accessToken;
      var googleUser = dataFromLoginTool.additionalUserInfo.profile;

      var user = new User();
      user.id = googleUser.id;
      user.email = googleUser.email;
      user.name = googleUser.name;
      user.imageUrl = googleUser.picture;
      user.fbAuthToken = `GOOGLE-${token}`;
      // console.log(user)
      // alert(user.email);
      return resolve(user);
    })
  }
}
