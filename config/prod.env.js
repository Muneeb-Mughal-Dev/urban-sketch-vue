'use strict'
module.exports = {
  NODE_ENV: '"production"',

  APP_NAME: '"Urban Sketch"',
  PACKAGE_ID: '"io.urbansketch.app"',
  API_BASE_URL: '"https://snbrw5fvs0.execute-api.us-east-1.amazonaws.com/prod/"',
  API_SEARCH_URL: '"https://7jhe1qfndc.execute-api.us-east-1.amazonaws.com/prod"',
  MAIL_SUPPORT : '"contact@urbansketch.io"',
  DEFAULT: `{
    location: {longitude: -79.416300, latitude: 43.700110}
  }`,
  FACEBOOK: `{
    appId: "177503539846770"
  }`,
  GOOGLE: `{
    appId: "UA-127865269-1"
  }`,
  FIREBASE: `{
    apiKey: "AIzaSyC57jauLUfT9a6R_LioLbIN8czxCL-DpEs",
    authDomain: "urban-sketch-app-production.firebaseapp.com",
    databaseURL: "https://urban-sketch-app-production.firebaseio.com",
    projectId: "urban-sketch-app-production",
    storageBucket: "urban-sketch-app-production.appspot.com",
    messagingSenderId: "315522633919"
  }`,
  AUTH0: `{
    "domain": "urbansketch.auth0.com",
    "clientId": "D7gpsFeb1zUcsD5L9atJtzSg3eECmhtd"
  }`,
  MAPBOX: `{
    accessToken: "pk.eyJ1IjoibmFkaXIwMDIiLCJhIjoiY2puaWY3djNqMG8wbzN3cXRtZnMwenlzOCJ9.Beichz_sLqqEBwhK2Lzf1g",
    defaultStyle: "mapbox://styles/nadir002/cjup7flhs4n2m1ft4izlcnsy3"
  }`,
  AWS: `{
    urlPreSigned: 'https://snbrw5fvs0.execute-api.us-east-1.amazonaws.com/prod/presignedurl',
    urlS3: 'https://s3.amazonaws.com/usk-sketches-prod',
  }`
}
