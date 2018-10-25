import * as types from '../../../mutation-types'

export const mutations = {
    [types.STARTUP_MODULE_UPDATE_STARTUPMODULESTATE] (state, payload) {
        console.log(payload, 'startup module - mutations - STARTUP_MODULE_UPDATE_STARTUPMODULESTATE');
        state.startupModuleState = 'testNothing'
    }
}