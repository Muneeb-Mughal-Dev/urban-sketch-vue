<template>
  <section>
    <div v-if="componentName === 'NotFound'">NotFound</div>

    <div class="spinner" v-else-if="componentName === 'Auth0Callback'">
      <img src="/static/images/loading.svg" alt="Loading">
    </div>
  </section>
</template>

<script>
import Auth0Tool from "../../utils/auth0-tool";

export default {
  data() {
    return {
      componentName: ''
    };
  },
  created() {
    var pathname = location.pathname;
    var pathnameSplit = pathname.split('/');
    this.componentName = "NotFound";

    // console.log(this.$route.path);
    if (pathnameSplit.length >= 2 && pathnameSplit[1] === "auth0-callback") {
      this.componentName = "Auth0Callback";
      Auth0Tool.handleAuthentication();
    }
  },
  methods: {}
};
</script>

<style scoped>
.spinner {
  position: absolute;
  display: flex;
  justify-content: center;
  height: 100vh;
  width: 100vw;
  background-color: white;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
}
</style>
