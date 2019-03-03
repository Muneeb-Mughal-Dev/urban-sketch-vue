<template>
  <layout name="LayoutDefault">
    <section section-settings-mobile class="full-size-window">
      <c-menu></c-menu>
      <c-search></c-search>
    </section>
  </layout>
</template>

<script>
  import {
    mapState,
    mapActions
  } from "vuex";
  import cSearch from '../../components/c-search/cSearch.vue'
  import cMenu from "../../components/c-menu/cMenu.vue";

  export default {
    name: "search-mobile",
    components: {
      cSearch,
      cMenu
    },
    data() {
      return {
      };
    },
    created() {
    },
    computed: {
    },
    methods: {
    }
  };
</script>

<style scoped>

</style>
