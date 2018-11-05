<template>
    <Page>
        <CustomActionBar/>
        <GridLayout>
            <HomeMap> </HomeMap>
        </GridLayout>
    </Page>
</template>

<script>
    import * as utils from "utils/utils";
    import alert from '@/utils/alert'
    import HomeMap from "./HomeMap";
    import CustomActionBar from '../../components/ActionBar/HomeActionBar.vue';
    import { mapState, mapGetters } from 'vuex';
    import AuthService from '../../share/services/AuthService.js';

    const authService = new AuthService();

    export default {
        created (){
            console.log(`Hi ${authService.currentUser.name}`);
            alert(`Hi ${authService.currentUser.name}`);
        },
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
            HomeMap,
            CustomActionBar
        },
        data () {
            return { };
        },
        methods: { }
    };
</script>

<style scoped>
    .message {
        vertical-align: center;
        text-align: center;
        font-size: 20;
        color: #333333;
    }
</style>
