import * as types from './mutation-types'

export default {
  showErrors(context, error) {},
  beginLoading(context, actionData) {
    let payload = {
      type: types.BEGIN_LOADING,
      payloadData: 'some object data'
    };
    context.commit(payload)
  },
  stopLoading(context, actionData) {
    let payload = {
      type: types.STOP_LOADING,
      payloadData: 'some object data'
    };
    context.commit(payload)
  },
  // actionData = { name }
  setLeftSliderName(context, actionData) {
    let payload = {
      type: types.SET_LEFT_SLIDER,
      name: actionData.name
    };
    context.commit(payload)
  },
  // actionData = { location }
  setMap(context, actionData) {
    let payload = {
      type: types.SET_MAP,
      location: actionData.location
    };
    context.commit(payload)
  },
  // actionData = { location }
  addLocation(context, actionData) {
    let payload = {
      type: types.ADD_LOCATION,
      location: actionData.location
    };
    context.commit(payload)
  }
};
