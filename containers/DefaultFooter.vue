<template>
  <footer class="app-footer">
    <div>
      <a :href="$t('layout.SEO.website')">{{$t('layout.SEO.title')}}</a>
      <span class="ml-1">&copy; {{$t('layout.FOOTER.copyright')}}</span>
    </div>
  </footer>
</template>

<script>
  export default {
    name: 'DefaultFooter',
    components: {
    },
    props: {
      fixed: {
        type: Boolean,
        default: false
      }
    },
    mounted: function () {
      this.isFixed()
    },
    methods: {
      isFixed () {
        this.fixed ? document.body.classList.add('footer-fixed') : document.body.classList.remove('footer-fixed')
      }
    }
  }
</script>
