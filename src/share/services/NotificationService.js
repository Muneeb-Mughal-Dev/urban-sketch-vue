import BackendService from './BackendService';
import Notification from '../models/Notification';

export default class NotificationService extends BackendService {
  convertNotification(feed, summary) {
    var notification = new Notification();

    feed.forEach(item => {
      notification.feed.push(this.convertNotificationFeed(item));
    });
    notification.summary = this.convertNotificationSummary(summary);

    return notification;
  }

  convertNotificationFeed(data) {
    var feed = {};
    feed.id = data.id;
    feed.type = data.type;
    feed.name = data.name;
    feed.imageUrl = data.image_url;
    feed.createdAt = data.created_at;

    return feed;
  }
  convertNotificationSummary(data) {
    var summary = {};
    summary.followers = data.followers;
    summary.following = data.following;

    return summary;
  }
  /**
   * return array Tag
   */
  getByUserId(userId) {
    return new Promise((resolve, reject) => {
      this.axiosAuthApi.get(`notificationfeed/${userId}`)
        .then(response => {
          var data = response.data.results;
          var result = this.convertNotification(data.feed, data.summary);
          return resolve(result);
        })
        .catch(error => {
          reject(error);
        });
    })
  }
}
