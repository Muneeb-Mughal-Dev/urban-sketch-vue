<template>
  <layout name="LayoutDefault">
    <section section-profile-mobile>
      <c-header-mobile :title="profileName" @headerBackEvent="$router.push('/')"></c-header-mobile>
      <c-profile @setProfileName="setProfileName"></c-profile>
    </section>
  </layout>
</template>

<script>
  import {
    mapState,
    mapActions
  } from "vuex";
  import cHeaderMobile from "../../components/c-header/cHeader.mobile.vue";
  import cProfile from '../../components/c-profile/cProfile.vue'

  export default {
    name: "profile-mobile",
    components: {
      cHeaderMobile,
      cProfile
    },
    data() {
      return {
        profileName: 'Profile'
      };
    },
    created() {},
    computed: {
    },
    methods: {
      setProfileName(name) {
        this.profileName = name;
      }
    }
  };
</script>

<style scoped>

</style>
