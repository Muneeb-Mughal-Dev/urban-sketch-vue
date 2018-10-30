<template>
	<Page>
    <StackLayout class="home">
      <Image :src="user.imageUrl" class="avatar"/>
      <StackLayout class="info">
        <Label text="ID:" class="label"></Label>
        <Label :text="user.id"></Label>
        <Label text="NAME:" class="label"></Label>
        <Label :text="user.name"></Label>
      </StackLayout>
      <StackLayout class="buttons">
        <Button automationText="customLogOut" @tap="logout" text="Log out"></Button>
      </StackLayout>
    </StackLayout>
	</Page>
</template>

<script>
import * as Facebook from "nativescript-facebook";
import alert from "@/utils/alert";

import Home from "../Home/Home";
import Login from '../Login/Login';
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
    return {
      user: authService.currentUser
    };
  },
  methods: {
    login() {
      Facebook.login((err, fbData) => {
        if (err) {
          alert("Error during login: " + err.message);
        } else {
          facebookService.getCurrentInfo(fbData.token).then(currentUser => {
            userService.add(currentUser).then(userId => {
              authService.currentUser = currentUser;
              this.$navigateTo(Home);
            });
          });
        }
      });
    },

    logout() {
      authService.currentUser = "";
      this.$navigateTo(Login);
    }
  }
};
</script>

<style scoped>
.home {
  align-items: center;
  flex-direction: column;
  margin-left: 30;
  margin-right: 30;
  flex-grow: 2;
  vertical-align: middle;
}

.avatar {
  margin-bottom: 12;
  border-radius: 100;
  width: 150;
  height: auto;
}

.buttons {
  margin-top: 15%;
  margin-bottom: 10%;
}

.info {
  margin-top: 20;
  horizontal-align: center;
}

.label {
  font-size: 10;
  font-weight: bold;
  padding-top: 10;
}
</style>
