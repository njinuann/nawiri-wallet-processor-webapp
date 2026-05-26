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
              @submit.prevent="fetchTransaction"
              method="post"
            >
              <fieldset>
                <legend>Search Transaction</legend>
                <v-text-field
                  v-model="parameters.txnRef"
                  :counter="12"
                  outlined
                  dense
                  prepend-icon="mdi-file-check"
                  label="Reference Number"
                ></v-text-field>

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

                <v-btn
                  :disabled="!valid"
                  color="success"
                  class="mr-4"
                  @click="fetchTransaction"
                  elevation="14"
                  outlined
                >
                  <v-icon left>mdi-magnify</v-icon>
                  Search
                </v-btn>
              </fieldset>
            </v-form>
          </v-card>
        </v-col>
        <v-col cols="6" md="8"> </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col cols="12" sm="6" md="12">
          <v-card
            class="pa-2"
            outlined
            tile
            :style="'border: 1px solid #FFA500; border-shadow: 10px 10px 10px #FFA500;'"
          >
            <v-card>
              <v-card-title>
                <v-text-field
                  v-model="search"
                  append-icon="mdi-magnify"
                  label="Search"
                  hide-details
                  class="mx-4"
                ></v-text-field>
              </v-card-title>

              <v-data-table
                :headers="headers"
                approveTxn
                :items="txnData"
                :items-per-page="5"
                class="elevation-1"
                :search="search"
              >
                <template v-slot:[`item.actions`]="{ item }">
                  <div>
                    <v-row>
                      <v-icon @click="approveTxn(item)" color="brown">
                        mdi-pencil
                      </v-icon>
                      <v-divider vertical></v-divider>
                      <v-icon @click="rejectTxn(item)" color="red">
                        mdi-close-circle
                      </v-icon>
                    </v-row>
                  </div>
                </template>
              </v-data-table>
              <v-card-actions>
                <v-btn class="mr-4" elevation="14" outlined @click="logout">
                  close
                </v-btn></v-card-actions
              >
            </v-card>
          </v-card>
        </v-col>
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
    parameters: {
      OPERATION: "FETCH_SUBMITTED_TXN",
      loginId: null,
      txnDate: null,
      txnRef: null,
    },
    txnParameters: {
      OPERATION: "APPROVE_SUBMITTED_TXN",
      itemData: null,
    },
    search: "",
    nameRules: [
      (v) => !!v || "Name is required",
      (v) => (v && v.length <= 10) || "Name must be less than 10 characters",
    ],
    max25chars: (v) => v.length <= 25 || "Input too long!",
    headers: [
      {
        text: "Ref Number",
        align: "start",
        filterable: false,
        value: "txnData.txnRef",
      },
      { text: "Account Number", value: "txnData.acctNo" },
      { text: "Contra Account", value: "txnData.contraAcct" },
      { text: "Customer Name", value: "txnData.custName" },
      { text: "Amount", value: "txnData.amount" },
      { text: "Txn Date", value: "txnData.txnDate" },
      { text: "Txn Ref", value: "txnData.txnRef" },
      { text: "Txn Desc", value: "txnData.txnDesc" },
      { text: "User", value: "txnData.loginId" },
      { text: "Action", value: "actions", sortable: false },
    ],
    customersData: [],
    txnHeaderData: [],

    selected: [],

    txnData: [],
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
    fetchTransaction(e) {
      if (this.$globalData.canApprove !== "Y") {
        alert(" User not authorized to perfrom this task  ");
        this.$router.push("/");
      } else {
        this.dialog = true;
        this.parameters.loginId = this.$globalData.loginId;
        console.log(` check my data ==> user name = ${this.parameters.txnRef}`);
        this.axios
          .post(this.$hostname, this.parameters)
          .then((result) => {
            console.warn(result.data);
            if (result.status == "200" && result.data.respCode == "00") {
              const map = new Map(Object.entries(result.data.Transactions));

              const arr = Array.from(map, function (item) {
                return { txnData: item[1] };
              });
              this.txnData = arr;

              console.log(this.txnData);
              this.show = true;
              console.warn("here");
              console.warn(this.txnData);
            } else {
              alert(result.data.respMsg);
            }
            this.dialog = false;
          })
          .catch((error) => {
            alert(error.message);
            this.dialog = false;
          });

        e.preventDefault();
      }
    },
    async approveTxn(item) {
      if (this.$globalData.canApprove !== "Y") {
        alert(" User not authorized to perfrom this task  ");
        this.$router.push("/");
      } else {
        this.dialog = true;
        this.txnParameters.itemData = item;
        await this.axios
          .post(this.$hostname, this.txnParameters)
          .then((result) => {
            console.log(result.data);
            console.log(result.data.customerType);
            if (result.status == "200" && result.data.respCode == "00") {
              alert(
                result.data.respMsg +
                  " [ " +
                  result.data.acctNo +
                  " ==> " +
                  result.data.contraAcctNo +
                  " ]"
              );
              this.deleteItem(item.txnRef);
            } else {
              alert("an Error occured" + result.data.respMsg);
            }
            this.dialog = false;
          })
          .catch((error) => {
            alert(error.message);
            this.dialog = false;
          });
      }
    },
    async rejectTxn(item) {
      if (this.$globalData.canApprove !== "Y") {
        alert(" User not authorized to perfrom this task  ");
        this.$router.push("/");
      } else {
        this.dialog = true;
        this.txnParameters.OPERATION = "REVERSE_SUBMITTED_TXN";
        this.txnParameters.itemData = item;
        await this.axios
          .post(this.$hostname, this.txnParameters)
          .then((result) => {
            console.log(result.data);
            console.log(result.data.customerType);
            if (result.status == "200" && result.data.respCode == "00") {
              alert(
                result.data.respMsg +
                  " [ " +
                  result.data.acctNo +
                  " ==> " +
                  result.data.contraAcctNo +
                  " ]"
              );
              this.deleteItem(item.txnRef);
            } else {
              alert("an Error occured" + result.data.respMsg);
            }
            this.dialog = false;
          })
          .catch((error) => {
            alert(error.message);
            this.dialog = false;
          });
      }
    },
    deleteItem(txRef) {
      this.txnData.splice(
        this.txnData.findIndex((e) => e.txnRef == txRef),
        1
      );
      //this.$delete(this.txnData, index);
    },
    // rejectTxn(item) {
    //   this.deleteItem(item.txnRef);
    // },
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
      this.$globalData.showMainBar = false;
      this.$router.push("/");
    },
    enterSelect(values) {
      var names = values.map(function (value) {
        return value.customersData.customerNo;
      });
      console.log(names);
    },
  },
};
</script>
