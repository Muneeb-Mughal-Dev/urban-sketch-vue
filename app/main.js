import Vue from 'nativescript-vue'
import Home from './views/Home/Home'
import Profile from './views/Profile/Profile.vue'
import Login from './views/Login/Login'
import Test from './views/Test/Test.vue'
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
    return h('frame', [h(authService.isLoggedIn() ? Profile : Login)])
    // return h('frame', [h(Test)])
  }
}).$start()