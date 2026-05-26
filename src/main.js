import Vue from "vue";
import App from "./App.vue";
import IdleVue from "idle-vue";
import vuetify from "./plugins/vuetify";
import Vuetify from "vuetify/lib";
import VueRouter from "vue-router";
import ProgressBar from "vuejs-progress-bar";
import AppLogin from "./components/AppLogin";
import AppCustomerValidation from "./components/AppCustomerValidation";
import AppCustomerSearch from "./components/AppCustomerSearch";
import AppUser from "./components/AppUser";
import AppHome from "./components/AppHome";
import AppDashboard from "./components/AppDashboard";
import AppProcessBatch from "./components/AppProcessBatch";
import AppCustomerTxApproval from "./components/AppCustomerTxApproval";
import AppPayBillAccount from "./components/AppPayBillAccount";

Vue.use(VueRouter);
Vue.use(Vuetify);
Vue.use(ProgressBar);
Vue.config.productionTip = false;

const eventsHub = new Vue();

Vue.use(IdleVue, {
  eventEmitter: eventsHub,
  idleTime: 300000,
});

//Vue.prototype.$hostname = "http://localhost/router.php";
Vue.prototype.$hostname = "http://10.10.1.91/router.php";

Vue.prototype.$globalData = Vue.observable({
  userName: null,
  loginId: null,
  userRole: null,
  roleId: null,
  processingDate: null,
  buName: null,
  buId: null,
  systemDate: null,
  canInitiate: null,
  canApprove: null,
  canAssignUser: null,
  canCreateBatch: null,
  canAddPayBillAccount: null,
  showToolbars: false,
  showMainBar: false,
});

const routes = [
  {
    path: "/",
    name: "Login",
    component: AppLogin,
  },
  {
    path: "/dashboard",
    name: "dashboard",
    component: AppDashboard,
  },
  {
    path: "/home",
    name: "home",
    component: AppHome,
  },
  {
    path: "/customervalidation",
    name: "validation",
    component: AppCustomerValidation,
  },
  {
    path: "/user",
    name: "user",
    component: AppUser,
  },
  {
    path: "/txapproval",
    name: "approval",
    component: AppCustomerTxApproval,
  },
  {
    path: "/customersearch/:no",
    name: "search",
    component: AppCustomerSearch,
  },
  {
    path: "/processbatch",
    name: "processbatch",
    component: AppProcessBatch,
  },
  {
    path: "/paybillAccount",
    name: "paybillAccount",
    component: AppPayBillAccount,
  },
];
const router = new VueRouter({ mode: "history", routes });

new Vue({
  router: router,
  vuetify,
  onIdle() {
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
  render: (h) => h(App),
}).$mount("#app");
