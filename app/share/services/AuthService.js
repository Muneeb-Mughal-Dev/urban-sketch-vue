import {
    getString,
    setString
} from 'tns-core-modules/application-settings';
import User from '../models/User';

const currentUserKey = 'currentUser';

export default class AuthService {
    isLoggedIn() {
        return !!getString(currentUserKey);
    }

    /**
     * return User
     */
    get currentUser() {
        var user = JSON.parse(getString(currentUserKey));
        return user;
    }

    /**
     * @param {User} data 
     */
    set currentUser(data) {
        if (!!!data){
            setString(currentUserKey, '');
        } else {
            setString(currentUserKey, JSON.stringify(data));
        }
    }
}