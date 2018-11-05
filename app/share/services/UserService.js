import BackendService from './BackendService';
import User from '../models/User';

export default class UserService extends BackendService {
    /**
     *
     * @param {User} item
     * return results
     */
    add(item) {
        return this.axiosAuthApi.post('user', {
                id: item.id,
                email: item.email,
                name: item.name,
                image_url: item.imageUrl,
                fb_auth_token: item.fbAuthToken
            })
            .then(response => {
                var data = response.data;
                return data.results;
            });
    }

    /**
     *
     * @param {string} id
     * return User
     */
    get(id) {
        return this.axiosAuthApi.get(`user/${id}`)
            .then(response => {
                var data = response.data.results.user_info[0];
                var user = new User();
                user.id = data.id;
                user.name = data.name;
                user.email = data.email;
                user.imageUrl = data.image_url;
                user.fbAuthToken = data.fb_auth_token;

                return user;
            });
    }

}