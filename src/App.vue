<template>
  <div id="app-wrapper">
    <SidebarArea @toggle-sidebar="toggleSidebar" :collapsed="isSidebarCollapsed" />
    <div id="main-content">
      <HeaderArea  />
      <ChatArea />
    </div>
  </div>
</template>

<script>
import ChatArea from './components/ChatArea.vue'
import HeaderArea from './components/HeaderArea.vue'
import SidebarArea from './components/SidebarArea.vue'

export default {
  name: 'App',
  components: {
    HeaderArea,
    SidebarArea,
    ChatArea
  },
  data() {
    return {
      isSidebarCollapsed: false
    }
  },
  methods: {
    toggleSidebar() {
      this.isSidebarCollapsed = !this.isSidebarCollapsed
    },
    handleResize() {
      this.isSidebarCollapsed = window.innerWidth < 768;
    },
  },
  created() {
    this.$store.dispatch('fetchChatList');
  },
  mounted() {
    this.handleResize();
    window.addEventListener('resize', this.handleResize);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize);
  }
}
</script>

<style scoped>
  #app-wrapper {
    display: flex;
    height: 100vh;
    overflow: hidden;
    background-color: #212121;
  }

  #main-content {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
  }
</style>