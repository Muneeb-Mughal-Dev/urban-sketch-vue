import axios from 'axios';

const authConfig = process.env.AUTH0;
const scope = 'openid profile email';
const audience = `https://${authConfig.domain}/userinfo`;
const connection = 'Username-Password-Authentication';
const axiosAuth0Api = axios.create({
  baseURL: `https://${authConfig.domain}`
})

function signup(data) {
  return new Promise((resolve, reject) => {
    axiosAuth0Api.post('/dbconnections/signup', {
        "client_id": authConfig.clientId,
        "email": data.email,
        "password": data.password,
        "connection": connection,
        "user_metadata": {
          "name": data.name
        }
      })
      .then(function (response) {
        var data = response.data;
        return resolve(data);
      })
      .catch(function (error) {
        return reject(error);
      });
  })
};

function login(data) {
  return new Promise((resolve, reject) => {
    axiosAuth0Api.post('/oauth/token', {
        "grant_type": "password",
        "username": data.email,
        "password": data.password,
        "audience": audience,
        "scope": scope,
        "client_id": authConfig.clientId
      })
      .then(function (response) {
        var data = response.data;
        if (data && data.access_token) {
          getUserInfo(response.data.access_token)
            .then(function (userInfo) {
              userInfo.token = data.access_token;
              return resolve(userInfo);
            })
            .catch(function (error) {
              return reject(error);
            });
        } else {
          return reject('Error login');
        }
      })
      .catch(function (error) {
        return reject(error);
      });
  })
};

function logout() {
  return new Promise((resolve, reject) => {
    return resolve('Logout success!');
  })
};

function getUserInfo(token) {
  return new Promise((resolve, reject) => {
    axiosAuth0Api.get('/userinfo', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(function (response) {
        var data = response.data;
        return resolve(data);
      })
      .catch(function (error) {
        return reject(error);
      })
  })
};

function changePassword(data) {
  return new Promise((resolve, reject) => {
    axiosAuth0Api.post('/dbconnections/change_password', {
        "client_id": authConfig.clientId,
        "email": data.email,
        "password": '',
        "connection": connection
      })
      .then(function (response) {
        var data = response.data;
        return resolve(data);
      })
      .catch(function (error) {
        return reject(error);
      });
  })
};

export default {
  login,
  logout,
  signup,
  changePassword
};
