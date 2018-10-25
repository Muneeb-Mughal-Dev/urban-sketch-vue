import * as types from '../mutation-types'

export const actions = {
    showErrors (context, error) {
        console.log(error)
    },
    beginLoading (context, actionData) {
        let payload = {
            type: types.BEGIN_LOADING,
            payloadData: 'some object data'
        };
        // To call other action call context.dispatch
        // Follow this introduction: https://vuex.vuejs.org/guide/actions.html#dispatching-actions
        context.commit(payload)
    },
    stopLoading (context, actionData) {
        console.log(actionData, 'stopLoading action');
        let payload = {
            type: types.STOP_LOADING,
            payloadData: 'some object data'
        };
        context.commit(payload)
    }
};
