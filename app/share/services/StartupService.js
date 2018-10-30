import { axiosApi, axiosAuthApi} from '../axios-config/axios-config';


export default class StartupService {
    constructor() {

    }

    getApiExample() {
        return axiosAuthApi.get('todos/1')
            .then(response => {
                // Call mutations or actions place here
                // Calling action
                // context.dispatch('someOtherAction') // -> call current module actions 'currentModule/someOtherAction'
                // context.dispatch('someOtherAction', null, { root: true }) // -> 'someOtherAction'
                console.log(response.data);
                return response
            });
    }
}