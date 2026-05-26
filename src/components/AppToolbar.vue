<template>
  <div v-show="`$globalData.$globalData.loginId`">
    <v-card color="grey lighten-4" flat height="50px" tile>
      <v-toolbar dense color="blue darken-4">
        <!--v-app-bar-nav-icon></v-app-bar-nav-icon-->
        <img
          src="../assets/Nawiri-Sacco_Logo1.png"
          width="140px"
          height="auto"
        />
        <!--v-toolbar-title>Title</v-toolbar-title-->

        <v-spacer></v-spacer>
        <v-btn icon @click="logout">
          <v-icon>mdi-account-arrow-right</v-icon>
        </v-btn>
      </v-toolbar>
    </v-card>
    <v-system-bar dense color="blue lighten-1" height="41">
      <v-icon large>mdi-account-tie</v-icon>Name:
      <strong>{{ $globalData.loginId }}</strong>
      <v-spacer></v-spacer>

      <v-icon large>mdi-account-clock</v-icon>Login Date:
      <strong>{{ currentDate }} {{ currentTime }}</strong>
      <v-spacer></v-spacer>
      <v-icon large>mdi-clock-time-eight</v-icon>System Date:
      <strong>{{ $globalData.processingDate }}</strong>
      <v-spacer></v-spacer>
      <v-spacer></v-spacer><v-spacer></v-spacer><v-spacer></v-spacer
      ><v-spacer></v-spacer><v-spacer></v-spacer><v-spacer></v-spacer>

      <v-spacer></v-spacer>
    </v-system-bar>
  </div>
</template>

<script>
export default {
  name: "AppToolbar",

  data: () => ({
    display: false,
    currentDate: "",
    currentTime: "",
    userName: null,
    userRole: null,
    systemDate: null,
  }),
  methods: {
    checkDisplay() {
      console.log("++++++++++++++++++++++ " + this.$globalData.userName);
      if (this.$globalData.userName !== null) {
        return true;
      } else {
        return false;
      }
    },
    logout() {
      this.$globalData.userName = null;
      this.$globalData.loginId = null;
      this.$globalData.userRole = null;
      this.$globalData.roleId = null;
      this.$globalData.processingDate = null;
      this.$globalData.buName = null;
      this.$globalData.buId = null;
      this.$globalData.systemDate = null;
      this.$globalData.canInitiate = "N";
      this.$globalData.canApprove = "N";
      this.$globalData.canAssignUser = "N";
      this.$globalData.canCreateBatch = "N";
      this.$globalData.canAddPayBillAccount = "N";
      this.$globalData.showMainBar = false;
      this.$router.push("/");
    },
    showDate: function () {
      return new Date().toLocaleDateString();
    },
    showTime: function () {
      return new Date().toLocaleTimeString();
    },
  },
  mounted: function () {
    this.currentDate = this.showDate();
    this.currentTime = this.showTime();
  },
};
</script>
