<template>
  <li class='single-model d-flex flex-column mb-1 rounded-3 py-2 px-3'>
    <a class="text-white text-decoration-none p-0" href="#">{{ name }}</a>
    <small class='desc-model'>{{ desc }}</small>
  </li>
</template>

<script>
  export default {
    name: 'GptModel',
      props: {
        name: {
          type: String,
          required: true
        },
        desc: {
          type: String,
          required: true
        }
      }
  }
</script>

<style scoped>
  .desc-model {
    cursor: pointer;
    color: rgba(175, 175, 175);
    font-size: 12px;
  }
</style>