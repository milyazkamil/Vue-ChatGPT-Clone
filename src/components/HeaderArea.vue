<template>
  <div class="d-flex justify-content-between align-items-center py-2 px-3">
    <div class="dropdown" data-bs-auto-close="outside">
      <button class="btn text-white w-100 dropdown-toggle border-0 shadow-none"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <span class='fw-medium' style='font-size: 18px; letter-spacing: 0.05em;'>ChatGPT</span>
        <span style='color: rgba(175, 175, 175)'> o4-mini-high</span>
      </button>
      <ul class="dropdown-menu rounded-4 p-0 pb-2 px-2" style='width: 300px; background-color: #353535;'>
        <small class='d-flex align-items-center gap-2 py-2 px-3 mt-2 mb-1' style='color: rgba(175, 175, 175)'>
          Models
          <i class='pi pi-info-circle'></i>
        </small>
        <GptModel name='GPT-4o' desc='Great for most tasks' />
        <GptModel name='o3' desc='Uses advancing reasoning' />
        <GptModel name='o4-mini' desc='Fastest at advancing reasoning' />
        <GptModel name='o4-mini-high' desc='Greate at coding and visual reasoning' />
        
        <div class="btn-group dropend w-100">
          <button type="button" class="btn dropdown-toggle w-100 text-start text-white py-1 px-3 mt-2 mb-1" data-bs-toggle="dropdown" aria-expanded="false" @click.stop>
            More Models
          </button>
          <ul class="dropdown-menu rounded-4  px-2" style='width: 300px; background-color: #353535;'>
            <GptModel name='GPT-4.5' desc='Good for writing and exploring ideas' />
            <GptModel name='GPT-4.1' desc='Great for quick coding and analysis' />
            <GptModel name='GPT-4.1-mini' desc='Faster for everyday tasks' />
          </ul>
        </div>
      </ul>
    </div>
  </div>
</template>

<script>
  import GptModel from './GptModel.vue'

  export default {
    name: 'HeaderArea',
    data() {
      return {
        isDark: false
      }
    },
    components: {
      GptModel,
    },
    methods: {
      toggleDark() {
        this.isDark = !this.isDark;
      }
    }
  }
</script>

<style scoped>
.dropdown-toggle:focus,
.dropdown-toggle:active {
  outline: none !important;
  box-shadow: none !important;
  border: none !important;
}

.dropdown-toggle {
  transition: all 0s;
}

.dropdown-toggle:hover {
  background-color: rgb(66, 66, 66);
}

.dropdown-menu li:hover {
  background-color: rgb(66, 66, 66);
}
</style>