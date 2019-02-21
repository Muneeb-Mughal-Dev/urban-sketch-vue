<template>
  <div class="app">
    <DefaultHeader fixed/>
    <div class="app-body">
      <DefaultSidebar fixed/>
      <main class="main">
        <div class="container-fluid">
          <nuxt :class="'container-page page-' + $route.name"/>
        </div>
      </main>
    </div>
    <DefaultFooter/>
  </div>
</template>

<script>
  import { cBreadcrumb } from '~/components'
  import {
    DefaultHeader,
    DefaultFooter,
    DefaultSidebar
  } from '~/containers'

  export default {
    name: 'full',
    components: {
      cBreadcrumb,
      DefaultHeader,
      DefaultFooter,
      DefaultSidebar
    },
    head () {
      return {
        title: this.$t('global.SEO.title')
      }
    },
    data() {
      return {
      }
    },
    computed: {
    }
  }
</script>
