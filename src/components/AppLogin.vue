<template>
  <v-container bg fill-height grid-list-md text-xs-center>
    <v-layout row wrap align-center>
      <v-flex>
        <v-card
          elevation="20"
          max-width="400"
          outlined
          class="mx-auto"
          :style="'border: 1px solid #5198E9; border-shadow: 10px 10px 10px #5198E9;'"
        >
          <v-container>
            <v-progress-linear
              :active="loading"
              :indeterminate="loading"
              absolute
              top
              color="deep-purple accent-4"
            ></v-progress-linear>
            <v-toolbar-title class="text-h6 blue--text pl-0"
              >Login</v-toolbar-title
            >
            <v-divider></v-divider>

            <v-form
              class="spacing-playground pt-10 pr-6"
              ref="form"
              v-model="valid"
              lazy-validation
              @submit.prevent="postData"
              method="post"
            >
              <v-text-field
                v-model="posts.username"
                :counter="10"
                :rules="nameRules"
                label="Username"
                outlined
                dense
                required
                prepend-icon="mdi-account-tie "
                @input="onChange"
              ></v-text-field>

              <!-- :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'" -->
              <!-- :type="show1 ? 'password' : 'password'" -->
              <v-text-field
                :type="'password'"
                v-model="posts.password"
                :rules="passwordRules"
                label="Password"
                outlined
                dense
                required
                prepend-icon="mdi-account-key-outline"
                @click:append="show1 = !show1"
              ></v-text-field>

              <v-btn
                :disabled="!valid"
                color="success"
                class="mr-4"
                @click="validate"
                type="submit"
                outlined
                elevation="14"
              >
                Login
              </v-btn>
            </v-form>
          </v-container>
        </v-card>
      </v-flex>
    </v-layout>
  </v-container>
</template>

<script>
import Vue from "vue";
import axios from "axios";
import VueAxios from "vue-axios";
Vue.use(VueAxios, axios);
export default {
  data: () => ({
    loading: false,
    valid: true,
    show1: false,
    show4: false,
    nameRules: [
      (v) => !!v || "UserName is required",
      (v) =>
        (v && v.length <= 10) || "User Name must be less than 10 characters",
    ],
    passwordRules: [
      (v) => !!v || "Password is required",
      (v) =>
        (v && v.length <= 20) || "password must be less than 20 characters",
    ],

    posts: {
      OPERATION: "VALIDATE_USER",
      username: null,
      password: null,
    },
  }),
  // watch: {
  //   loading(val) {
  //     if (!val) return;

  //     setTimeout(() => (this.loading = false), 3000);
  //   },
  // },
  methods: {
    onChange() {
      this.posts.username = this.posts.username.toUpperCase();
    },
    validate() {
      this.loading = true;
      this.$refs.form.validate();
    },
    reset() {
      this.$refs.form.reset();
    },
    resetValidation() {
      this.$refs.form.resetValidation();
    },

    postData(e) {
      this.loading = true;
      console.log(` check my data ==> user name = ${this.posts}`);
      this.axios
        .post(this.$hostname, this.posts)
        .then((result) => {
          console.warn(result);
          console.warn(result.data.respCode);
          if (result.status == "200" && result.data.respCode == "00") {
            console.log("1 " + result.data.userName);
            console.log("2 " + result.data.submitRole);
            console.log("3 " + result.data.approveRole);
            console.log("4 " + result.data.createUserRole);
            console.log("5 " + result.data.createBatchRole);
            console.log("6 " + result.data.addPayBillAccountRole);

            this.$globalData.userName = result.data.userName;
            this.$globalData.loginId = result.data.loginId;
            this.$globalData.canInitiate = result.data.submitRole;
            this.$globalData.canApprove = result.data.approveRole;
            this.$globalData.canAssignUser = result.data.createUserRole;
            this.$globalData.canCreateBatch = result.data.createBatchRole;
            this.$globalData.processingDate = result.data.processingDate;
            this.$globalData.canAddPayBillAccount =
              result.data.addPayBillAccountRole;

            this.$router.push("/dashboard");
            this.$globalData.showMainBar = true;
            this.loading = false;
          } else {
            alert("Invalid User");
            this.loading = false;
          }
        })
        .catch((error) => {
          alert(error.message);
          this.loading = false;
        });
      e.preventDefault();
    },
  },
};
</script>