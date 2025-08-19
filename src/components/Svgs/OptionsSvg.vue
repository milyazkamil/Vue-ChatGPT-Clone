<template>
  <div>
    <button type="button" 
    class="btn d-flex p-0 justify-content-center align-items-center dropdown-toggle rounded-circle"
    @click.stop="toggleMenu"
    ref="button"
    style='height: 30px; width: 30px;'>
      <svg width="20" height="20" viewBox="0 0 20" fill="white" xmlns="http://www.w3.org/2000/svg" class="icon" aria-hidden="true"><path d="M15.498 8.50159C16.3254 8.50159 16.9959 9.17228 16.9961 9.99963C16.9961 10.8271 16.3256 11.4987 15.498 11.4987C14.6705 11.4987 14 10.8271 14 9.99963C14.0002 9.17228 14.6706 8.50159 15.498 8.50159Z"></path><path d="M4.49805 8.50159C5.32544 8.50159 5.99689 9.17228 5.99707 9.99963C5.99707 10.8271 5.32555 11.4987 4.49805 11.4987C3.67069 11.4985 3 10.827 3 9.99963C3.00018 9.17239 3.6708 8.50176 4.49805 8.50159Z"></path><path d="M10.0003 8.50159C10.8276 8.50176 11.4982 9.17239 11.4984 9.99963C11.4984 10.827 10.8277 11.4985 10.0003 11.4987C9.17283 11.4987 8.50131 10.8271 8.50131 9.99963C8.50149 9.17228 9.17294 8.50159 10.0003 8.50159Z"></path></svg>
    </button>
    
    <teleport to="body">
      <ul v-if="isMenuOpen"
          class="dropdown-menu show rounded-4 p-2"
          :style="menuStyle"
          ref="menu">
        <li><a class="dropdown-item d-flex align-items-center gap-1" href="#" @click.prevent="handleRename">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Rename</span>
        </a></li>
         <li><a class="dropdown-item text-danger d-flex align-items-center gap-1" href="#" @click.prevent="handleDelete">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 12V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M14 12V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M4 7H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6 10V18C6 19.6569 7.34315 21 9 21H15C16.6569 21 18 19.6569 18 18V10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>
            Delete
          </span>
         </a></li>
      </ul>
    </teleport>
  </div>
</template>

<script>
export default {
  name: 'OptionsSvg',
  data() {
    return {
      isMenuOpen: false,
      menuStyle: {}
    };
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
      if (this.isMenuOpen) {
        this.$nextTick(() => {
          this.positionMenu();
        });
      }
    },
    handleDelete() {
      this.$emit('delete');
      this.closeMenuOnClickOutside();
    },
    handleRename() {
      this.$emit('rename');
      this.isMenuOpen = false;
    },
    positionMenu() {
      const buttonEl = this.$refs.button;
      if (!buttonEl) return;
      const buttonRect = buttonEl.getBoundingClientRect();
      this.menuStyle = {
        top: `${buttonRect.top}px`,
        left: `${buttonRect.right + 5}px`,
      };
    },
    closeMenuOnClickOutside(event) {
      if (this.isMenuOpen) {
        const buttonEl = this.$refs.button;
        const menuEl = this.$refs.menu;
        if (buttonEl && !buttonEl.contains(event.target) && menuEl && !menuEl.contains(event.target)) {
          this.isMenuOpen = false;
        }
      }
    }
  },
  mounted() {
    document.addEventListener('click', this.closeMenuOnClickOutside);
    window.addEventListener('resize', this.positionMenu);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.closeMenuOnClickOutside);
    window.removeEventListener('resize', this.positionMenu);
  }
}
</script>

<style scoped>
.dropdown-toggle::after {
  display: none !important;
}
</style>

<style>
.dropdown-menu.show {
  position: fixed;
  z-index: 1100;
  width: 150px;
  background-color: #353535;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.dropdown-menu.show .dropdown-item {
  color: #f0f0f0;
  border-radius: 6px;
}

.dropdown-menu.show .dropdown-item:hover {
  background-color: #4a4a4a;
  color: #fff;
}
</style>