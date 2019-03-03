<template>
  <section>
    <search-mobile v-if="isMobileSize"></search-mobile>
    <search-desktop v-else></search-desktop>
  </section>
</template>

<script>
  import {
    mapState,
    mapActions
  } from "vuex";
  import SearchMobile from "./Search.mobile.vue"
  import SearchDesktop from "./Search.desktop.vue"


  export default {
    name: "search",
    components: {
      SearchMobile,
      SearchDesktop
    },
    data() {
      return {
      };
    },
    mounted() {
    },
    created() {},
    computed: {
      ...mapState({
        isMobileSize: state => state.isMobileSize
      })
    },
    methods: {
    }
  };
</script>

<style scoped>

</style>
