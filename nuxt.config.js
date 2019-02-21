const pkg = require('./package')
const CONFIG = require('./config').default.getConfig(process.env.NODE_ENV)

module.exports = {
  mode: 'spa',
  server: {
    port: 8000,
  },
  /*
  ** Headers of the page
  */
  head: {
    title: CONFIG.NAME_BUILD,
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: pkg.description }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/images/logo.png' }
    ]
  },

  /*
  ** Customize the progress-bar color
  */
  loading: {
    color: '#42b883',
    height: '5px'
  },

  /*
  ** Global CSS
  */
  css: [
    /* Import Font Awesome Icons Set */
    '~/node_modules/font-awesome/css/font-awesome.min.css',
    /* Import Simple Line Icons Set */
    '~/node_modules/simple-line-icons/css/simple-line-icons.css',
    /* Import Bootstrap Vue Styles */
    '~/node_modules/bootstrap-vue/dist/bootstrap-vue.css',
    /* Import Core SCSS */
    { src: '~/assets/scss/main.scss', lang: 'scss' }
  ],

  /*
  ** Plugins to load before mounting the App
  */
  plugins: [
    '~/plugins/axios.js',
    '~/plugins/vue-moment'
  ],

  /*
  ** Nuxt.js modules
  */
  modules: [
    'bootstrap-vue/nuxt',
    '@nuxtjs/axios',
    ['nuxt-i18n', {
			locales: CONFIG.locales,
      defaultLocale: 'en',
      vueI18n: {
				fallbackLocale: 'en'
			},
			lazy: true,
			langDir: 'locales/'
		}],
  ],

  axios: { baseURL: CONFIG.API_BASE_URL },

  /*
  ** Build configuration
  */
  build: {
    /*
    ** You can extend webpack config here
    */
    extend(config, ctx) {

    }
  }
}
