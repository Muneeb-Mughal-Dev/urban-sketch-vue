import StartupServices  from '../../../../services/startup-services'

export const actions = {
    startupAction (context, actionData) {
        console.log(actionData, 'startup module - action')
        // Using context.commit to apply to module's mutations or context.dispatch to apply otther module's action
        const startupServices = new StartupServices()
        return startupServices.getApiExample(context, actionData)
    }
}