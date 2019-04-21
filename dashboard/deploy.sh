#pull latest
git pull
#install npm
npm install
#build correct build
npm run generate-prod
#upload all files to correct bucket
cd dist
aws s3 sync . s3://usk-prod-dashboard
cd ..
#echo uploaded correctly
echo Done Uploading dashboard to s3 bucket usk-prod-dashboard

