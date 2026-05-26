<template>
  <div>
    <v-footer padless color="blue lighten-1">
      <v-col class="text-left" cols="10">
        {{ new Date().getFullYear() }} — &copy; <i>Neptune Software Group</i>
      </v-col>
    </v-footer>
  </div>
</template>

<script>
export default {
  name: "AppFooter",

  data: () => ({
    //
  }),
};
</script>