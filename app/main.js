import Vue from 'nativescript-vue'
import App from './components/Home/App'
import Login from './components/Login/Login'
import VueDevtools from 'nativescript-vue-devtools'

import store from './share/store/index'
import BackendServices from './share/services/backend-services'

const backendServices = new BackendServices()

if(TNS_ENV !== 'production') {
  Vue.use(VueDevtools)
}
// Prints Vue logs when --env.production is *NOT* set while building
Vue.config.silent = (TNS_ENV === 'production')
Vue.registerElement("Mapbox", () => require("nativescript-mapbox").MapboxView)

new Vue({
    store,
    render: h => {
        console.log('BackendServices:', backendServices.isLoggedIn());
        return h('frame', [h(backendServices.isLoggedIn() ? App : Login)])
    }
}).$start()
