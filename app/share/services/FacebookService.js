import {
    axiosApi,
    axiosAuthApi
} from '../axios-config/axios-config'
import User from '../models/User';

export default class FacebookService {
    /**
     * 
     * @param {string} accessToken 
     * return User
     */
    getCurrentInfo(accessToken) {
        return axiosApi.get('https://graph.facebook.com/me?fields=email,first_name,last_name,picture,name', {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                }
            })
            .then((response) => {
                var data = response.data;
                var user = new User();
                user.id = data.id;
                user.email = data.email;
                user.name = data.name;
                user.imageUrl = data.picture ? data.picture.data.url : undefined;
                user.fbAuthToken = accessToken;

                return user;
            });
    }
}