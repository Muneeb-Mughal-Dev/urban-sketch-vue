<template>
  <div class="LayoutMapMobile">
    <main class="LayoutMapMobile__main">
      <slot/>
    </main>

    <c-menu></c-menu>
    <c-home-mapbox></c-home-mapbox>
  </div>
</template>

<script>
  import cMenu from "../components/c-menu/cMenu.vue";
  import cHomeMapbox from "../components/c-home-mapbox/cHomeMapbox.vue";

  export default {
    name: `LayoutMapMobile`,
    components: {
      cMenu,
      cHomeMapbox
    },
    data() {
      return {};
    }
  };
</script>

<style>

</style>
