export const getters = {
    // to interact with other namespaced module getters or state
    // References url: https://forum.vuejs.org/t/vuex-namespace-getters-accessing-across-modules/25474/11
    getStartupState: (state, getters, rootState, rootGetters, namespace) => {
        return state.startupModuleState
    }
}