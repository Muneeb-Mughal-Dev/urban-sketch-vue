<template>
  <layout name="LayoutDefault">
    <div class="login-div">
      <div class="container">
        <div class="row mb-4">
          <div class="col-sm-12 t-center">
            <img class="logo" src="../../../static/images/logo@2x.png" alt="urban sketch">
          </div>
          <div class="col-sm-12 t-center">
            <span class="logo-text">URBAN SKETCH</span>
          </div>
        </div>
        <div class="row">
          <div class="col-sm-12 t-center">
            <div class="div-form-login">
              <div class="form-group t-center">
                <input type="text" name="email" class="form-control input-custom" placeholder="Email"  v-model="email">
              </div>
              <div class="form-group t-center">
                <input type="password" name="password" class="form-control input-custom" placeholder="Password"  v-model="password">
              </div>
            </div>

            <button
              type="button"
              class="btn btn-primary btn-block login-button"
              @click="login('AUTH0')"
            >SIGN IN</button>
          </div>
        </div>
        <div class="row">
          <div class="col-sm-12 t-center">
            <div class="div-more-action">
              <div class="div-more-action-left">
                <span>Don't have an account?</span>
                <a href="/#/signup">Sign up</a>
              </div>
              <div class="div-more-action-right">
                <a href="/#/forgotPassword">Forgot password?</a>
              </div>
            </div>
          </div>
        </div>
        <div class="row div-social">
          <div class="col-xs-12 col-sm-6 div-social-left">
            <button
                type="button"
                class="btn btn-primary login-button-social"
                @click="login('FACEBOOK')"
              >SIGN IN WITH FACEBOOK</button>
          </div>
          <div class="col-xs-12 col-sm-6 div-social-right">
              <button
                type="button"
                class="btn btn-primary login-button-social"
                @click="login('GOOGLE')"
              >SIGN IN WITH GOOGLE</button>
          </div>
        </div>
      </div>
    </div>
  </layout>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "login",
  data() {
    return {
      email: '',
      password: '',
    };
  },
  created() {},
  methods: {
    ...mapActions({
      loginAction: "authModule/login",
      addCurrentUser: "authModule/addCurrentUser",
      deleteCurrentUser: "authModule/deleteCurrentUser",
      startup: "authModule/startup",
      getCurrentUser: "authModule/getCurrentUser"
    }),
    login(provider) {
      this.loginAction({
          provider: provider,
          data: {
            email: this.email,
            password: this.password,
          }
        })
        .then(dataLogin => {
          this.addCurrentUser({
            currentUser: dataLogin
          })
            .then(result => {
              this.startup()
                .then(data => {
                  this.getCurrentUser()
                    .then(data => {
                      if (data.tutorialSeen === 1) {
                        window.location = "#/";
                        // window.location.reload(true);
                      } else {
                        window.location = "#/tutorial/1";
                      }
                    })
                    .catch(error => {
                      // do nothing
                    });
                })
                .catch(error => {
                  this.$Notification.error(
                    "Set Is Logged In",
                    error.message || error
                  );
                });
            })
            .catch(errors => {
              this.$Notification.error("Login", errors.message || errors);
              this.$Notification.warn("Login", "Please login again");
            });
        })
        .catch(error => {
          this.$Notification.error("Login", error.message || error);
          this.$Notification.warn("Login", "Please login again");
        });
    }
  }
};
</script>

<style scoped>
.login-div {
  width: 100%;
  min-height: 100%;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  margin: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  background: url("../../../static/images/login-background.png") no-repeat center center fixed;
  background-size: cover;
}

.button-div {
  display: inline-block;
}

.div-more-action {
  width: 330px;
  height: 50px;
  display: inline-block;
}

.login-button {
  font-family: Montserrat-Regular, sans-serif;
  width: 330px;
  height: 50px;
  margin: 1rem auto;
  border-radius: 0;
  background-color: #ffdd00;
  color: #3c371e;
  border: none;
  font-weight: bold;
  box-shadow: 0 6px 2px 0px #a0a0a0;
}

.login-button-social {
  font-family: Montserrat-Regular, sans-serif;
  width: 230px;
  height: 35px;
  font-size: .8rem;
  margin: 1rem auto;
  border-radius: 0;
  background-color: #464646;
  color: #FFF;
  border: none;
  font-weight: bold;
}

.logo-text {
  font-weight: bold;
}

.goToWebsite {
  color: #000;
  font-size: 0.9rem;
  font-weight: bold;
}

.div-social {
  text-align: center;
}

input.input-custom {
  background: transparent;
  border: none;
  border-bottom: 1px solid #000000;
  -webkit-box-shadow: none;
  box-shadow: none;
  border-radius: 0;
  padding: 0;
}

input.input-custom::placeholder {
  color: #ACACAC;
  opacity: 1;
}

.div-more-action-left {
  font-size: .7rem;
  float: left;
  color: #707070;
  font-weight: bold;
}

.div-more-action-left a {
  font-size: .7rem;
  color: #487629;
}

.div-more-action-right {
  font-size: .7rem;
  float: right;
  color: #C10230;
  font-weight: bold;
}

.div-more-action-right a {
  font-size: .7rem;
  color: #C10230;
}

.div-form-login {
  width: 330px;
  height: 50px;
  display: inline-table;
}


@media (max-width: 575.98px) {
  .div-form-login {
    width: 330px;
    height: 50px;
    display: inline-table;
    padding: 20px;
    background-color: #FFF;
    opacity: .9;
    border-radius: 5px;
  }

  .login-button{
    box-shadow: none;
  }

  .login-div {
    background-image: url("../../../static/images/mobile-login-background.png");
  }

  .div-more-action {
    height: 15px;
  }

  .login-button-social {
    width: 330px;
    height: 50px;
  }

  .div-social-left {
    text-align: center;
  }

  .div-social-right {
    text-align: center;
  }

  .div-more-action-left {
    color: #FFF;
  }

  .div-more-action-left a {
    color: #FFDD00;
  }

  .div-more-action-right {
    color: #FFDD00;
  }

  .div-more-action-right a {
    color: #FFDD00;
  }
}

@media (min-width: 576px) {
  .div-social-left {
    text-align: right;
  }

  .div-social-right {
    text-align: left;
  }
}
</style>

