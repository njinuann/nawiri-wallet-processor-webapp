<template>
  <v-app>
    <v-main>
      <AppToolbar />
      <AppHome />
      <router-view />
      <AppFooter />
    </v-main>
  </v-app>
</template>

<script>
import AppToolbar from "./components/AppToolbar";
import AppFooter from "./components/AppFooter";
import AppHome from "./components/AppHome";

export default {
  name: "App",

  components: {
    AppToolbar,
    AppFooter,
    AppHome,
  },

  data: () => ({
    showHome: false,
    //
  }),
};
</script>
