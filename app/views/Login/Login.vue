<template>
	<Page actionBarHidden="true">
    <GridLayout rows="*" columns="*">
      <!-- Start Main -->
      <StackLayout class="container">
        <Image class="logo" src="~/assets/images/NativeScript-Vue.png" />
        <Label class="header" text="URBAN SKETCH" />
        <Button :text="'SIGN IN WITH FACEBOOK'" @tap="login" class="btn btn-primary" />
      </StackLayout>
      <!-- End Main -->
      <GridLayout v-if="isLoading" rows="*" columns="*">
        <GridLayout rows="*" columns="*" style="background-color: black; opacity: 0.35" />
        <ActivityIndicator :busy="isLoading" class="activity-indicator" />
      </GridLayout>
    </GridLayout>
	</Page>
</template>

<script>
import { mapState, mapActions } from "vuex";
import * as Facebook from "nativescript-facebook";
import alert from "@/utils/alert";
import Logger from "../../utils/logger.js";

import Home from "../Home/Home";
import Profile from "../Profile/Profile";
import FacebookService from "../../share/services/FacebookService.js";

const facebookService = new FacebookService();

export default {
  data() {
    return {};
  },
  created() {
    Facebook.init(this.facebookAppId);
  },
  computed: {
    ...mapState({
      facebookAppId: state => state.facebookAppId,
      isLoading: state => state.isLoading
    })
  },
  methods: {
    ...mapActions({
      addCurrentUser: "authModule/addCurrentUser",
      deleteCurrentUser: "authModule/deleteCurrentUser"
    }),
    login() {
      var _this = this;

      return Facebook.login((err, fbData) => {
        if (err) {
          alert("Error during login: " + err.message);
          return;
        } else {
          return facebookService
            .getCurrentInfo(fbData.token)
            .then(resGetCurrentInfo => {
              _this
                .addCurrentUser({ currentUser: resGetCurrentInfo })
                .then(result => {
                  this.$navigateTo(Profile);
                })
                .catch(errors => {
                  alert("Add user fail. Please try again!");
                });
            })
            .catch(error => {
              Logger.log(error);
              alert("Get user fail. Please try again!");
            });
        }
      });
    }
  }
};
</script>

<style scoped>
.container {
  height: 425;
  margin-left: 30;
  margin-right: 30;
}

.logo {
  margin-bottom: 12;
  height: 90;
  font-weight: bold;
}

.header {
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
