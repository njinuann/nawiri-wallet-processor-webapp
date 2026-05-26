<template>
  <div class="team">
    <v-container class="red lighten-5" :fluid="true">
      <v-row>
        <v-col>
          <v-file-input
            v-model="files"
            color="deep-purple accent-4"
            counter
            label="Choose file"
            multiple
            placeholder="Select your files"
            prepend-icon="mdi-paperclip"
            outlined
            dense
            :show-size="1000"
          >
            <template v-slot:selection="{ index, text }">
              <v-chip
                v-if="index < 2"
                color="deep-purple accent-4"
                dark
                label
                small
              >
                {{ text }}
              </v-chip>

              <span
                v-else-if="index === 2"
                class="text-overline grey--text text--darken-3 mx-2"
              >
                +{{ files.length - 2 }} File(s)
              </span>
            </template>
          </v-file-input>
        </v-col>
        <v-col>
          <v-btn
            :disabled="valid"
            color="success"
            class="mr-4"
            @click="processBatch"
            elevation="14"
            outlined
          >
            <v-icon color="purple darken-2"> mdi-dialpad </v-icon>
            process Batch
          </v-btn></v-col
        >
        <v-col></v-col>
        <v-col></v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  data: () => ({
    files: [],
  }),

  methods: {
    processBatch() {},
  },
};
</script>

<style>
.v-sheet--offset {
  top: -24px;
  position: relative;
}
</style>
