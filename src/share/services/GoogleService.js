import User from '../models/User';

export default class GoogleService {
  /**
   *
   * @param {} data
   * return User
   */
  getCurrentInfo(data) {
    return new Promise((resolve, reject) => {
      var token = data.credential.accessToken;
      var googleUser = data.user;

      var user = new User();
      user.id = googleUser.uid;
      user.email = googleUser.email;
      user.name = googleUser.displayName;
      user.imageUrl = googleUser.photoURL;
      user.fbAuthToken = `GOOGLE-${token}`;
      // console.log(user)
      // alert(user.email);
      return resolve(user);
    })
  }
}
