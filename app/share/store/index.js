import Vue from 'nativescript-vue'
import Vuex from 'vuex'

import { state } from './states/state-index'
import { getters } from './getters/getter-index'
import { mutations } from './mutations/mutation-index'
import { actions } from './actions/action-index'
import { modules } from './modules/modules-index'

Vue.use(Vuex)

export default new Vuex.Store({
    state,
    getters,
    mutations,
    actions,
    modules
})