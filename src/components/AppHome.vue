<template>
  <div>
    <nav>
      <v-navigation-drawer v-model="drawer" dark app class="blue darken-4">
        <v-layout column align-center>
          <v-flex class="mt-5">
            <v-avatar size="100">
              <img src="/img1.png" alt="" />
            </v-avatar>
            <p class="white--text subheading mt-1 text-center">
              {{ $globalData.userName }}
            </p>
          </v-flex>
        </v-layout>
        <v-divider></v-divider>
        <v-list flat>
          <v-list-item
            v-for="link in displayedList"
            :key="link.text"
            router
            :to="link.route"
            active-class="border"
          >
            <v-list-item-action>
              <v-icon>{{ link.icon }}</v-icon>
            </v-list-item-action>
            <v-list-item-content>
              <v-list-item-title>{{ link.text }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-navigation-drawer>
    </nav>
  </div>
</template>

<script>
export default {
  data: () => ({
    lockSelection: false,
    drawer: false,
    links: [
      {
        icon: "mdi-home",
        text: "Dashboard",
        route: "/dashboard",
      },
    ],
  }),
  mounted: function () {
    this.checkDisplay(); //method1 will execute at pageload
  },

  methods: {
    checkDisplay() {
      this.drawer = this.$globalData.showMainBar;
      console.log("On Load====> " + this.drawer);
      console.log("++++++++++++++++++++++ ");
      this.links = [];
      this.links.push({
        icon: "mdi-home",
        text: "Dashboard",
        route: "/dashboard",
      });

      if (this.$globalData.userName !== null) {
        if (this.$globalData.canInitiate === "Y") {
          this.links.push({
            icon: "mdi-format-list-checks",
            text: "Process Txn",
            route: "/customervalidation",
          });
        }
        if (this.$globalData.canApprove === "Y") {
          this.links.push({
            icon: "mdi-database-plus",
            text: "Approve Txn",
            route: "/txapproval",
          });
        }
        if (this.$globalData.canAssignUser === "Y") {
          this.links.push({
            icon: "mdi-account-tie",
            text: "User Config",
            route: "/user",
          });
        }
        if (this.$globalData.canCreateBatch === "Y") {
          this.links.push({
            icon: "mdi-format-align-justify",
            text: "Cheque Upload Batch",
            route: "/processBatch",
          });
        }
        if (this.$globalData.canAddPayBillAccount === "Y") {
          this.links.push({
            icon: "mdi-account-convert",
            text: "Pay Bill Account",
            route: "/paybillAccount",
          });
        }
      }
    },
  },
  computed: {
    displayedList() {
      this.checkDisplay();
      return this.links;
    },
  },
};
</script>
<style scoped>
.border {
  border-left: 4px solid #a11414;
}
</style>
