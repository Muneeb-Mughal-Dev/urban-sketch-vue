import * as types from '../../mutation-types'
import PinService from '../../../services/PinService'

const pinService = new PinService();

export default {
  loadAll(context) {
    context.commit({type: types.BEGIN_LOADING, payloadData: ''}, { root: true });

    return pinService.getAll()
      .then(result => {
        let payload = {
          type: types.SET_PINS,
          data: result
        }
        context.commit(payload);
        context.commit({type: types.STOP_LOADING, payloadData: ''}, { root: true });

        return;
      })
  }
}
