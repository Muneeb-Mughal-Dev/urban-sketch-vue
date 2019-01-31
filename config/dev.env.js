'use strict'
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')

module.exports = merge(prodEnv, {
  NODE_ENV: '"dev"',
  PLATFORM_ENV: '"web"',
  APP_NAME: '"Urban Sketch"',
  API_BASE_URL: '"https://o5oqd2192h.execute-api.us-east-1.amazonaws.com/dev/"',
  API_SEARCH_URL: '"https://4o5zozgs6f.execute-api.us-east-1.amazonaws.com/prod"',
  MAPBOX: `{
    accessToken: "pk.eyJ1IjoibmFkaXIwMDIiLCJhIjoiY2puaWY3djNqMG8wbzN3cXRtZnMwenlzOCJ9.Beichz_sLqqEBwhK2Lzf1g",
    defaultStyle: "mapbox://styles/mapbox/light-v9"
  }`,
  FACEBOOK: `{
    appId: "1633434670093801"
  }`,
  GOOGLE: `{
    appId: "UA-127865269-2"
  }`,
  MAPBOX: `{
    accessToken: "pk.eyJ1IjoibmFkaXIwMDIiLCJhIjoiY2puaWY3djNqMG8wbzN3cXRtZnMwenlzOCJ9.Beichz_sLqqEBwhK2Lzf1g",
    defaultStyle: "mapbox://styles/mapbox/light-v9"
  }`,
  AWS: `{
    urlPreSigned: 'https://o5oqd2192h.execute-api.us-east-1.amazonaws.com/dev/presignedurl',
    urlS3: 'https://s3.amazonaws.com/usk',
  }`
})
