<template>
  <layout name="LayoutMapMobile">
    <c-header-mobile title="URBAN SKETCH" hideBack='false'></c-header-mobile>
  </layout>
</template>

<script>
  import {
    mapState,
    mapActions
  } from "vuex";
  import cHeaderMobile from "../../components/c-header/cHeader.mobile.vue";

  export default {
    name: "home-mobile",
    components: {
      cHeaderMobile
    },
    data() {
      return {};
    },
    created() {},
    computed: {
    },
    methods: {
    }
  };
</script>

<style scoped>
</style>
