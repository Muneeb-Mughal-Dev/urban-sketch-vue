import StartupService  from '../../../../services/StartupService'

export const actions = {
    startupAction (context, actionData) {
        console.log(actionData, 'startup module - action')
        // Using context.commit to apply to module's mutations or context.dispatch to apply otther module's action
        const startupService = new StartupService()
        return startupService.getApiExample(context, actionData)
    }
}