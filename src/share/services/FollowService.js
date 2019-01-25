import BackendService from './BackendService';
import {Follower, Following} from '../models/Follow'

export default class FollowService extends BackendService {
  convertFollower(data) {
    var follow = new Follower();
    follow.followerUserId = data.follower_user_id;
    follow.followingUserId = data.following_user_id;
    follow.followingUserName = data.following_user_name;
    follow.imageUrl = data.image_url;
    follow.value = data.value;
    follow.blockFollower = data.block_follower ? 1 : 0;

    return follow;
  }

  convertFollowing(data) {
    var follow = new Following();
    follow.followerUserId = data.follower_user_id;
    follow.followingUserId = data.following_user_id;
    follow.followerUserName = data.follower_user_name;
    follow.imageUrl = data.image_url;
    follow.value = data.value;
    follow.blockFollower = data.block_follower ? 1 : 0;

    return follow;
  }

  getFollowersByUserId(userId) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.get(`followers/${userId}`)
        .then(response => {
          var data = response.data.results;
          var result = [];

          data.forEach(item => {
            result.push(this.convertFollower(item));
          });

          return resolve(result);
        })
        .catch(error => {
          reject(error);
        });
    })
  }

  getFollowingByUserId(userId) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.get(`following/${userId}`)
        .then(response => {
          var data = response.data.results;
          var result = [];

          data.forEach(item => {
            result.push(this.convertFollowing(item));
          });

          return resolve(result);
        })
        .catch(error => {
          reject(error);
        });
    })
  }
  /**
   *
   * @param {urlUserId, followerUserId} item
   */
  add(item) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.post(`follow/${item.urlUserId}`, {
          follower_user_id: item.followerUserId,
          value: 1
        })
        .then(response => {
          var data = response.data;
          return resolve(data.results);
        })
        .catch(error => {
          return reject(error);
        });
    })
  }

  /**
   *
   * @param {userId, data} data
   */
  updateFollow(userId, data) {
    var dataUpdate = {
      settings: [
        {
          following_user_id: data.followingUserId,
          type: 'user',
          follow_type: 'follow',
          value: data.value,
        }
      ]
    };
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.post(`feed/settings/${userId}`, dataUpdate)
        .then(response => {
          var data = response.data;
          return resolve(data.results);
        })
        .catch(error => {
          return reject(error);
        });
    })
  }

  /**
   *
   * @param {userId, data} data
   */
  updateBlock(userId, data) {
    var dataUpdate = {
      settings: [
        {
          follower_user_id: data.followerUserId,
          type: 'user',
          follow_type: 'block',
          block_follower: data.blockFollower,
        }
      ]
    };
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.post(`feed/settings/${userId}`, dataUpdate)
        .then(response => {
          var data = response.data;
          return resolve(data.results);
        })
        .catch(error => {
          return reject(error);
        });
    })
  }

  /**
   *
   * @param {*} followingUserId
   * @param {*} followerUserId
   */
  isFollowing(followerUserId, followingUserId) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.get(`following/${followerUserId}`)
        .then(response => {
          var data = response.data.results;
          for (let index = 0; index < data.length; index++) {
            const element = data[index];
            if (element.following_user_id === followingUserId) {
              return resolve(true);
            }
          }

          return resolve(false);
        })
        .catch(error => {
          reject(error);
        });
    })
  }
}
