<template>
  <header class="app-header navbar">
    <SidebarToggler class="d-lg-none" display="md" mobile />
    <b-link class="navbar-brand" to="#">
      <img class="navbar-brand-full" src="~/static/images/logo.png" height="30" alt="CoreUI Logo">
      <img class="navbar-brand-minimized" src="~/static/images/logo.png" height="30" alt="CoreUI Logo">
    </b-link>
    <SidebarToggler class="d-md-down-none" display="lg" />
    <b-navbar-nav class="ml-auto">
    </b-navbar-nav>
  </header>
</template>

<script>
  import SidebarToggler from './SidebarToggler.vue'

  export default {
    name: 'DefaultHeader',
    components: {
      SidebarToggler,
    },
    props: {
      fixed: {
        type: Boolean,
        default: false
      }
    },
    computed: {
    },
    mounted: function () {
      this.isFixed(this.fixed)
    },
    methods: {
      isFixed (fixed) {
        fixed ? document.body.classList.add('header-fixed') : document.body.classList.remove('header-fixed')
        return fixed
      }
    }
  }
</script>
