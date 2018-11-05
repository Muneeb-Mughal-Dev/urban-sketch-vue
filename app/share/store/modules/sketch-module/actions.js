import * as types from '../../mutation-types'
import SketchService from '../../../services/SketchService'

const sketchService = new SketchService();

export default {
  loadAll(context) {
    context.commit({type: types.BEGIN_LOADING, payloadData: ''}, { root: true });

    return sketchService.getAll()
      .then(result => {
        let payload = {
          type: types.SET_SKETCHES,
          data: result
        }
        context.commit(payload);
        context.commit({type: types.STOP_LOADING, payloadData: ''}, { root: true });

        return;
      })
  }
}
