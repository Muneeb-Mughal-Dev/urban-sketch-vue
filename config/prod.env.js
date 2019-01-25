'use strict'
module.exports = {
  NODE_ENV: '"production"',
  APP_NAME: '"Urban Sketch"',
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
  MAPBOX: `{
    accessToken: "pk.eyJ1IjoibmFkaXIwMDIiLCJhIjoiY2puaWY3djNqMG8wbzN3cXRtZnMwenlzOCJ9.Beichz_sLqqEBwhK2Lzf1g",
    defaultStyle: "mapbox://styles/mapbox/light-v9"
  }`,
  AWS: `{
    urlPreSigned: 'https://snbrw5fvs0.execute-api.us-east-1.amazonaws.com/prod/presignedurl',
    urlS3: 'https://s3.amazonaws.com/usk-sketches-prod',
  }`
}
