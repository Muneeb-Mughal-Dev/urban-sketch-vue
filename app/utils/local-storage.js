import * as store from 'tns-core-modules/application-settings';

const LocalStorage = {
    set(key, value) {
        store.setString(key, value);
    },

    get(key) {
        return store.getString(key);
    },

    remove(key) {
        store.remove(key);
    },

    isKey(key) {
        return store.hasKey(key);
    }
}

export default LocalStorage;