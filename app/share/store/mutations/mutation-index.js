import * as types from '../mutation-types'

export const mutations = {
    [types.BEGIN_LOADING] (state, payload) {
        console.log(payload.payloadData, 'BEGIN_LOADING mutations')
        state.isLoading = true
    },
    [types.STOP_LOADING] (state, payload) {
        state.isLoading = false
    }
};