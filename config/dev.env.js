'use strict'
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')

module.exports = merge(prodEnv, {
  NODE_ENV: '"dev"',
  PLATFORM_ENV: '"web"',
  APP_NAME: '"Urban Sketch"',
  PACKAGE_ID: '"io.urbansketch.app"',
  API_BASE_URL: '"https://r10oeuw8q2.execute-api.us-east-1.amazonaws.com/dev/"',
  API_SEARCH_URL: '"https://4o5zozgs6f.execute-api.us-east-1.amazonaws.com/prod"',
  MAIL_SUPPORT : '"contact@urbansketch.io"',
  DEFAULT: `{
    location: {longitude: -79.416300, latitude: 43.700110}
  }`,
  FACEBOOK: `{
    appId: "1633434670093801"
  }`,
  GOOGLE: `{
    appId: "UA-127865269-2"
  }`,
  FIREBASE: `{
    apiKey: "AIzaSyCIoxLIGiy6mcmJI7OZg6lXnV9Qa_mV_20",
    authDomain: "testurbansketch-1553391649661.firebaseapp.com",
    databaseURL: "https://testurbansketch-1553391649661.firebaseio.com",
    projectId: "testurbansketch-1553391649661",
    storageBucket: "testurbansketch-1553391649661.appspot.com",
    messagingSenderId: "727718418666"
  }`,
  AUTH0: `{
    "domain": "tamphan2.auth0.com",
    "clientId": "7XRL7LlxHbW4iMO6Kww2VbMVOK8reWiH"
  }`,
  MAPBOX: `{
    accessToken: "pk.eyJ1IjoibmFkaXIwMDIiLCJhIjoiY2puaWY3djNqMG8wbzN3cXRtZnMwenlzOCJ9.Beichz_sLqqEBwhK2Lzf1g",
    defaultStyle: "mapbox://styles/nadir002/cjup7flhs4n2m1ft4izlcnsy3"
  }`,
  AWS: `{
    urlPreSigned: 'https://r10oeuw8q2.execute-api.us-east-1.amazonaws.com/dev/presignedurl',
    urlS3: 'https://s3.amazonaws.com/usk',
  }`
})
