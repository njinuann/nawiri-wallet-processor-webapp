<template>
  <div>
    <v-form
      ref="form"
      lazy-validation
      @submit.prevent="postData"
      method="post"
      onload="fetchData"
    >
      <v-container class="orange lighten-4" :fluid="true">
        <v-row no-gutters>
          <v-col cols="12" sm="6" md="8">
            <v-card :style="'border: 2px solid #5198E9; '">
              <v-app-bar color="#F7D884" dense>
                <v-toolbar-title class="text-h6 blue--text pl-0"
                  >VFR Customer Information</v-toolbar-title
                >

                <template v-slot:extension>
                  <v-tabs
                    v-model="tab"
                    align-with-title
                    background-color="orange lighten-3"
                  >
                    <v-tab href="#personalInfo">Personal Info </v-tab>
                    <v-tab href="#addressInfo">Address Info </v-tab>
                    <v-tab href="#bankInfo">Bank Info </v-tab>
                    <v-tab href="#contactInfo">Contact Info </v-tab>

                    <v-tab href="#idInfo">Identification Info </v-tab>
                    <v-tab href="#statutoryInfo">Statutory Info </v-tab>
                    <v-tab href="#customInfo">Custom Info </v-tab>
                    <v-tab href="#imageInfo">Image Info </v-tab>
                  </v-tabs>
                </template>
              </v-app-bar>
              <v-sheet
                id="scrolling-techniques-3"
                class="overflow-y-auto"
                color="#F7D884"
                max-height="735"
              >
                <v-container style="height: 700px">
                  <v-tabs-items :value="tab">
                    <v-tab-item value="personalInfo">
                      <v-app>
                        <v-main>
                          <v-container class="yellow lighten-5">
                            <v-card class="mx-auto">
                              <div class="pa-1 rounded-0 orange lighten-5">
                                <v-row dense>
                                  <v-col>
                                    <fieldset>
                                      <legend>Nida Search</legend>
                                      <div class="pa-1 rounded-0">
                                        <v-row>
                                          <v-col cols="auto">
                                            <v-text-field
                                              v-model="custVariables.idNumber"
                                              :counter="16"
                                              dense
                                              outlined
                                              label="ID Number"
                                            ></v-text-field>
                                          </v-col>
                                          <v-col>
                                            <v-btn
                                              :disabled="show"
                                              color="success"
                                              class="mr-4"
                                              elevation="14"
                                              outlined
                                              @click="dialog = true"
                                            >
                                              Search
                                            </v-btn></v-col
                                          >
                                        </v-row>
                                      </div>

                                      <div>
                                        <v-row>
                                          <v-col>
                                            <v-text-field
                                              v-model="custVariables.idType"
                                              outlined
                                              dense
                                              label="ID type"
                                            ></v-text-field>
                                          </v-col>

                                          <v-col
                                            ><v-menu
                                              v-model="issueDate"
                                              :close-on-content-click="false"
                                              :nudge-right="40"
                                              transition="scale-transition"
                                              offset-y
                                              min-width="auto"
                                            >
                                              <template
                                                v-slot:activator="{ on, attrs }"
                                              >
                                                <v-text-field
                                                  v-model="dateIssueDate"
                                                  label="issue Date"
                                                  prepend-icon="mdi-calendar"
                                                  readonly
                                                  outlined
                                                  dense
                                                  v-bind="attrs"
                                                  v-on="on"
                                                ></v-text-field>
                                              </template>
                                              <v-date-picker
                                                v-model="dateIssueDate"
                                                @input="issueDate = false"
                                              ></v-date-picker> </v-menu
                                          ></v-col>
                                          <v-col
                                            ><v-menu
                                              v-model="expireDate"
                                              :close-on-content-click="false"
                                              :nudge-right="40"
                                              transition="scale-transition"
                                              offset-y
                                              min-width="auto"
                                            >
                                              <template
                                                v-slot:activator="{
                                                  on,
                                                  expiryDate,
                                                }"
                                              >
                                                <v-text-field
                                                  v-model="dateExpiryDate"
                                                  label="Expiry Date"
                                                  prepend-icon="mdi-calendar"
                                                  readonly
                                                  outlined
                                                  dense
                                                  item-text="label"
                                                  item-value="id"
                                                  v-bind="expiryDate"
                                                  v-on="on"
                                                ></v-text-field>
                                              </template>
                                              <v-date-picker
                                                v-model="dateExpiryDate"
                                                @input="expireDate = false"
                                              ></v-date-picker> </v-menu
                                          ></v-col>
                                        </v-row>
                                      </div>
                                    </fieldset>
                                    <fieldset>
                                      <legend>Personal Info</legend>
                                      <div>
                                        <v-row>
                                          <v-col>
                                            <v-combobox
                                              :value="
                                                custVariables.customerType
                                              "
                                              :items="customerTypes"
                                              label="Customer Type"
                                              item-text="label"
                                              item-value="id"
                                              outlined
                                              dense
                                            ></v-combobox>
                                          </v-col>
                                          <v-col>
                                            <v-combobox
                                              v-model="
                                                custVariables.customerCategory
                                              "
                                              :items="customerCategories"
                                              label="Customer Category"
                                              outlined
                                              dense
                                            ></v-combobox
                                          ></v-col>
                                          <v-col></v-col>
                                        </v-row>
                                      </div>
                                      <div>
                                        <v-row>
                                          <v-col>
                                            <v-combobox
                                              v-model="custVariables.title"
                                              :items="titles"
                                              item-text="label"
                                              item-value="id"
                                              label="Title"
                                              outlined
                                              dense
                                            ></v-combobox>
                                          </v-col>
                                          <v-col></v-col><v-col></v-col>
                                        </v-row>
                                      </div>
                                      <div>
                                        <v-row>
                                          <v-col
                                            ><v-text-field
                                              v-model="custVariables.firstName"
                                              outlined
                                              dense
                                              label="First Name"
                                            ></v-text-field
                                          ></v-col>
                                          <v-col
                                            ><v-text-field
                                              v-model="custVariables.middleName"
                                              outlined
                                              dense
                                              label="Middle Name"
                                            ></v-text-field
                                          ></v-col>
                                          <v-col
                                            ><v-text-field
                                              v-model="custVariables.lastName"
                                              outlined
                                              dense
                                              label="Last Name"
                                            ></v-text-field
                                          ></v-col>
                                        </v-row>
                                        <v-row>
                                          <v-col>
                                            <v-text-field
                                              v-model="
                                                custVariables.prefferedName
                                              "
                                              outlined
                                              dense
                                              label="Preffered Name"
                                            ></v-text-field>
                                          </v-col>
                                          <v-col>
                                            <v-menu
                                              v-model="dateOfBirth"
                                              :close-on-content-click="false"
                                              :nudge-right="40"
                                              transition="scale-transition"
                                              offset-y
                                              min-width="auto"
                                            >
                                              <template
                                                v-slot:activator="{
                                                  on,
                                                  dateOfBirth,
                                                }"
                                              >
                                                <v-text-field
                                                  v-model="dateDOBDate"
                                                  label="Date Of Birth"
                                                  prepend-icon="mdi-calendar"
                                                  readonly
                                                  outlined
                                                  dense
                                                  v-bind="dateOfBirth"
                                                  v-on="on"
                                                ></v-text-field>
                                              </template>
                                              <v-date-picker
                                                v-model="dateDOBDate"
                                                @input="dateOfBirth = false"
                                              ></v-date-picker>
                                            </v-menu>
                                          </v-col>
                                          <v-col>
                                            <v-text-field
                                              v-model="custVariables.age"
                                              outlined
                                              dense
                                              label="Age"
                                            ></v-text-field>
                                          </v-col>
                                        </v-row>
                                        <v-row>
                                          <v-col>
                                            <v-combobox
                                              v-model="custVariables.gender"
                                              :items="customerGender"
                                              label="Gender"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox>
                                          </v-col>
                                          <v-col>
                                            <v-combobox
                                              v-model="
                                                custVariables.nationality
                                              "
                                              :items="customerNationalities"
                                              label="Nationality"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox>
                                          </v-col>
                                          <v-col>
                                            <v-combobox
                                              v-model="
                                                custVariables.countryOfResidence
                                              "
                                              :items="
                                                customerResidenceCountries
                                              "
                                              label="Country Of Residense"
                                              outlined
                                              item-text="label"
                                              item-value="id"
                                              dense
                                            ></v-combobox>
                                          </v-col>
                                        </v-row>
                                        <v-row>
                                          <v-col>
                                            <v-combobox
                                              v-model="
                                                custVariables.industrySector
                                              "
                                              :items="customerIndustrySector"
                                              label="Industry Sector"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox>
                                          </v-col>
                                          <v-col>
                                            <v-combobox
                                              v-model="
                                                custVariables.customerIndustryGroup
                                              "
                                              :items="customerIndustryGroup"
                                              label="Industry Group"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox>
                                          </v-col>
                                          <v-col>
                                            <v-combobox
                                              v-model="
                                                custVariables.industryCode
                                              "
                                              :items="customerIndustryCode"
                                              label="Industry Code"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox>
                                          </v-col>
                                        </v-row>
                                        <v-row>
                                          <v-col>
                                            <v-combobox
                                              v-model="
                                                custVariables.industrySub
                                              "
                                              :items="customerIndustrySub"
                                              label="Sub Industry"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox>
                                          </v-col>
                                          <v-col>
                                            <v-combobox
                                              v-model="custVariables.status"
                                              :items="customerStatus"
                                              label="Status"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox>
                                          </v-col>
                                          <v-col></v-col>
                                        </v-row>
                                      </div>
                                    </fieldset>
                                  </v-col>
                                  <v-col>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row> </v-row>
                                  </v-col>
                                </v-row>
                              </div>
                            </v-card>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                    <v-tab-item value="addressInfo">
                      <v-app>
                        <v-main>
                          <v-container class="yellow lighten-5">
                            <v-card class="mx-auto">
                              <div class="pa-1 rounded-0 orange lighten-5">
                                <v-row dense>
                                  <v-col>
                                    <fieldset>
                                      <legend>Address Info</legend>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.addressLine1"
                                            outlined
                                            dense
                                            label="Address Line 1"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.addressLine2"
                                            outlined
                                            dense
                                            label="Address Line 2"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.addressLine3"
                                            outlined
                                            dense
                                            label="Address Line 3"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.addressLine4"
                                            outlined
                                            dense
                                            label="Address Line 4"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.zipCode"
                                            outlined
                                            dense
                                            label="Postal/Zip Code"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.addrCity"
                                            outlined
                                            dense
                                            label="City"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col
                                          ><v-btn
                                            :disabled="show"
                                            color="success"
                                            class="mr-4"
                                            elevation="14"
                                            outlined
                                            @click="dialog = true"
                                          >
                                            Search
                                          </v-btn>
                                        </v-col>
                                      </v-row>

                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.addrState"
                                            outlined
                                            dense
                                            label="County/State"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.addrCountry"
                                            outlined
                                            dense
                                            label="Country"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>

                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="custVariables.propertyType"
                                            :items="propertyTypes"
                                            label="Property Type"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="custVariables.addressType"
                                            :items="addressTypes"
                                            label="Address Type"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <div>
                                        <v-row>
                                          <v-col>
                                            <v-text-field
                                              dense
                                              label="primary Address?"
                                              disabled
                                            ></v-text-field>
                                          </v-col>
                                          <v-col>
                                            <v-radio-group
                                              v-model="
                                                custVariables.priAddressFg
                                              "
                                              row
                                            >
                                              <v-radio
                                                label="Yes"
                                                value="Yes"
                                              ></v-radio>
                                              <v-radio
                                                label="No"
                                                value="No"
                                              ></v-radio>
                                            </v-radio-group> </v-col
                                          ><v-col></v-col>
                                        </v-row>
                                      </div>
                                      <v-row dense>
                                        <v-col
                                          ><v-menu
                                            v-model="custVariables.fromDate"
                                            :close-on-content-click="false"
                                            :nudge-right="40"
                                            transition="scale-transition"
                                            offset-y
                                            min-width="auto"
                                          >
                                            <template
                                              v-slot:activator="{ on, attrs }"
                                            >
                                              <v-text-field
                                                v-model="addrFromDate"
                                                label="From Date"
                                                prepend-icon="mdi-calendar"
                                                readonly
                                                outlined
                                                dense
                                                v-bind="attrs"
                                                v-on="on"
                                              ></v-text-field>
                                            </template>
                                            <v-date-picker
                                              v-model="addrFromDate"
                                              @input="
                                                custVariables.fromDate = false
                                              "
                                            ></v-date-picker> </v-menu
                                        ></v-col>
                                        <v-col></v-col>
                                      </v-row>

                                      <v-row dense>
                                        <v-col
                                          ><v-menu
                                            v-model="toDate"
                                            :close-on-content-click="false"
                                            :nudge-right="40"
                                            transition="scale-transition"
                                            offset-y
                                            min-width="auto"
                                          >
                                            <template
                                              v-slot:activator="{ on, attrs }"
                                            >
                                              <v-text-field
                                                v-model="addrToDate"
                                                label="To Date"
                                                prepend-icon="mdi-calendar"
                                                readonly
                                                outlined
                                                dense
                                                v-bind="attrs"
                                                v-on="on"
                                              ></v-text-field>
                                            </template>
                                            <v-date-picker
                                              v-model="addrToDate"
                                              @input="toDate = false"
                                            ></v-date-picker> </v-menu
                                        ></v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.addressStatus
                                            "
                                            :items="statuses"
                                            label="Status"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                    </fieldset>
                                  </v-col>
                                  <v-col>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row> </v-row>
                                  </v-col>
                                </v-row>
                              </div>
                            </v-card>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                    <v-tab-item value="bankInfo">
                      <v-app>
                        <v-main>
                          <v-container class="yellow lighten-5">
                            <v-card class="mx-auto">
                              <div class="pa-1 rounded-0 orange lighten-5">
                                <v-row dense>
                                  <v-col>
                                    <fieldset>
                                      <legend>Basic Infomation</legend>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.industrySector
                                            "
                                            :items="customerIndustrySector"
                                            label="Industry Sector"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customerIndustryGroup
                                            "
                                            :items="customerIndustryGroup"
                                            label="Industry Group"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col>
                                          <v-combobox
                                            v-model="custVariables.industryCode"
                                            :items="customerIndustryCode"
                                            label="Industry Code"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col>
                                          <v-combobox
                                            v-model="custVariables.industrySub"
                                            :items="customerIndustrySub"
                                            label="Sub Industry"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <div>
                                        <v-row dense>
                                          <v-col>
                                            <v-combobox
                                              :value="custVariables.taxStatus"
                                              :items="customerTaxStatus"
                                              label="Tax Status"
                                              item-text="label"
                                              item-value="id"
                                              outlined
                                              dense
                                            ></v-combobox>
                                          </v-col>
                                          <v-col>
                                            <v-combobox
                                              v-model="custVariables.taxGroup"
                                              :items="customerTaxGroup"
                                              label="Customer Tax Group"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox
                                          ></v-col>
                                          <v-col></v-col>
                                        </v-row>
                                      </div>
                                      <div>
                                        <v-row dense>
                                          <v-col>
                                            <v-radio-group
                                              v-model="residentFg"
                                              row
                                            >
                                              <v-radio
                                                label="Resident"
                                                value="Yes"
                                              ></v-radio>
                                              <v-radio
                                                label="Non-Resident"
                                                value="No"
                                              ></v-radio>
                                            </v-radio-group> </v-col
                                          ><v-col></v-col>
                                        </v-row>
                                      </div>
                                      <div>
                                        <v-row dense>
                                          <v-col>
                                            <v-combobox
                                              v-model="custVariables.currency"
                                              :items="operationalCurrency"
                                              label="Operational Currency"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox
                                          ></v-col>
                                          <v-col>
                                            <v-text-field
                                              v-model="custVariables.tin"
                                              outlined
                                              dense
                                              label="TIN"
                                            ></v-text-field>
                                          </v-col>
                                          <v-col></v-col>
                                        </v-row>
                                      </div>

                                      <div>
                                        <v-row dense>
                                          <v-col>
                                            <v-combobox
                                              v-model="custVariables.country"
                                              :items="addressCountry"
                                              label="Country"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox
                                          ></v-col>
                                          <v-col>
                                            <v-combobox
                                              v-model="custVariables.riskCode"
                                              :items="riskCodes"
                                              label="Risk Code"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox
                                          ></v-col>
                                          <v-col></v-col>
                                        </v-row>
                                      </div>

                                      <div>
                                        <v-row dense>
                                          <v-col
                                            ><v-text-field
                                              v-model="
                                                custVariables.businessUnit
                                              "
                                              outlined
                                              dense
                                              label="Main Business Unit"
                                            ></v-text-field
                                          ></v-col>
                                          <v-col
                                            ><v-btn
                                              :disabled="show"
                                              color="success"
                                              class="mr-4"
                                              elevation="14"
                                              outlined
                                              @click="dialog = true"
                                            >
                                              Search
                                            </v-btn></v-col
                                          ><v-col></v-col>
                                        </v-row>
                                      </div>
                                      <div>
                                        <v-row dense>
                                          <v-col>
                                            <v-combobox
                                              v-model="
                                                custVariables.creditRating
                                              "
                                              :items="creditRatings"
                                              label="Credit Rating"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox
                                          ></v-col>
                                          <v-col>
                                            <v-combobox
                                              v-model="custVariables.locale"
                                              :items="locales"
                                              label="Locale"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox
                                          ></v-col>
                                          <v-col></v-col>
                                        </v-row>
                                      </div>
                                      <div>
                                        <v-row dense>
                                          <v-col>
                                            <v-combobox
                                              v-model="
                                                custVariables.collaborationLevel
                                              "
                                              :items="collaborationLevels"
                                              label="Collaboration Level"
                                              outlined
                                              dense
                                              item-text="label"
                                              item-value="id"
                                            ></v-combobox
                                          ></v-col>
                                          <v-col></v-col><v-col></v-col>
                                        </v-row>
                                      </div>
                                    </fieldset>
                                  </v-col>
                                  <v-col>
                                    <fieldset>
                                      <legend>Other Infomation</legend>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customerSegment
                                            "
                                            :items="customerSegments"
                                            label="Customer Segment"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox
                                        ></v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.primaryOfficer
                                            "
                                            outlined
                                            dense
                                            label="Primary Officer"
                                          ></v-text-field
                                        ></v-col>
                                        <v-col
                                          ><v-btn
                                            :disabled="show"
                                            color="success"
                                            class="mr-4"
                                            elevation="14"
                                            outlined
                                            @click="dialog = true"
                                          >
                                            Search Officer
                                          </v-btn></v-col
                                        ><v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.supplimentaryOfficer
                                            "
                                            outlined
                                            dense
                                            label="Supplimentary Officer"
                                          ></v-text-field
                                        ></v-col>
                                        <v-col
                                          ><v-btn
                                            :disabled="show"
                                            color="success"
                                            class="mr-4"
                                            elevation="14"
                                            outlined
                                            @click="dialog = true"
                                          >
                                            Search Officer
                                          </v-btn></v-col
                                        ><v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.openingReason
                                            "
                                            :items="openingReasons"
                                            label="Opening Reason"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox
                                        ></v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="custVariables.sourceOfFund"
                                            :items="sourcesOfFunds"
                                            label="Source Of Funds"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox
                                        ></v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.marketCampaign
                                            "
                                            :items="marketCampaigns"
                                            label="Marketing Campaign"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox
                                        ></v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.supplimentaryOfficer
                                            "
                                            outlined
                                            dense
                                            label="Reffered By"
                                          ></v-text-field
                                        ></v-col>
                                        <v-col
                                          ><v-btn
                                            :disabled="show"
                                            color="success"
                                            class="mr-4"
                                            elevation="14"
                                            outlined
                                            @click="dialog = true"
                                          >
                                            Search
                                          </v-btn></v-col
                                        ><v-col></v-col>
                                      </v-row>
                                      <v-row>
                                        <v-col></v-col><v-col></v-col
                                      ></v-row>
                                      <v-row>
                                        <v-col></v-col><v-col></v-col
                                      ></v-row>
                                    </fieldset>
                                  </v-col>
                                </v-row>
                              </div>
                            </v-card>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                    <v-tab-item value="contactInfo">
                      <v-app>
                        <v-main>
                          <v-container class="yellow lighten-5">
                            <v-card class="mx-auto">
                              <div class="pa-1 rounded-0 orange lighten-5">
                                <v-row dense>
                                  <v-col>
                                    <fieldset>
                                      <legend>Contact Infomation</legend>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="custVariables.contactMode"
                                            :items="contactModes"
                                            label="Contact Mode"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.contactCountry
                                            "
                                            :items="country"
                                            label="Country"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.contactDetail
                                            "
                                            outlined
                                            dense
                                            label="Contact Detail"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-checkbox
                                            v-model="
                                              custVariables.contactCheckbox
                                            "
                                          >
                                            <template v-slot:label>
                                              <div>Preferred Contact Mode</div>
                                            </template>
                                          </v-checkbox>
                                        </v-col>
                                      </v-row>
                                    </fieldset>
                                  </v-col>
                                  <v-col>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row> </v-row>
                                  </v-col>
                                </v-row>
                              </div>
                            </v-card>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                    <v-tab-item value="idInfo">
                      <v-app>
                        <v-main>
                          <v-container class="yellow lighten-5">
                            <v-card class="mx-auto">
                              <div class="pa-1 rounded-0 orange lighten-5">
                                <v-row dense>
                                  <v-col>
                                    <fieldset>
                                      <legend>Identification Infomation</legend>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="custVariables.idType"
                                            :items="contactModes"
                                            label="Id Type"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.idNumber"
                                            outlined
                                            dense
                                            label="Id Number"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="custVariables.idCountry"
                                            :items="country"
                                            label="Country of Issue"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>

                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.idCityOfIssue
                                            "
                                            :items="cities"
                                            label="City of Issue"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-checkbox
                                            v-model="
                                              custVariables.idViewedCheckbox
                                            "
                                          >
                                            <template v-slot:label>
                                              <div>Id Viewed</div>
                                            </template>
                                          </v-checkbox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-menu
                                            v-model="
                                              custVariables.idDateOfIssue
                                            "
                                            :close-on-content-click="false"
                                            :nudge-right="40"
                                            transition="scale-transition"
                                            offset-y
                                            min-width="auto"
                                          >
                                            <template
                                              v-slot:activator="{ on, attrs }"
                                            >
                                              <v-text-field
                                                v-model="idIssueDate"
                                                label="issue Date"
                                                prepend-icon="mdi-calendar"
                                                readonly
                                                outlined
                                                dense
                                                v-bind="attrs"
                                                v-on="on"
                                              ></v-text-field>
                                            </template>
                                            <v-date-picker
                                              v-model="idIssueDate"
                                              @input="
                                                custVariables.idDateOfIssue = false
                                              "
                                            ></v-date-picker> </v-menu
                                        ></v-col>
                                        <v-col></v-col>
                                      </v-row>

                                      <v-row dense>
                                        <v-col
                                          ><v-menu
                                            v-model="
                                              custVariables.idDateOfExpiry
                                            "
                                            :close-on-content-click="false"
                                            :nudge-right="40"
                                            transition="scale-transition"
                                            offset-y
                                            min-width="auto"
                                          >
                                            <template
                                              v-slot:activator="{ on, attrs }"
                                            >
                                              <v-text-field
                                                v-model="idExpireDate"
                                                label="Expiry Date"
                                                prepend-icon="mdi-calendar"
                                                readonly
                                                outlined
                                                dense
                                                v-bind="attrs"
                                                v-on="on"
                                              ></v-text-field>
                                            </template>
                                            <v-date-picker
                                              v-model="idExpireDate"
                                              @input="
                                                custVariables.idDateOfExpiry = false
                                              "
                                            ></v-date-picker> </v-menu
                                        ></v-col>
                                        <v-col></v-col>
                                      </v-row>

                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="custVariables.idStatus"
                                            :items="statuses"
                                            label="Status"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                    </fieldset>
                                  </v-col>
                                  <v-col>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row> </v-row>
                                  </v-col>
                                </v-row>
                              </div>
                            </v-card>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                    <v-tab-item value="statutoryInfo">
                      <v-app>
                        <v-main>
                          <v-container class="yellow lighten-5">
                            <v-card class="mx-auto">
                              <div class="pa-1 rounded-0 orange lighten-5">
                                <v-row dense>
                                  <v-col>
                                    <fieldset>
                                      <legend>Child Information</legend>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customNoOfBoys
                                            "
                                            outlined
                                            dense
                                            label="No Of Boys"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customNoOfGirls
                                            "
                                            outlined
                                            dense
                                            label="No Of Girls"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customNoOfChildrenInSch
                                            "
                                            outlined
                                            dense
                                            label="No Of Children In School"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customNoOfChildrenInSec
                                            "
                                            outlined
                                            dense
                                            label="No Of Children In Secondary"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customNoOfChildrenInPri
                                            "
                                            outlined
                                            dense
                                            label="No Of Children In Primary"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customNoOfChildrenInNur
                                            "
                                            outlined
                                            dense
                                            label="No Of Children In Nursery"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customNoOfChildrenInUni
                                            "
                                            outlined
                                            dense
                                            label="No Of Children In University"
                                          ></v-text-field>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                    </fieldset>
                                  </v-col>
                                  <v-col>
                                    <fieldset>
                                      <legend>Child Information</legend>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customNoOfFloorMaterial
                                            "
                                            :items="sttFlooringMaterial"
                                            label="Flooring material"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customRoofingMaterial
                                            "
                                            :items="sttRoofingMaterial"
                                            label="Roofing Material"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customDrinkingWater
                                            "
                                            :items="sttDrinkingWater"
                                            label="Drinking Water"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customPowerSource
                                            "
                                            :items="sttPowerSource"
                                            label="Light Power Source"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customSanitaryFacility
                                            "
                                            :items="sttSanitaryFacility"
                                            label="Sanitary Facility"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customCookingFuel
                                            "
                                            :items="sttCookingFuel"
                                            label="cooking Fuel Type"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                        <v-col></v-col>
                                      </v-row>
                                      <v-row>
                                        <v-col></v-col> <v-col></v-col>
                                      </v-row>
                                      <v-row>
                                        <v-col></v-col> <v-col></v-col>
                                      </v-row>
                                      <v-row>
                                        <v-col></v-col> <v-col></v-col>
                                      </v-row>
                                    </fieldset>
                                  </v-col>
                                </v-row>
                              </div>
                            </v-card>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                    <v-tab-item value="customInfo">
                      <v-app>
                        <v-main>
                          <v-container class="yellow lighten-5">
                            <v-card class="mx-auto">
                              <div class="pa-1 rounded-0 orange lighten-5">
                                <v-row dense>
                                  <v-col>
                                    <fieldset>
                                      <legend>Project</legend>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customProjectName
                                            "
                                            :items="ctProjectNames"
                                            label="Project Name"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customSponsoredFamilies
                                            "
                                            :items="ctSponsoredFamilies"
                                            label="Is Sponsored Family"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customProjectArea
                                            "
                                            :items="ctProjectAreas"
                                            label="Project Area"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.ctParticipatedSupportedProgram
                                            "
                                            :items="
                                              ctParticipatedSupportedProgram
                                            "
                                            label="Participated in WV Supported program"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customSupportProgram
                                            "
                                            outlined
                                            dense
                                            label="If Yes, which Program"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                    </fieldset>
                                    <fieldset>
                                      <legend>Social Performance Data</legend>

                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customJobsCreated
                                            "
                                            outlined
                                            dense
                                            label="Jobs Created"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customJobsSustained
                                            "
                                            outlined
                                            dense
                                            label="Jobs Sustained"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                    </fieldset>
                                  </v-col>
                                  <v-col>
                                    <fieldset>
                                      <legend>Address Information</legend>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customDistrict
                                            "
                                            outlined
                                            dense
                                            label="AKARERE - DISTRICT"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.customSector"
                                            outlined
                                            dense
                                            label="UMURENGE - SECTOR"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="custVariables.customCell"
                                            outlined
                                            dense
                                            label="AKAGALI - CELL"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customVillage
                                            "
                                            outlined
                                            dense
                                            label="UMUDUGUDU - VILLAGE"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customStreetName
                                            "
                                            outlined
                                            dense
                                            label="IBIHARANGA - STREET NAME"
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col
                                          ><v-text-field
                                            v-model="
                                              custVariables.customProvince
                                            "
                                            outlined
                                            dense
                                            label="INTARA-PROVINCE "
                                          ></v-text-field>
                                        </v-col>
                                      </v-row>

                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customLocation
                                            "
                                            :items="ctLocations"
                                            label="CUSTOMER LOCATION "
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                    </fieldset>
                                  </v-col>
                                  <v-col>
                                    <fieldset>
                                      <legend>Place Of Birth</legend>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customPlcbCountry
                                            "
                                            :items="ctPlcbCountry"
                                            label="Country "
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customPlcbProvince
                                            "
                                            :items="ctPlcbProvince"
                                            label="pProvince"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customPlcbDistrict
                                            "
                                            :items="ctPlcbDistrict"
                                            label="District "
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customPlcbSector
                                            "
                                            :items="ctPlcbSector"
                                            label="Sector"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customPlcbCell
                                            "
                                            :items="ctPlcbCell"
                                            label="Cell "
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customPlcbVillage
                                            "
                                            :items="ctPlcbVillage"
                                            label="Village"
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                      <v-row>
                                        <v-col></v-col> <v-col></v-col>
                                      </v-row>
                                      <v-row> </v-row>
                                    </fieldset>
                                  </v-col>

                                  <v-col>
                                    <fieldset>
                                      <legend>Mobile Banking</legend>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customPreferredLanguage
                                            "
                                            :items="ctPreferredLanguage"
                                            label="Preferred Language "
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                    </fieldset>
                                    <fieldset>
                                      <legend>Group Promoters</legend>
                                      <v-row dense>
                                        <v-col>
                                          <v-combobox
                                            v-model="
                                              custVariables.customPromoter
                                            "
                                            :items="ctPromoter"
                                            label="Name Of Promoter "
                                            outlined
                                            dense
                                            item-text="label"
                                            item-value="id"
                                          ></v-combobox>
                                        </v-col>
                                      </v-row>
                                    </fieldset>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row> </v-row>
                                  </v-col>
                                </v-row>
                              </div>
                            </v-card>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                    <v-tab-item value="imageInfo">
                      <v-app>
                        <v-main>
                          <v-container class="yellow lighten-5">
                            <v-card class="mx-auto">
                              <div class="pa-1 rounded-0 orange lighten-5">
                                <v-row dense>
                                  <v-col>
                                    <v-row dense>
                                      <v-card
                                        class="mx-auto"
                                        max-width="344"
                                        min-width="344"
                                        :style="'border: 1px solid #FFA500; border-shadow: 10px 10px 10px #FFA500;'"
                                      >
                                        <v-img
                                          v-bind:src="custVariables.image"
                                          height="350px"
                                          cover
                                        ></v-img>
                                      </v-card>
                                    </v-row>
                                  </v-col>
                                  <v-col>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row>
                                      <v-col></v-col> <v-col></v-col>
                                    </v-row>
                                    <v-row> </v-row>
                                  </v-col>
                                </v-row>
                              </div>
                            </v-card>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                  </v-tabs-items>
                </v-container>
              </v-sheet>
              <v-btn
                :disabled="show"
                color="success"
                class="mr-4"
                elevation="14"
                outlined
                @click="dialog = true"
              >
                Submit
              </v-btn>

              <v-btn class="mr-4" elevation="14" outlined @click="goBack">
                close
              </v-btn>
            </v-card>
          </v-col>
          <v-col cols="6" md="4">
            <v-card
              class="overflow-hidden"
              :style="'border: 2px solid #FFA500;; '"
            >
              <v-app-bar color="#F7D884" dense>
                <v-toolbar-title class="text-h6 blue--text pl-0"
                  >NIDA Customer Information</v-toolbar-title
                >
                <template v-slot:extension>
                  <v-tabs v-model="tabNida" background-color="orange lighten-3">
                    <v-tab href="#nidaCustInfo">Nida Customer Info</v-tab>
                    <v-tab href="#nidaAddressInfo">Address Info</v-tab>
                    <v-tab href="#nidaImageInfo">Images</v-tab>
                  </v-tabs>
                </template>
              </v-app-bar>
              <v-sheet
                id="scrolling-techniques-3"
                class="overflow-y-auto"
                max-height="735"
              >
                <v-container style="height: 680px">
                  <v-tabs-items :value="tabNida">
                    <v-tab-item value="nidaCustInfo">
                      <v-app>
                        <v-main>
                          <v-container>
                            <div>
                              <v-card class="d-inline-block mx-auto">
                                <v-container class="yellow lighten-5">
                                  <v-row justify="space-between">
                                    <v-col cols="auto">
                                      <div>
                                        <v-text-field
                                          v-model="nidaVariables.documentNumber"
                                          outlined
                                          dense
                                          label="Document Number"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.documentType"
                                          outlined
                                          dense
                                          label="Document type"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.title"
                                          outlined
                                          dense
                                          label="Title"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.firstName"
                                          outlined
                                          dense
                                          label="First Name"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.lastName"
                                          outlined
                                          dense
                                          label="Last Name"
                                        ></v-text-field>
                                      </div>
                                    </v-col>
                                    <v-col cols="auto">
                                      <div>
                                        <v-text-field
                                          v-model="nidaVariables.dateOfBirth"
                                          outlined
                                          dense
                                          label="Date of Birth"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.gender"
                                          outlined
                                          dense
                                          label="Gender"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.nationality"
                                          outlined
                                          dense
                                          label="Nationality"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.maritalStatus"
                                          outlined
                                          dense
                                          label="Marital Status"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.age"
                                          outlined
                                          dense
                                          label="Age"
                                        ></v-text-field>
                                      </div>
                                    </v-col>
                                  </v-row>
                                </v-container>
                              </v-card>
                            </div>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                    <v-tab-item value="nidaAddressInfo">
                      <v-app>
                        <v-main>
                          <v-container>
                            <div>
                              <v-card class="d-inline-block mx-auto">
                                <v-container class="yellow lighten-5">
                                  <v-row justify="space-between"
                                    ><v-col cols="auto">
                                      <div>
                                        <v-text-field
                                          v-model="nidaVariables.village"
                                          outlined
                                          dense
                                          label="Village"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.cell"
                                          outlined
                                          dense
                                          label="Cell"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.sector"
                                          outlined
                                          dense
                                          label="Sector"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.district"
                                          outlined
                                          dense
                                          label="District"
                                        ></v-text-field>
                                        <v-text-field
                                          v-model="nidaVariables.province"
                                          outlined
                                          dense
                                          label="Province"
                                        ></v-text-field>
                                      </div>
                                    </v-col>
                                  </v-row>
                                </v-container>
                              </v-card>
                            </div>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                    <v-tab-item value="nidaImageInfo">
                      <v-app>
                        <v-main>
                          <v-container>
                            <div
                              class="
                                d-flex
                                flex-column
                                justify-space-between
                                align-center
                              "
                            >
                              <v-row dense>
                                <v-card
                                  class="mx-auto"
                                  max-width="344"
                                  min-width="344"
                                  :style="'border: 1px solid #FFA500; border-shadow: 10px 10px 10px #FFA500;'"
                                >
                                  <v-img
                                    v-bind:src="nidaVariables.image"
                                    height="350px"
                                    cover
                                  ></v-img>
                                </v-card>
                              </v-row>
                            </div>
                          </v-container>
                        </v-main>
                      </v-app>
                    </v-tab-item>
                  </v-tabs-items>
                </v-container>
              </v-sheet>
              <v-card-actions>
                <v-btn
                  :disabled="show"
                  color="warning"
                  class="mr-4"
                  elevation="14"
                  outlined
                  @click="synchronizeData"
                >
                  Synchronize
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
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
    </v-form>
  </div>
</template>

<script>
import Vue from "vue";
import axios from "axios";
import VueAxios from "vue-axios";
Vue.use(VueAxios, axios);
export default {
  data: () => ({
    xapiUrl: "http://localhost:8083/mytest/webresources/client/",
    date: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    dateIssueDate: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    dateExpiryDate: new Date(
      Date.now() - new Date().getTimezoneOffset() * 60000
    )
      .toISOString()
      .substr(0, 10),
    dateDOBDate: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    addrFromDate: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    addrToDate: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    idIssueDate: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    idExpireDate: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    select: [],
    dialog: false,
    tab: null,
    tabNida: null,
    residentFg: null,
    show: false,
    issueDate: false,
    expireDate: false,
    dateOfBirth: false,
    fromDate: false,
    toDate: false,
    nidaVariables: {
      documentNumber: null,
      documentType: null,
      title: null,
      firstName: null,
      lastName: null,
      dateOfBirth: null,
      gender: null,
      nationality: null,
      maritalStatus: null,
      age: null,
      village: null,
      cell: null,
      sector: null,
      district: null,
      province: null,
      image: null,
    },
    custVariables: {
      idNumber: null,
      idType: null,
      issueDate: null,
      expiryDate: null,
      customerType: null,
      customerCategory: null,
      title: null,
      firstName: null,
      middleName: null,
      lastName: null,
      prefferedName: null,
      dateOfBirth: null,
      gender: null,
      nationality: null,
      countryOfResidence: null,
      industrySector: null,
      industryGroup: null,
      industryCode: null,
      industrySub: null,
      status: null,
      taxStatus: null,
      taxGroup: null,
      tin: null,
      currency: null,
      country: null,
      riskCode: null,
      creditRating: null,
      businessUnit: null,
      locale: null,
      customerSegment: null,
      primaryOfficer: null,
      supplimentaryOfficer: null,
      openingReason: null,
      sourceOfFund: null,
      marketCampaign: null,
      referrefBy: null,
      collaborationLevel: null,
      addressLine1: null,
      addressLine2: null,
      addressLine3: null,
      addressLine4: null,
      zipCode: null,
      addrCity: null,
      addrState: null,
      addrCountry: null,
      propertyType: null,
      addressType: null,
      addressStatus: null,
      residentFg: null,
      priAddressFg: null,
      contactMode: null,
      contactDetail: null,
      idCountry: null,
      idCityOfIssue: null,
      idDateOfIssue: null,
      idDateOfExpiry: null,
      idViewedCheckbox: true,
      contactCheckbox: true,
      customNoOfBoys: null,
      customNoOfGirls: null,
      customNoOfChildrenInSch: null,
      customNoOfChildrenInSec: null,
      customNoOfChildrenInPri: null,
      customNoOfChildrenInNur: null,
      customNoOfChildrenInUni: null,
      customNoOfFloorMaterial: null,
      customRoofingMaterial: null,
      customDrinkingWater: null,
      customPowerSource: null,
      customSanitaryFacility: null,
      customCookingFuel: null,
      customProjectName: null,
      customSponsoredFamilies: null,
      customProjectArea: null,
      customParticipatedSupportedProgram: null,
      customSupportProgram: null,
      customJobsCreated: null,
      customJobsSustained: null,
      customDistrict: null,
      customSector: null,
      customCell: null,
      customVillage: null,
      customStreetName: null,
      customProvince: null,
      customLocation: null,
      customPreferredLanguage: null,
      customPlcbCountry: null,
      customPlcbProvince: null,
      customPlcbDistrict: null,
      customPlcbSector: null,
      customPlcbCell: null,
      customPlcbVillage: null,
      customPromoter: null,
      image: null,
    },
    custSearchParam: {
      custNo: null,
    },

    //drop downs
    titles: null,
    customerTypes: null,
    customerCategories: null,
    customerNationalities: null,
    customerGender: null,
    customerResidenceCountries: null,
    customerIndustrySector: null,
    customerIndustryGroup: null,
    customerIndustryCode: null,
    customerIndustrySub: null,
    customerStatus: null,
    customerTaxStatus: null,
    customerTaxGroup: null,
    openingReasons: null,
    sourcesOfFunds: null,
    marketCampaigns: null,
    operationalCurrency: null,
    addressCountry: null,
    riskCodes: null,
    creditRatings: null,
    locales: null,
    collaborationLevels: null,
    customerSegments: null,
    propertyTypes: null,
    addressTypes: null,
    statuses: null,
    contactModes: null,
    country: null,
    cities: null,
    sttFlooringMaterial: null,
    sttRoofingMaterial: null,
    sttDrinkingWater: null,
    sttPowerSource: null,
    sttSanitaryFacility: null,
    sttCookingFuel: null,
    ctProjectNames: null,
    ctSponsoredFamilies: null,
    ctProjectAreas: null,
    ctParticipatedSupportedProgram: null,
    ctLocations: null,
    ctPreferredLanguage: null,
    ctPlcbCountry: null,
    ctPlcbProvince: null,
    ctPlcbDistrict: null,
    ctPlcbSector: null,
    ctPlcbCell: null,
    ctPlcbVillage: null,
    ctPromoter: null,

    //drop downs - end
    //customer data
    Customer: null,
  }),
  created() {
    if (this.$route.params.no) {
      this.custSearchParam.custNo = this.$route.params.no;
      this.fetchData();
    }
  },
  methods: {
    async saveCustomer() {
      await this.axios
        .post(this.xapiUrl + "saveCustomer", this.custSearchParam)
        .then((result) => {
          if (result.status == "200" && result.data.respCode == "Approved") {
            alert("customer was submitted successfully");
          } else {
            alert(
              "An error occured [" +
                result.data.respCode +
                "] , Please contact administrator"
            );
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },
    async modifyCustomer() {
      await this.axios
        .post(this.xapiUrl + "modifyCustomer", this.custSearchParam)
        .then((result) => {
          if (result.status == "200" && result.data.respCode == "Approved") {
            alert("customer was submitted successfully");
          } else {
            alert(
              "An error occured [" +
                result.data.respCode +
                "] , Please contact administrator"
            );
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },
    async modifyPersonalInfo() {
      await this.axios
        .post(this.xapiUrl + "savePersonalInfo", this.custSearchParam)
        .then((result) => {
          if (result.status == "200" && result.data.respCode == "Approved") {
            alert("customer was submitted successfully");
          } else {
            alert(
              "An error occured [" +
                result.data.respCode +
                "] , Please contact administrator"
            );
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },
    async modifyContact() {
      await this.axios
        .post(this.xapiUrl + "modifyContact", this.custSearchParam)
        .then((result) => {
          if (result.status == "200" && result.data.respCode == "Approved") {
            alert("customer was submitted successfully");
          } else {
            alert(
              "An error occured [" +
                result.data.respCode +
                "~" +
                result.data.respMessage +
                "] , Please contact administrator"
            );
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },
    async modifyAddress() {
      await this.axios
        .post(this.xapiUrl + "modifyAddress", this.custSearchParam)
        .then((result) => {
          if (result.status == "200" && result.data.respCode == "Approved") {
            alert("customer was submitted successfully");
          } else {
            alert(
              "An error occured [" +
                result.data.respCode +
                "] , Please contact administrator"
            );
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },
    async modifyIdentification() {
      await this.axios
        .post(this.xapiUrl + "modifyIdentification", this.custSearchParam)
        .then((result) => {
          if (result.status == "200" && result.data.respCode == "Approved") {
            alert("customer was submitted successfully");
          } else {
            alert(
              "An error occured [" +
                result.data.respCode +
                "] , Please contact administrator"
            );
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },
    async modifyBankInfo() {
      await this.axios
        .post(this.xapiUrl + "modifyBankInfo", this.custSearchParam)
        .then((result) => {
          if (result.status == "200" && result.data.respCode == "Approved") {
            alert("customer was submitted successfully");
          } else {
            alert(
              "An error occured [" +
                result.data.respCode +
                "] , Please contact administrator"
            );
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },
    async fetchData() {
      //axios fetch
      await this.axios
        .post(this.xapiUrl + "fetchCustomerData", this.custSearchParam)
        .then((result) => {
          console.warn(result.data.Customer);
          console.warn(result.data.Customer.idType);
          if (result.data.Customer != null) {
            this.custVariables.idNumber = result.data.Customer.idNumber;
            this.custVariables.idType = result.data.Customer.idType;
            this.custVariables.issueDate = new Date(
              new Date(result.data.Customer.issueDate) -
                new Date().getTimezoneOffset() * 60000
            )
              .toISOString()
              .substr(0, 10);
            this.dateIssueDate = this.custVariables.issueDate;
            this.custVariables.expiryDate = result.data.Customer.expiryDate;
            // this.custVariables.expiryDate = new Date(
            //   new Date(result.data.Customer.expiryDate) -
            //     new Date().getTimezoneOffset() * 60000
            // )
            //   .toISOString()
            //   .substr(0, 10);
            // this.expiryDate = this.custVariables.expiryDate;
            this.custVariables.customerType = result.data.Customer.customerType;
            this.custVariables.customerCategory =
              result.data.Customer.customerCategory;
            this.custVariables.title = result.data.Customer.title;
            this.custVariables.firstName = result.data.Customer.firstName;
            this.custVariables.middleName = result.data.Customer.middleName;
            this.custVariables.lastName = result.data.Customer.lastName;
            this.custVariables.prefferedName =
              result.data.Customer.prefferedName;
            this.custVariables.dateOfBirth = new Date(
              new Date(result.data.Customer.dateOfBirth) -
                new Date().getTimezoneOffset() * 60000
            )
              .toISOString()
              .substr(0, 10);
            this.dateDOBDate = this.custVariables.dateOfBirth;

            this.custVariables.gender = result.data.Customer.gender;
            this.custVariables.nationality = result.data.Customer.nationality;
            this.custVariables.countryOfResidence =
              result.data.Customer.countryOfResidence;
            this.custVariables.industrySector =
              result.data.Customer.industrySector;
            this.custVariables.industryGroup =
              result.data.Customer.industryGroup;
            this.custVariables.industryCode = result.data.Customer.industryCode;
            this.custVariables.industrySub = result.data.Customer.industrySub;
            this.custVariables.status = result.data.Customer.status;
            this.custVariables.image = result.data.Customer.image;

            console.log(this.custVariables);
          }

          //load title
          if (result.status == "200" && result.data.respCode == "Approved") {
            //  console.log(result.data);
            if (result.data.Title != null) {
              const titlemap = new Map(Object.entries(result.data.Title));
              const arr = Array.from(titlemap, function (item) {
                //return { titles: item[1].id };
                return { label: item[1].label, id: item[1].id };
              });
              //   console.log(arr);
              this.titles = arr;

              console.log("here");

              console.log(this.titles);
            }
            //load customerType
            if (result.data.CustomerType != null) {
              const customerTypemap = new Map(
                Object.entries(result.data.CustomerType)
              );
              const arr = Array.from(customerTypemap, function (item) {
                //return { titles: item[1].id };
                return { label: item[1].label, id: item[1].id };
              });
              //   console.log(arr);
              this.customerTypes = arr;
              console.log(this.customerTypes);
            }
            //load customer Category
            if (result.data.CustomerCat != null) {
              const customerTypemap = new Map(
                Object.entries(result.data.CustomerType)
              );
              const arr = Array.from(customerTypemap, function (item) {
                //return { titles: item[1].id };
                return { label: item[1].label, id: item[1].id };
              });
              //   console.log(arr);
              this.customerTypes = arr;
              console.log(this.customerTypes);
            }
            //ivalidate search butto if idnumber is null
            if (this.custVariables.idNumber == null) {
              this.show = false;
            }
          } else {
            alert("Invalid User");
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },
    goBack() {
      this.$router.push("/customervalidation");
    },
    postData(e) {
      console.log(` check my data ==> user name = ${this.parameters.idNumber}`);
      this.axios
        .post("http://localhost:8083/mytest/webresources/client/fetchCustomer")
        .then((result) => {
          console.warn(result.data);

          if (result.status == "200" && result.data.respCode == "Approved") {
            console.warn(result.data);
          } else {
            alert("Invalid User");
          }
        })
        .catch((error) => {
          alert(error.message);
        });
      e.preventDefault();
    },
    synchronizeData() {
      this.dialog = true;
      this.custVariables.idNumber = this.nidaVariables.documentNumber;
      this.custVariables.idType = this.nidaVariables.documentType;
      this.custVariables.title = this.nidaVariables.title;
      this.custVariables.firstName = this.nidaVariables.firstName;
      this.custVariables.lastName = this.nidaVariables.lastName;
      this.custVariables.dateOfBirth = this.nidaVariables.dateOfBirth;
      this.custVariables.gender = this.nidaVariables.gender;
      this.custVariables.nationality = this.nidaVariables.nationality;
      //this.custVariables.maritalStatus = this.nidaVariables.nationality;
      this.custVariables.customVillage = this.nidaVariables.village;
      this.custVariables.customCell = this.nidaVariables.cell;
      this.custVariables.customSector = this.nidaVariables.sector;
      this.custVariables.customDistrict = this.nidaVariables.district;
      this.custVariables.customProvince = this.nidaVariables.province;
      this.custVariables.image = this.nidaVariables.image;
    },
  },
  watch: {
    dialog(val) {
      if (!val) return;

      setTimeout(() => (this.dialog = false), 4000);
    },
  },
};
</script>

<style>
fieldset {
  display: block;
  margin-left: 2px;
  margin-right: 2px;
  padding-top: 0.35em;
  padding-bottom: 0.625em;
  padding-left: 0.75em;
  padding-right: 0.75em;
  border-color: rgb(79, 128, 173);
}
legend {
  color: rgb(79, 128, 173);
}
</style>

