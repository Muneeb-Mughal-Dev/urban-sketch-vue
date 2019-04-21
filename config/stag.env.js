'use strict'
module.exports = {
  NODE_ENV: '"stag"',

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
    apiKey: "AIzaSyAliW7GqJfU-eDaUMwsO7kiZ_oAAfnEzXw",
    authDomain: "urban-sketchers-1525563205684.firebaseapp.com",
    databaseURL: "https://urban-sketchers-1525563205684.firebaseio.com",
    projectId: "urban-sketchers--1525563205684",
    storageBucket: "urban-sketchers--1525563205684.appspot.com",
    messagingSenderId: "909300214585"
  }`,
  AUTH0: `{
    "domain": "urbansketch.auth0.com",
    "clientId": "XnKBIQ7DXAkBdeZPOVq7hKJwa56wWvmb"
  }`,
  MAPBOX: `{
    accessToken: "pk.eyJ1IjoibmFkaXIwMDIiLCJhIjoiY2puaWY3djNqMG8wbzN3cXRtZnMwenlzOCJ9.Beichz_sLqqEBwhK2Lzf1g",
    defaultStyle: "mapbox://styles/nadir002/cjup7flhs4n2m1ft4izlcnsy3"
  }`,
  AWS: `{
    urlPreSigned: 'https://r10oeuw8q2.execute-api.us-east-1.amazonaws.com/dev/presignedurl',
    urlS3: 'https://s3.amazonaws.com/usk',
  }`
}
