<template>
    <Page>
        <CustomActionBar/>
        <GridLayout>
            <Home> </Home>
        </GridLayout>
    </Page>
</template>

<script>
    import * as utils from "utils/utils";
    import Home from "./Home";
    import CustomActionBar from '../ActionBar/CustomActionBar';
    import { mapState, mapGetters } from 'vuex'

    export default {
        computed: {
            ...mapGetters({
                getUppercaseTitle: 'getAppTitleUppercase',
                getStartupState: 'startupModule/getStartupState'
            }),
            ...mapState({
                appTitle: state => state.applicationTitle,
                // How to get state from namespaced module
                startupModuleState: state => state.startupModule.startupModuleState
            })
        },
        components: {
            Home,
            CustomActionBar
        },
        data () {
            return { };
        },
        methods: { }
    };
</script>

<style scoped>
    ActionBar {
        background-color: #53ba82;
        color: #ffffff;
    }

    .message {
        vertical-align: center;
        text-align: center;
        font-size: 20;
        color: #333333;
    }
</style>
