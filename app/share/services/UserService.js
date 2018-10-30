import BackendService from './BackendService';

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
            }).then(response => {
                var data = response.data;
                return data.results;
            });
    }
}