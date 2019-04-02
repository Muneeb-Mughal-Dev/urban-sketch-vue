<template>
  <layout name="LayoutDefault">
    <c-login></c-login>
  </layout>
</template>

<script>
import cLogin from "@/components/c-login/cLogin";

export default {
  name: "login",
  components: {
    cLogin
  },
  created() {
  }
};
</script>

<style scoped>
</style>
