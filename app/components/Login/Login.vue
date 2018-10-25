<template>
    <Page>
        <CustomActionBar/>
        <StackLayout>
            <Button text="To Details directly" @tap="$navigateTo(appView)" />
        </StackLayout>
    </Page>
</template>

<script>
    import App from '../Home/App'
    import CustomActionBar from '../ActionBar/CustomActionBar'

    export default {
        components: {
            CustomActionBar
        },
        data () {
            return {
                appView: App
            }
        }
    }
</script>

<style scoped>

</style>