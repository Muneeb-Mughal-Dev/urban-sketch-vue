<template>
	<Page @loaded="appLoaded">
    <AbsoluteLayout ref="rootLayout">
      <StackLayout width="100%" height="100%">
        <StackLayout class="home">
          <Image :src="imageUrl" class="avatar"/>
          <StackLayout class="info">
            <Label text="ID:" class="label"></Label>
            <Label :text="id"></Label>
            <Label text="NAME:" class="label"></Label>
            <Label :text="name"></Label>
          </StackLayout>
          <StackLayout class="buttons">
            <Button automationText="customLogOut" @tap="logout" text="Log out"></Button>
          </StackLayout>
        </StackLayout>
      </StackLayout>

      <StackLayout left="0" top="0" height="100%" width="100%" class="backdrop" :class="classBackdrop" />
      <AbsoluteLayout ref="fabItemPosition" marginTop="87%" marginLeft="80%">
				<GridLayout ref="fabItemContainer" left="8" top="8">
					<FabItem row="1" :class="classItem1" color="#E94E77" title="E" />
					<FabItem row="1" :class="classItem2" color="#3FB8AF" title="U" />
					<FabItem row="1" :class="classItem3" color="#FCB653" title="V" />
				</GridLayout>
				<FabButton @onButtonTap="onButtonTap" :isActive="isActive" />
			</AbsoluteLayout>
    </AbsoluteLayout>
	</Page>
</template>

<script>
const app = require("tns-core-modules/application");
const platform = require("tns-core-modules/platform");

import { mapState, mapActions } from "vuex";
import Logger from "../../utils/logger.js"
import alert from "@/utils/alert";
import Home from "../Home/Home";
import Login from "../Login/Login";
import FabButton from "./FabButton";
import FabItem from "./FabItem";
import AuthService from "../../share/services/AuthService.js";

const authService = new AuthService();

export default {
  components: { FabButton, FabItem },
  data() {
    return {
      isActive: false
    };
  },
  created() {
    var userId = authService.getAuth();
    this.getCurrentUser({
      userId: userId
    });
  },
  computed: {
    ...mapState({
      id: state => state.authModule.id,
      name: state => state.authModule.name,
      imageUrl: state => state.authModule.imageUrl
    }),
    classItem1() {
      return this.isActive ? "raiseItem1" : "downItem1";
    },
    classItem2() {
      return this.isActive ? "raiseItem2" : "downItem2";
    },
    classItem3() {
      return this.isActive ? "raiseItem3" : "downItem3";
    },
    classBackdrop() {
      return this.isActive ? "backdrop-visible" : "backdrop-invisible";
    }
  },
  methods: {
    ...mapActions({
      getCurrentUser: "authModule/getCurrentUser",
      deleteCurrentUser: "authModule/deleteCurrentUser"
    }),

    logout() {
      this.deleteCurrentUser();
      this.$navigateTo(Login);
    },

    appLoaded(args) {
      let fabItemContainer = this.$refs.fabItemContainer.nativeView;
      let fabItemPosition = this.$refs.fabItemPosition.nativeView;
      let rootLayout = this.$refs.rootLayout.nativeView;

      // Needed to avoid masking child components on Android
      if (app.android && platform.device.sdkVersion >= "21") {
        fabItemContainer.android.setClipChildren(false);
        fabItemPosition.android.setClipChildren(false);
        rootLayout.android.setClipChildren(false);
      }
    },
    onButtonTap(args) {
      this.isActive = !this.isActive;
    }
  }
};
</script>

<style scoped>
.home {
  align-items: center;
  flex-direction: column;
  flex-grow: 2;
  vertical-align: middle;
  margin-left: 30;
  margin-right: 30;
  margin-top: 30;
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

.backdrop {
  background-color: rgba(29, 30, 35, 0.9);
  opacity: 0;
}

.backdrop-visible {
  animation-name: activateBackdrop;
  animation-duration: 0.25;
  animation-fill-mode: forwards;
}

.backdrop-invisible {
  animation-name: activateBackdrop;
  animation-duration: 0.25;
  animation-fill-mode: forwards;
  animation-direction: reverse;
}

.raiseItem1 {
  opacity: 1;
  animation-name: raiseItem1;
  animation-duration: 0.25;
  animation-timing-function: cubic-bezier(0.165, 0.84, 0.44, 1);
  animation-fill-mode: forwards;
}

.raiseItem2 {
  opacity: 1;
  animation-name: raiseItem2;
  animation-duration: 0.25;
  animation-timing-function: cubic-bezier(0.165, 0.84, 0.44, 1);
  animation-fill-mode: forwards;
}

.raiseItem3 {
  opacity: 1;
  animation-name: raiseItem3;
  animation-duration: 0.25;
  animation-timing-function: cubic-bezier(0.165, 0.84, 0.44, 1);
  animation-fill-mode: forwards;
}

.downItem1 {
  animation-name: raiseItem1;
  animation-duration: 0.2;
  animation-timing-function: cubic-bezier(0.895, 0.03, 0.685, 0.22);
  animation-fill-mode: forwards;
  animation-direction: reverse;
}

.downItem2 {
  animation-name: raiseItem2;
  animation-duration: 0.2;
  animation-timing-function: cubic-bezier(0.895, 0.03, 0.685, 0.22);
  animation-fill-mode: forwards;
  animation-direction: reverse;
}

.downItem3 {
  animation-name: raiseItem3;
  animation-duration: 0.2;
  animation-timing-function: cubic-bezier(0.895, 0.03, 0.685, 0.22);
  animation-fill-mode: forwards;
  animation-direction: reverse;
}

@keyframes activateBackdrop {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes raiseItem1 {
  from {
    opacity: 1;
    transform: translate(0, 0);
  }
  to {
    opacity: 1;
    transform: translate(0, -64);
  }
}

@keyframes raiseItem2 {
  from {
    opacity: 1;
    transform: translate(0, 0);
  }
  to {
    opacity: 1;
    transform: translate(0, -128);
  }
}

@keyframes raiseItem3 {
  from {
    opacity: 1;
    transform: translate(0, 0);
  }
  to {
    opacity: 1;
    transform: translate(0, -192);
  }
}
</style>
