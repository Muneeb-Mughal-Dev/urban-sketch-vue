<template>
  <layout name="LayoutDefault">
    <div class="signup-div">
      <div class="container">
        <div class="row mb-4">
          <div class="col-sm-12 t-center">
            <span class="title">Create An Account</span>
          </div>
        </div>
        <div class="row">
          <div class="col-sm-12 t-center">
            <div class="div-form-login">
              <div class="form-group t-center">
                <input type="text" name="email" class="form-control input-custom" placeholder="Email Address"  v-model="email">
              </div>
              <div class="form-group t-center">
                <input type="password" name="password" class="form-control input-custom" placeholder="Password"  v-model="password">
              </div>
              <div class="form-group t-center">
                <input type="text" name="name" class="form-control input-custom" placeholder="Name"  v-model="name">
              </div>
            </div>

            <button
              type="button"
              class="btn btn-primary btn-block login-button"
              @click="signup"
            >CREATE ACCOUNT</button>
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
      name: ''
    };
  },
  created() {},
  methods: {
    ...mapActions({
      signupAction: "authModule/signup"
    }),
    signup() {
      this.signupAction({
          data: {
            email: this.email,
            password: this.password,
            name: this.name,
          }
        })
        .then(dataLogin => {
          window.location = "/#/login";
          this.$Notification.notifyTemplateV1({
            text: 'Singup sucess',
            data: {
                icon: 'fas fa-user',
                clickIcon: () => {},
                clickName: '',
                href: '#',
                click: () => {}
            }
          });
        })
        .catch(error => {
          this.$Notification.error("Signup", error.message || error);
          this.$Notification.warn("Signup", "Please signup again");
        });
    }
  }
};
</script>

<style scoped>
.signup-div {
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

.div-form-login {
  width: 330px;
  height: 50px;
  display: inline-table;
}


@media (max-width: 575.98px) {

  .login-button{
    box-shadow: none;
  }

  .signup-div {
    background-image: url("../../../static/images/bg-support.png");
  }
}

@media (min-width: 576px) {
}
</style>


