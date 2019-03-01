const URL_PRE_SIGNED = process.env.AWS.urlPreSigned;
const URL_S3 = process.env.AWS.urlS3;

function makeId() {
  var text = "";
  var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  for (var i = 0; i < 5; i++)
    text += possible.charAt(Math.floor(Math.random() * possible.length));

  return text;
}

const CloudStorage = {
  /**
   *
   * @param {file} file
   * return url
   */
  upload(file) {
    return new Promise((resolve, reject) => {
      var fileName = file.name ? file.name : '';
      fileName = fileName.replace(' ', '_') + makeId();

      fetch(`${URL_PRE_SIGNED}/${fileName}`, {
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
            return resolve(`${URL_S3}/${fileName}`);
          } else {
            return reject(data.status)
          }
        }).catch(error => {
          return reject(err);
        })
      })
    });
  }
}

export default CloudStorage;
