import * as types from '../../mutation-types'
import {
  SketchService
} from '../../../shared/services'

export default {
  async getAll(context, actionData = {}) {
    context.commit({type: types.BEGIN_LOADING}, {root: true});
    let sketches = await SketchService.getAll();

    let payload = {
      type: types.SET_LIST_SKETCH,
      data: sketches
    };

    context.commit(payload);
    context.commit({type: types.STOP_LOADING}, {root: true});
  },

  async getDetail(context, actionData = {}) {
    context.commit({type: types.BEGIN_LOADING}, {root: true});
    let sketch = await SketchService.getSketchById(actionData.sketchId);
    let payload = {
      type: types.SET_DETAIL_SKETCH,
      data: sketch
    };

    context.commit(payload);
    context.commit({type: types.STOP_LOADING}, {root: true});
  },
}
