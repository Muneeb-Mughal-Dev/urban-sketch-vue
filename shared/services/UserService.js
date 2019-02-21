import BackendService from './BackendService'
import {
  SketchService
} from '.'

export default class UserService extends BackendService {
  convertUser(data, sketches = [], followers = [], followerCount, followingCount) {
    if (!!!data.id) {
      return null;
    }

    var user = {};
    user.id = data.id;
    user.name = data.name;
    user.email = data.email;
    user.createdAt = data.created_at;
    user.website = data.website;
    user.insta_handle = data.insta_handle;
    user.bio = data.bio;
    user.imageUrl = data.image_url;
    user.fbAuthToken = data.fb_auth_token;
    user.sketches = [];
    user.followers = [];
    user.followerCount = followerCount;
    user.followingCount = followingCount;
    user.tutorialSeen = data.tutorial_seen ? 1 : 0;

    sketches.forEach(item => {
      user.sketches.push(SketchService.convertSketch(item));
    });

    followers.forEach(item => {
      user.followers.push(this.convertUserFollower(item));
    });

    return user;
  }

  convertUserForSketch(data) {
    var user = {};
    user.id = data.user_id ? data.user_id : data.id;
    user.name = data.name;
    user.email = data.email;
    user.website = data.website;
    user.insta_handle = data.insta_handle;
    user.bio = data.bio;
    user.imageUrl = data.image_url;
    user.fbAuthToken = data.fb_auth_token;
    user.tutorialSeen = data.tutorial_seen ? 1 : 0;

    return user;
  }

  convertUserFollower(data) {
    let follower = {};
    follower.id = data.id;
    follower.imageUrl = data.image_url;
    follower.name = data.name;

    return follower;
  }

  async getAll () {
    let response = await this.apiClient.get('users');
    let data = response.data.results;
    let user = this.convertUser(data.user_info[0], data.sketches, data.follower_count, data.following_count);
    return result.data.results;
  }

  async getUserById(userId) {
    var url = `user/${userId}`;
    let response = await this.apiClient.get(url);
    var data = response.data.results;
    var result = {};
    if (data && data.user_info) {
      result = this.convertUser(data.user_info[0], data.sketches, data.followers, data.follower_count, data.following_count);
    }

    console.log(result)
    return result;
  }
}
