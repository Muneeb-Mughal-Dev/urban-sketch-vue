#pull latest
git pull
#build correct build
npm run build
#upload all files to correct bucket
cd dist
aws s3 sync . s3://usktesting
cd ..
#echo uploaded correctly
echo Done Uploading please invalidate cloudfront to see changes directly

