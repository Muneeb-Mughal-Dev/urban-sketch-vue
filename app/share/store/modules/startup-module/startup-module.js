import { state } from './state/state-index'
import { getters } from './getters/getter-index'
import { mutations } from './mutations/mutation-index'
import { actions } from './actions/actions-index'

export const startupModule = {
    namespaced: true,
    state,
    getters,
    mutations,
    actions
};
