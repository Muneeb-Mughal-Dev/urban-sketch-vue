<template>
  <layout name="LayoutDefault">
    <div class="forgot-password-div">
      <div class="container">
        <div class="row mb-4">
          <div class="col-sm-12 t-center">
            <span class="title">Reset Password</span>
          </div>
        </div>
        <div class="row mb-4">
          <div class="col-sm-12 t-center">
            <span class="description">Enter your email below and we'll send you a password reset link!</span>
          </div>
        </div>
        <div class="row">
          <div class="col-sm-12 t-center">
            <div class="div-form-login">
              <div class="form-group t-center">
                <input type="text" name="email" class="form-control" placeholder="Email Address"  v-model="email">
              </div>
            </div>

            <button
              type="button"
              class="btn btn-primary btn-block login-button"
              @click="resetPassword"
            >RESET PASSWORD</button>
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
      email: ''
    };
  },
  created() {},
  methods: {
    ...mapActions({
      resetPasswordAction: "authModule/resetPassword"
    }),
    resetPassword() {
      this.resetPasswordAction({
          data: {
            email: this.email
          }
        })
        .then(dataLogin => {
          window.location = "/#/login";
          this.$Notification.notifyTemplateV1({
            text: 'Please check email',
            data: {
                icon: 'fas fa-envelope',
                clickIcon: () => {},
                clickName: '',
                href: '#',
                click: () => {}
            }
          });
        })
        .catch(error => {
          this.$Logger.log(error)
          this.$Notification.error("Reset password", error.message || error);
          this.$Notification.warn("Reset password", "Please reset again");
        });
    }
  }
};
</script>

<style scoped>
.forgot-password-div {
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

.title {
  font-weight: bold;
  font-size: 2rem;
  color: #2A2A2A;
}

.description {
  color: #ACACAC;
}

input[type="text"] {
  background: transparent;
  border: none;
  border-bottom: 1px solid #000000;
  -webkit-box-shadow: none;
  box-shadow: none;
  border-radius: 0;
  padding: 0;
}

input[type="text"]::placeholder {
  color: #ACACAC;
  opacity: 1;
}

.div-form-login {
  width: 330px;
  height: 50px;
  display: inline-table;
}


@media (max-width: 575.98px) {

  .login-button{
    box-shadow: none;
  }

  .forgot-password-div {
    background-image: url("../../../static/images/bg-support.png");
  }

  .title {
    font-size: 1.5rem;
  }
}

@media (min-width: 576px) {
}
</style>

