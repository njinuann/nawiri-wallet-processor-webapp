<template>
  <div>
    <v-container class="red lighten-5" :fluid="true">
      <v-row no-gutters>
        <v-col cols="12" sm="6" md="4">
          <v-card
            class="pa-3"
            outlined
            tile
            elevation="20"
            min-height="200"
            :style="'border: 1px solid #5198E9; border-shadow: 10px 10px 10px #5198E9;'"
          >
            <v-form
              ref="form"
              v-model="valid"
              lazy-validation
              @submit.prevent="fetchUsers"
              method="post"
            >
              <fieldset>
                <legend>User Details</legend>
                <v-row dense>
                  <v-col>
                    <v-text-field
                      v-model="parameters.loginId"
                      :counter="12"
                      outlined
                      dense
                      prepend-icon="mdi-account-search"
                      label="Login Id"
                    ></v-text-field
                  ></v-col>
                  <v-col>
                    <v-btn
                      :disabled="!valid"
                      color="success"
                      class="mr-4"
                      @click="fetchUsers"
                      elevation="14"
                      outlined
                    >
                      <v-icon left>mdi-magnify</v-icon>
                      Search
                    </v-btn>
                  </v-col>
                </v-row>

                <v-text-field
                  v-model="parameters.staffName"
                  :readonly="true"
                  :counter="50"
                  outlined
                  dense
                  prepend-icon="mdi-account-box"
                  label="Staff Name"
                ></v-text-field>
                <v-text-field
                  v-model="parameters.empNo"
                  :counter="12"
                  :readonly="true"
                  outlined
                  dense
                  prepend-icon="mdi-account-edit"
                  label="Staff Number"
                ></v-text-field>
                <v-row>
                  <v-col>
                    <v-checkbox
                      v-model="parameters.checkbox"
                      label="Submit Txn"
                      value="submit"
                    ></v-checkbox>
                  </v-col>
                  <v-col>
                    <v-checkbox
                      v-model="parameters.checkbox"
                      label="Approve Txn"
                      value="approve"
                    ></v-checkbox>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      v-model="parameters.checkbox"
                      label="Create User"
                      value="createUser"
                    ></v-checkbox>
                  </v-col>
                  <v-col>
                    <v-checkbox
                      v-model="parameters.checkbox"
                      label="Create Batch"
                      value="createbatch"
                    ></v-checkbox>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      v-model="parameters.checkbox"
                      label="Add Paybill"
                      value="addPaybill"
                    ></v-checkbox>
                  </v-col>
                  <v-col> </v-col>
                </v-row>
                <v-menu
                  v-model="parameters.txnDate"
                  :close-on-content-click="false"
                  :nudge-right="40"
                  transition="scale-transition"
                  offset-y
                  min-width="auto"
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-text-field
                      v-model="dateCreateDate"
                      label="Create Date"
                      prepend-icon="mdi-calendar"
                      readonly
                      outlined
                      dense
                      v-bind="attrs"
                      v-on="on"
                    ></v-text-field>
                  </template>
                  <v-date-picker
                    v-model="dateCreateDate"
                    @input="createDate = false"
                  ></v-date-picker>
                </v-menu>
                <p>selected Roles [ {{ parameters.checkbox }} ]</p>
                <v-btn
                  :disabled="!valid"
                  color="success"
                  class="mr-4"
                  @click="saveUser"
                  elevation="14"
                  outlined
                >
                  <v-icon left>mdi-content-save-all</v-icon>
                  Save
                </v-btn>
              </fieldset>
            </v-form>
          </v-card>
        </v-col>
        <v-col cols="6" md="8"> </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col cols="6" md="2"> </v-col>
      </v-row>
    </v-container>
    <v-dialog v-model="dialog" hide-overlay persistent width="500">
      <v-card color="primary" dark>
        <v-card-text>
          Please wait
          <v-progress-linear
            indeterminate
            color="white"
            class="mb-0"
          ></v-progress-linear>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import Vue from "vue";
import axios from "axios";
import VueAxios from "vue-axios";
Vue.use(VueAxios, axios);
export default {
  data: () => ({
    dialog: false,
    show: true,
    valid: true,
    validationCustNo: null,
    roles: ["", "Initiator", "Approve", "Assign_Role"],

    fetchParameters: {
      OPERATION: "FETCH_USERS",
      loginId: null,
    },
    parameters: {
      OPERATION: "SAVE_USER",
      empNo: null,
      loginId: null,
      staffName: null,
      sysUserId: null,
      role: null,
      txnDate: null,
      userId: null,
      checkbox: ["submit"],
    },
    search: "",
    nameRules: [
      (v) => !!v || "Name is required",
      (v) => (v && v.length <= 10) || "Name must be less than 10 characters",
    ],

    customersData: [],
    txnHeaderData: [],

    selected: [],

    customerTypeData: [],
    props: ["list"],
    dateCreateDate: new Date(
      Date.now() - new Date().getTimezoneOffset() * 60000
    )
      .toISOString()
      .substr(0, 10),
    createDate: false,
  }),
  mounted: function () {
    this.checkDisplay(); //method1 will execute at pageload
  },
  methods: {
    checkDisplay() {
      console.log("++++++++++++++++++++++ " + this.$globalData.userName);
      if (this.$globalData.userName !== null) {
        this.showHome = true;
      } else {
        this.showHome = false;
        this.$router.push("/");
      }
    },
    fetchUsers(e) {
      if (this.$globalData.canAssignUser !== "Y") {
        alert(" User can authorized to perfrom this task  ");
      } else {
        console.log("++++++++++++++++++++++ " + this.parameters.loginId);
        this.dialog = true;
        this.fetchParameters.loginId = this.parameters.loginId;
        this.axios
          .post(this.$hostname, this.fetchParameters)
          .then((result) => {
            console.warn(result.data);
            if (result.status == "200") {
              if (result.data.respCode == "00") {
                this.parameters.empNo = result.data.UserData.staffNo;
                this.parameters.sysUserId = result.data.UserData.sysUserId;
                this.parameters.staffName = result.data.UserData.userName;
                this.parameters.txnDate = result.data.UserData.systemdate;
                this.parameters.checkbox = result.data.userRole;

                this.show = true;
                console.warn("here");
              } else {
                alert(result.data.respMessage);
              }
            } else {
              alert("No Connection " + result.status);
            }
          })
          .catch((error) => {
            alert(error.message);
          });
        this.dialog = false;
        e.preventDefault();
      }
    },
    async saveUser() {
      this.dialog = true;
      this.parameters.userId = this.$globalData.loginId;
      await this.axios
        .post(this.$hostname + "/saveUser", this.parameters)
        .then((result) => {
          console.log(result.data);
          console.log(result.data.customerType);
          if (result.status == "200" && result.data.respCode == "00") {
            alert("Saved successfully");
          } else {
            alert("an Error occured" + result.data.respMsg);
          }
        })
        .catch((error) => {
          alert(error.message);
        });
      this.dialog = false;
    },
  },
};
</script>
