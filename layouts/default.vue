<template>
  <div class="app">
    <Loading :loading="isLoading"/>
    <DefaultHeader fixed/>
    <div class="app-body">
      <DefaultSidebar fixed/>
      <main class="main">
        <div class="container-fluid">
          <nuxt :class="'container-page page-' + $route.name" />
        </div>
      </main>
    </div>
    <DefaultFooter/>
  </div>
</template>

<script>
  import {
    mapState,
    mapActions
  } from "vuex";
  import {
    cBreadcrumb
  } from '~/components'
  import {
    Loading,
    DefaultHeader,
    DefaultFooter,
    DefaultSidebar
  } from '~/containers'

  export default {
    name: 'full',
    components: {
      Loading,
      cBreadcrumb,
      DefaultHeader,
      DefaultFooter,
      DefaultSidebar
    },
    head() {
      return {
        title: this.$t('global.SEO.title')
      }
    },
    data() {
      return {}
    },
    computed: {
      ...mapState({
        isLoading: state => state.isLoading
      })
    },
  }
</script>
