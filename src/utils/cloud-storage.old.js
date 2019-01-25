const AWS = require('aws-sdk');

const ACCESS_KEY = process.env.AWS.accessKeyId;
const SECRET_KEY = process.env.AWS.secretAccessKey;
const REGION = process.env.AWS.region;
const FILE_PERMISSION = 'public-read';

const CloudStorage = {
  createBucket(bucketName) {
    AWS.config.update({
      accessKeyId: ACCESS_KEY,
      secretAccessKey: SECRET_KEY
    });
    AWS.config.region = REGION;

    var bucket = new AWS.S3({
      params: {
        Bucket: bucketName
      }
    });

    return bucket;
  },

  /**
   *
   * @param {file} file
   * return url
   */
  upload(file) {
    return new Promise((resolve, reject) => {
      fetch("https://o5oqd2192h.execute-api.us-east-1.amazonaws.com/dev/presignedurl/" + file.name, {
        method: "GET"
      })
      .then(function(response){
        return response.json();
      })
      .then(function(json){
        return fetch(json.url, {
          method: "PUT",
          headers: {
            'Content-Type': 'application/octet-stream'
          },
          body: file
        }).then(data => {
          if (data.status == 200) {
            return resolve(`https://s3.amazonaws.com/usk/${file.name}`);
          } else {
            return reject(data.status)
          }
        }).catch(error => {
          return reject(err);
        })
      })
    })

    // var bucket = this.createBucket('usk');

    // var params = {
    //   Key: file.name,
    //   ContentType: file.type,
    //   Body: file,
    //   ACL: FILE_PERMISSION
    // };

    // return new Promise((resolve, reject) => {
    //   bucket.upload(params).on('httpUploadProgress', function (evt) {
    //     console.log('Uploaded: ' + parseInt((evt.loaded * 100) / evt.total) + '%');
    //   }).send(function (err, data) {
    //     if (err) {
    //       return reject(err);
    //     }

    //     return resolve(data.Location);
    //   });
    // })

  }
}

export default CloudStorage;
