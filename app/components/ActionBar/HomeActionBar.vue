<template>
    <ActionBar :title="this.appTitle">
        <NavigationButton text="Logout" android.systemIcon="ic_menu_back" @tap="logout" />
    </ActionBar>
</template>

<script>
    import { mapState } from 'vuex';
    import Login from '../../views/Login/Login';
    import AuthService from '../../share/services/AuthService.js';

    const authService = new AuthService();

    export default {
        computed: {
            ...mapState({
                appTitle: state => state.applicationTitle,
            })
        },
        methods: {
            logout() {
                authService.currentUser = '';
                this.$navigateTo(Login);
            }
        }
    }
</script>

<style scoped>
    ActionBar {
        background-color: #ffd400;
        color: #ffffff;
    }
</style>