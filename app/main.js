import Vue from 'nativescript-vue'
import Home from './components/Home/Home'
import Profile from './components/Profile/Profile.vue'
import Login from './components/Login/Login'
import VueDevtools from 'nativescript-vue-devtools'

import store from './share/store/index'
import AuthService from './share/services/AuthService'

const authService = new AuthService()

if (TNS_ENV !== 'production') {
  Vue.use(VueDevtools)
}
// Prints Vue logs when --env.production is *NOT* set while building
Vue.config.silent = (TNS_ENV === 'production')
Vue.registerElement("Mapbox", () => require("nativescript-mapbox").MapboxView)

new Vue({
  store,
  render: h => {
    console.log('is loggedIn ' + authService.isLoggedIn());
    return h('frame', [h(authService.isLoggedIn() ? Profile : Login)])
  }
}).$start()