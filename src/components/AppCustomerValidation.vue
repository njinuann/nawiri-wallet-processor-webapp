<template>
  <div>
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
                  v-model="txnDate1"
                  :close-on-content-click="true"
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

                <v-menu
                  v-model="txnDate2"
                  :close-on-content-click="true"
                  :nudge-right="40"
                  transition="scale-transition"
                  offset-y
                  min-width="auto"
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-text-field
                      v-model="dateEndDate"
                      label="End Date"
                      prepend-icon="mdi-calendar"
                      readonly
                      outlined
                      dense
                      v-bind="attrs"
                      v-on="on"
                    ></v-text-field>
                  </template>
                  <v-date-picker
                    v-model="dateEndDate"
                    @input="endDate = false"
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
                :items="txnData"
                :items-per-page="5"
                class="elevation-1"
                :search="search"
              >
                <template v-slot:[`item.actions`]="{ item }">
                  <v-icon @click="submitTxn(item)" color="brown">
                    mdi-pencil
                  </v-icon>
                </template>
                <template v-slot:[`item.txnData.contraAcct`]="props">
                  <v-edit-dialog
                    :return-value.sync="props.item.txnData.contraAcct"
                    large
                    persistent
                  >
                    <div>{{ props.item.txnData.contraAcct }}</div>
                    <template v-slot:input>
                      <div class="mt-4 text-h6">Update contraAcct</div>
                      <v-text-field
                        v-model="props.item.txnData.contraAcct"
                        :rules="[max25chars]"
                        label="Edit"
                        single-line
                        counter
                        autofocus
                      ></v-text-field>
                    </template>
                  </v-edit-dialog>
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
    txnDate1: null,
    txnDate2: null,
    parameters: {
      OPERATION: "FETCH_TXN",
      loginId: null,
      txnDate: null,
      txnEndDate: null,
      txnRef: null,
    },
    txnParameters: {
      OPERATION: "SUBMIT_TXN",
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
      { text: "Dest Account", value: "txnData.contraAcct" },
      { text: "Amount", value: "txnData.amount" },
      { text: "Txn Date", value: "txnData.txnDate" },
      { text: "Txn Ref", value: "txnData.txnRef" },
      { text: "Txn Desc", value: "txnData.txnDesc" },
      { text: "User", value: "txnData.loginId" },
      { text: "Submit Txn", value: "actions", sortable: false },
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
    dateEndDate: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    endDate: false,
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
      if (this.$globalData.canInitiate !== "Y") {
        alert(" User not authorized to perfrom this task  ");
      } else {
        this.dialog = true;
        this.parameters.loginId = this.$globalData.loginId;
        this.parameters.txnDate = this.dateCreateDate;
        this.parameters.txnEndDate = this.dateEndDate;
        console.log(` check my data ==> user name = ${this.parameters.txnRef}`);

        this.axios
          .post(this.$hostname, this.parameters)
          .then((result) => {
            console.log(result.data);
            if (result.status == "200" && result.data.respCode == "00") {
              const map = new Map(Object.entries(result.data.Transactions));

              const arr = Array.from(map, function (item) {
                return { txnData: item[1] };
              });
              this.txnData = arr;

              console.log(this.txnData);
              this.show = true;
              console.log("here");
              console.log(this.txnData);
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
    async submitTxn(item) {
      if (this.$globalData.canInitiate !== "Y") {
        alert(" User can authorized to perfrom this task  ");
      } else {
        this.txnParameters.itemData = item;
        console.log(this.txnParameters);
        this.dialog = true;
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
              this.dialog = false;
              console.log(item);
              this.deleteItem(item.txnRef);
            } else {
              alert("an Error occured" + result.data.respMsg);
              this.dialog = false;
            }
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
