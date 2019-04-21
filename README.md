# urban-sketch

> A Vue.js project

## Build Web

``` bash
$ npm install

# serve with hot reload at localhost:8080
$ npm run dev

# build for stage
$ npm run build
# build for production
$ npm run build-prod

# deploy to stage
$ ./deploy.sh

# deploy to production
$ ./deployProd.sh
```

## Build Cordova

``` bash
# Install the cordova cli:
$ npm install -g cordova

$ npm install

# build for cordova dev
$ npm run build-cordova
# build for cordova staging
$ npm run build-cordova-stag
# build for cordova production
$ npm run build-cordova-prod

#Add your desired platform:
$ cordova platform add <ios | android>

#Run the app
$ cordova build <ios | android>

#Run the app
$ cordova run <ios | android>

# Run with editor
$ open -a Xcode platforms/ios
```

## Build Dashboard

``` bash
$ cd dashboard

# install dependencies
$ npm install

# serve with hot reload at localhost:3000
$ npm run dev

# build for production and launch server
$ npm run build
$ npm start

# generate static project for stage
$ npm run generate
# generate static project for production
$ npm run generate-prod

# deploy the dashboard to the s3 bucket
$ ./deploy.sh

```

