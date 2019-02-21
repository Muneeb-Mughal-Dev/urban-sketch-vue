import * as types from '../../mutation-types'
import {
  SketchService
} from '../../../shared/services'

export default {
  async getAll(context, actionData = {}) {
    let sketches = await SketchService.getAll();

    let payload = {
      type: types.SET_LIST_SKETCH,
      data: sketches
    };

    context.commit(payload);
  },

  async getDetail(context, actionData = {}) {
    let sketch = await SketchService.getSketchById(actionData.sketchId);
    let payload = {
      type: types.SET_DETAIL_SKETCH,
      data: sketch
    };

    context.commit(payload);
  },
}
