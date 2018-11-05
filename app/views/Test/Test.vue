<template>
	<Page>
		<ActionBar title="Home" class="action-bar" />
    <GridLayout rows="*" columns="*">
        <StackLayout class="main-container">
          <Button text="Button" @tap="onButtonTap" />
        </StackLayout>
        <GridLayout v-if="isBusy" rows="*" columns="*">
          <GridLayout rows="*" columns="*" style="background-color: black; opacity: 0.35" />
          <ActivityIndicator color="green" :busy="isBusy" class="activity-indicator" />
        </GridLayout>
    </GridLayout>
	</Page>
</template>

<script>
import { mapState, mapActions } from "vuex";
import alert from "../../utils/alert";
import Logger from "../../utils/logger.js";

export default {
  data() {
    return {
      isBusy: true
    };
  },
  created() {},
  computed: {},
  methods: {}
};
</script>

<style scoped>
  .main-container {
    height: 425;
    margin-left: 30;
    margin-right: 30;
    background-color: white;
  }
</style>
