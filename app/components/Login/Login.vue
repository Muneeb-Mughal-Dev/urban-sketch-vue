<template>
	<Page actionBarHidden="true">
		<FlexboxLayout class="page">
			<StackLayout class="form">
				<Image class="logo" src="~/assets/images/NativeScript-Vue.png" />
				<Label class="header" text="URBAN SKETCH" />

				<Button :text="'SIGN IN WITH FACEBOOK'" @tap="login" class="btn btn-primary m-t-20" />
			</StackLayout>
		</FlexboxLayout>
	</Page>
</template>

<script>
import * as Facebook from "nativescript-facebook";
import alert from "@/utils/alert";

import Home from "../Home/Home";
import Profile from "../Profile/Profile";
import FacebookService from "../../share/services/FacebookService.js";
import UserService from "../../share/services/UserService.js";
import AuthService from "../../share/services/AuthService.js";

const facebookService = new FacebookService();
const userService = new UserService();
const authService = new AuthService();

export default {
  created() {
    Facebook.init("1633434670093801");
  },
  data() {
    return {};
  },
  methods: {
    login() {
      return Facebook.login((err, fbData) => {
        if (err) {
          alert("Error during login: " + err.message);
          return;
        } else {
          return facebookService
            .getCurrentInfo(fbData.token)
            .then(currentUser => {
              userService.add(currentUser).then(userId => {
                authService.currentUser = currentUser;
                this.$navigateTo(Profile);
              });
            })
            .catch(error => {
              console.error(error);
              alert("Login fail. Please try again!");
            });
        }
      });
    }
  }
};
</script>

<style scoped>
.page {
  align-items: center;
  flex-direction: column;
}

.form {
  margin-left: 30;
  margin-right: 30;
  flex-grow: 2;
  vertical-align: middle;
}

.logo {
  margin-bottom: 12;
  height: 90;
  font-weight: bold;
}

.header {
  horizontal-align: center;
  font-size: 25;
  margin-bottom: 70;
  text-align: center;
  color: #000;
}

.btn-primary {
  height: 60;
  margin: 30 5 15 5;
  background-color: #ffd400;
  font-size: 20;
  color: #000;
  width: 100%;
}
</style>
