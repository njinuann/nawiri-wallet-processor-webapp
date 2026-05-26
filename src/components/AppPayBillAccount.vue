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
        <v-col cols="12" sm="6" md="6">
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
              @submit.prevent="savePayBillNumber"
              method="post"
            >
              <fieldset>
                <legend>Paybill Details</legend>
                <v-row dense>
                  <v-col>
                    <v-text-field
                      v-model="parameters.accountNumber"
                      :counter="12"
                      outlined
                      dense
                      prepend-icon="mdi-account"
                      label="Account Number"
                    ></v-text-field>
                  </v-col>
                  <v-col>
                    <v-btn
                      :disabled="!valid"
                      color="success"
                      class="mr-4"
                      @click="fetchAccount"
                      elevation="14"
                      outlined
                    >
                      <v-icon left>mdi-account-search</v-icon>
                      Search
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row dense>
                  <v-col>
                    <v-text-field
                      v-model="parameters.payBillRef"
                      :counter="12"
                      :readonly="true"
                      outlined
                      dense
                      prepend-icon="mdi-clipboard-text"
                      label="PayBill Reference"
                    ></v-text-field>
                  </v-col>
                  <v-col>
                    <v-btn
                      :disabled="!showGererate"
                      color="success"
                      class="mr-4"
                      @click="generatePayBillNumber"
                      elevation="14"
                      outlined
                    >
                      <v-icon left>mdi-arrange-bring-forward</v-icon>
                      Generate
                    </v-btn>
                  </v-col>
                </v-row>

                <v-text-field
                  v-model="parameters.accountName"
                  :counter="50"
                  outlined
                  dense
                  prepend-icon="mdi-clipboard-account"
                  label="Customer Name"
                  :readonly="true"
                ></v-text-field>
                <v-row dense>
                  <v-col>
                    <v-text-field
                      v-model="parameters.custNumber"
                      :counter="12"
                      outlined
                      dense
                      prepend-icon="mdi-clipboard-account"
                      label="customer Number"
                      :readonly="true"
                    ></v-text-field>
                  </v-col>
                  <v-col>
                    <v-text-field
                      v-model="parameters.mobileNumber"
                      :counter="12"
                      outlined
                      dense
                      prepend-icon="mdi-cellphone-basic"
                      label="mobile Number"
                      :readonly="true"
                    ></v-text-field>
                  </v-col>
                </v-row>
                <v-btn
                  :disabled="!showSave"
                  color="success"
                  class="mr-4"
                  @click="savePayBillNumber"
                  elevation="14"
                  outlined
                >
                  <v-icon left>mdi-save</v-icon>
                  Save Paybill Record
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
    showGererate: false,
    showSave: false,
    validationCustNo: null,
    txnDate1: null,
    txnDate2: null,
    parameters: {
      OPERATION: "FETCH_CUSTOMER",
      loginId: null,
      txnDate: null,
      accountNumber: null,
      payBillRef: null,
      accountName: null,
      custNumber: null,
      mobileNumber: null,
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
        text: "Account Number",
        align: "start",
        filterable: false,
        value: "txnData.accountNumber",
      },
      { text: "Rec No", value: "txnData.recNo" },
      { text: "Customer Number", value: "txnData.customerNumber" },
      { text: "Paybill Code", value: "txnData.payBillReference" },
      { text: "Account Number", value: "txnData.accountNumber" },
      { text: "Customer Name", value: "txnData.accountName" },
      { text: "Mobile Number", value: "txnData.mobileNumber" },
      { text: "Create Date", value: "txnData.createDate" },
      { text: "User", value: "txnData.userId" },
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
    this.fetchAllAccount();
  },

  methods: {
    checkDisplay() {
      if (this.$globalData.userName !== null) {
        this.showHome = true;
      } else {
        this.showHome = false;
        this.$router.push("/");
      }
    },
    clearFields(clearAcctNumber) {
      if (clearAcctNumber === "Y") {
        this.parameters.accountNumber = "";
      }
      this.parameters.accountName = "";
      this.parameters.mobileNumber = "";
      this.parameters.payBillRef = "";
      this.parameters.custNumber = "";
      this.showGererate = false;
      this.showSave = false;
    },
    fetchAccount() {
      if (this.$globalData.canAddPayBillAccount !== "Y") {
        alert(" User not authorized to perfrom this task  ");
      } else {
        this.dialog = true;
        this.parameters.OPERATION = "FETCH_ACCOUNT";
        this.parameters.loginId = this.$globalData.loginId;

        this.axios
          .post(this.$hostname, this.parameters)
          .then((result) => {
            console.log(result.data);
            if (result.status == "200") {
              if (result.data.respCode == "00") {
                this.parameters.accountName = result.data.Account.accountName;
                this.parameters.mobileNumber = result.data.Account.mobileNumber;
                this.parameters.payBillRef =
                  result.data.Account.payBillReference;
                this.parameters.custNumber = result.data.Account.custNo;

                if (
                  result.data.Account.custNo !== null &&
                  result.data.Account.accountName !== null &&
                  result.data.Account.payBillReference !== 0
                ) {
                  this.showGererate = false;
                  this.showSave = false;
                } else {
                  this.parameters.payBillRef = "";
                  this.showGererate = true;
                }
              } else {
                alert("Failed to load account");
                this.clearFields("N");
              }

              console.log("hereeeeeeee");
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
      }
    },
    fetchAllAccount() {
      this.dialog = true;
      this.parameters.OPERATION = "FETCH_ALL_ACCOUNTS";
      this.parameters.loginId = this.$globalData.loginId;
      this.parameters.accountNumber = this.accountNumber;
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
    },
    async savePayBillNumber(e) {
      if (this.$globalData.canAddPayBillAccount !== "Y") {
        alert(" User can authorized to perfrom this task  ");
      } else {
        this.parameters.OPERATION = "SAVE_PAYBILL_ACCOUNT";
        console.log(this.parameters);
        this.dialog = true;
        await this.axios
          .post(this.$hostname, this.parameters)
          .then((result) => {
            console.log(result.data);
            console.log(result.data.payBillInfo);
            if (result.status == "200" && result.data.respCode == "00") {
              alert(
                result.data.respMsg + " [ " + result.data.payBillInfo + " ]"
              );
              this.fetchAllAccount();
              this.clearFields("Y");
              this.dialog = false;
            } else {
              alert("an Error occured" + result.data.respMsg);
              this.dialog = false;
            }
          })
          .catch((error) => {
            alert(error.message);
            this.dialog = false;
          });
        e.preventDefault();
      }
    },
    async generatePayBillNumber(e) {
      if (this.$globalData.canAddPayBillAccount !== "Y") {
        alert(" User can authorized to perfrom this task  ");
      } else {
        this.parameters.OPERATION = "GENERATE_PAYBILL_CODE";
        console.log(this.parameters);
        this.dialog = true;
        await this.axios
          .post(this.$hostname, this.parameters)
          .then((result) => {
            console.log(result.data);
            console.log(result.data.payBillReference);
            if (result.status == "200" && result.data.respCode == "00") {
              this.parameters.payBillRef = result.data.payBillReference;
              this.parameters.accountNumber = result.data.accountNumber;
              if (result.data.payBillReference !== null) {
                this.showSave = true;

                alert(
                  "Successifully Generated [ " +
                    result.data.payBillReference +
                    " ==> " +
                    result.data.accountNumber +
                    " ]"
                );
              }
              this.dialog = false;
            } else {
              alert("an Error occured" + result.data.respMsg);
              this.dialog = false;
            }
          })
          .catch((error) => {
            alert(error.message);
            this.dialog = false;
          });
        e.preventDefault();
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
      this.$globalData.canAddPayBillAccount = "N";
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
