<template>
  <div class="team">
    <v-container class="red lighten-5" :fluid="true">
      <v-row>
        <v-col>
          <v-card class="mt-4 mx-auto" max-width="600">
            <v-sheet
              class="v-sheet--offset mx-auto"
              color="cyan"
              elevation="12"
              max-width="calc(100% - 32px)"
            >
              <v-sparkline
                :labels="labels"
                :value="value"
                color="white"
                line-width="2"
                height="100"
                padding="24"
              ></v-sparkline>
            </v-sheet>

            <v-card-text class="pt-0">
              <div class="text-h6 font-weight-light mb-2">
                Mpesa Reprocessed Transactions
              </div>
              <div class="subheading font-weight-light grey--text">
                Reprocessed Transactions
              </div>
              <v-divider class="my-2"></v-divider>
              <v-icon class="mr-2" small> mdi-clock </v-icon>
              <span class="text-caption grey--text font-weight-light"
                >last reprocessing date {{ $globalData.processingDate }}</span
              >
            </v-card-text>
          </v-card>
        </v-col>
        <v-col>
          <v-card class="mx-auto text-center" color="cyan" dark max-width="600">
            <v-card-text>
              <v-sheet color="rgba(0, 0, 0, .12)">
                <v-sparkline
                  :value="weekelyValue"
                  color="rgba(255, 255, 255, .7)"
                  height="100"
                  padding="24"
                  stroke-linecap="round"
                  smooth
                >
                  <template v-slot:label="item">
                    Day {{ item.index + 1 }}: {{ item.value }}
                  </template>
                </v-sparkline>
              </v-sheet>
            </v-card-text>

            <v-card-text>
              <div class="text-h4 font-weight-thin">
                Reprocessed Last past week
              </div>
            </v-card-text>

            <v-divider></v-divider>

            <v-card-actions class="justify-center">
              <v-btn block text> Go to Report </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
// @ is an alias to /src

export default {
  data: () => ({
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    value: [0, 0, 0, 0, 0, 0, 60, 50, 55, 20, 10, 0],
    weekelyValue: [4, 10, 15, 30, 4, 5, 1],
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
  },
};
</script>
<style>
.v-sheet--offset {
  top: -24px;
  position: relative;
}
</style>
