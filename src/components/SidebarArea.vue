<template>
  <div :class="[ 'sidebar', collapsed ? 'collapsed' : 'expanded' ]"
  :style="{ backgroundColor: collapsed ? '#212121' : '#181818' }">
    <div class="p-3 pb-0 px-2 position-sticky top-0 mb-4" :style="{color: 'white', backgroundColor: collapsed ? '#212121' : '#181818'}">
      <div class="d-flex align-items-center px-1 mb-4" :class="{
        'justify-content-between': !collapsed,
        'justify-content-center': collapsed
      }">
        <LogoSvg :collapsed="collapsed" />
        <div class='toggle-svg-container p-1 px-2 rounded-3'>
          <ToggleSidebarSvg @toggle-sidebar="onToggleSidebar" />
        </div>
      </div>
      <div class='sidebar-action-btn' @click="startNewChat">
        <NewChatSvg :collapsed="collapsed" />
      </div>
      <div v-if="!isSearching" class='sidebar-action-btn' @click="startSearch">
        <SearchChatsSvg :collapsed="collapsed" />
      </div>
      <div v-else class='sidebar-action-btn'>
        <input 
          type="text" 
          class="form-control text-white form-control-sm form-control-white w-100" 
          v-model="searchQuery" 
          placeholder="Search chats"
          @blur="endSearch"
          @keyup.esc="endSearch"
          @click.stop
          ref="searchInput"
        />
      </div>
    </div>
    <div class="sidebar-body flex-grow-1 px-1">
      <div v-if="!collapsed" class='px-1'>
        <span class='px-2 pb-0' style="color: rgba(175, 175, 175)">Chats</span>
      </div>
      <ul v-if="!collapsed" class="list-unstyled text-white py-1 px-1">
        <li v-for="chat in filteredChats" :key="chat.id" 
          @click="editingChatId === chat.id ? null : selectChat(chat.id)"
          @mouseenter="hoveredChatId = chat.id"
          @mouseleave="hoveredChatId = null"
          class='single-chat rounded-3 d-flex justify-content-between align-items-center gap-2 btn text-white w-100 px-2'>
            <span v-if="editingChatId !== chat.id" class='py-1 text-truncate'>{{ chat.title }}</span>
            <input 
              v-else 
              type="text" 
              class="form-control text-white form-control-sm me-auto"
              :value="chat.title" 
              @blur="saveRename(chat.id, $event.target.value)"
              @keyup.enter="saveRename(chat.id, $event.target.value)"
              ref="renameInput"
            />
            <OptionsSvg 
              v-if="hoveredChatId === chat.id && editingChatId !== chat.id" 
              @delete="deleteChat(chat.id)"
              @rename="startRenaming(chat.id)" 
            />
        </li>
      </ul>
    </div>
    <div class="p-3 d-flex align-items-center gap-2 position-sticky bottom-0" :style="{ backgroundColor: collapsed ? '#212121' : '#181818' }" style='border-top: 1px solid rgba(255, 255, 255, 0.1)'>
      <img id='profile-photo' :src="profilePhoto" alt="profile photo">
      <div class='d-flex flex-column' :class='{"d-none": collapsed}'>
        <span class='text-white'>Milyaz Kamil</span>
        <small class='' style='color: #AFAFAF;'>Plus</small>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex';
import LogoSvg from './Svgs/LogoSvg.vue'
import NewChatSvg from './Svgs/NewChatSvg.vue'
import ToggleSidebarSvg from './Svgs/ToggleSidebarSvg.vue'
import OptionsSvg from './Svgs/OptionsSvg.vue'
import SearchChatsSvg from './Svgs/SearchChatsSvg.vue'

export default {
  name: 'SidebarArea',
  props: {
    collapsed: {
      type: Boolean,
      default: false
    }
  },
  components: {
    LogoSvg,
    ToggleSidebarSvg,
    NewChatSvg,
    OptionsSvg,
    SearchChatsSvg,
  },
  data() {
    return {
      profilePhoto: require('../assets/profile-photo.jpg'),
      hoveredChatId: null,
      editingChatId: null,
      isSearching: false,
      searchQuery: '',
    };
  },
  computed: {
    ...mapState(['chatList']),
    filteredChats() {
      if (!this.searchQuery) {
        return this.chatList;
      }
      const query = this.searchQuery.toLowerCase();
      return this.chatList.filter(chat => 
        chat.title.toLowerCase().includes(query)
      );
    }
  },
  methods: {
    onToggleSidebar() {
      this.$emit('toggle-sidebar')
    },
    startNewChat() {
      this.$store.dispatch('createNewChatSession');
    },
    selectChat(chatId) {
      this.$store.dispatch('selectChat', chatId);
    },
    deleteChat(chatId) {
      this.$store.dispatch('deleteChat', chatId);
    },
    startRenaming(chatId) {
      this.editingChatId = chatId;
      this.$nextTick(() => {
        const input = this.$refs.renameInput[0];
        if (input) {
          input.focus();
          input.select();
        }
      });
    },
    saveRename(chatId, newTitle) {
      this.editingChatId = null; 
      if (newTitle && newTitle.trim() !== '' && newTitle !== this.chatList.find(c => c.id === chatId).title) {
        this.$store.dispatch('renameChat', { chatId, newTitle });
      }
    },
    startSearch() {
      this.isSearching = true;
      this.$nextTick(() => {
        this.$refs.searchInput.focus();
      });
    },
    endSearch() {
      if (!this.searchQuery) {
        this.isSearching = false;
      }
    }
  }
}
</script>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100vh;
  transition: width 0.3s;
  overflow-y: auto;
  overflow-x: hidden;
}

.sidebar-action-btn > button:hover, .single-chat:hover, .toggle-svg-container:hover {
  background-color: rgb(66, 66, 66);
}

.sidebar-body {
  flex-grow: 1;
}
.sidebar::-webkit-scrollbar {
  width: 12px;
}
.sidebar::-webkit-scrollbar-track {
  background: #000;
}
.sidebar::-webkit-scrollbar-thumb {
  background-color: rgb(74, 74, 74);
  border-radius: 4px;
  border: 2px solid transparent;
  background-clip: content-box;
}
.sidebar::-webkit-scrollbar-thumb:hover {
  background-color: rgb(137, 137, 137);
}

.expanded { width: 250px; }
.collapsed { min-width: 60px; }


#profile-photo {
  width: 30px;
  height: 30px;
  min-width: 30px;
  min-height: 30px;
  border-radius: 100%;
}

.form-control {
  background-color: transparent;
  color: white;
  border: 1px solid #4a4a4a;
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  height: auto;
}
.form-control:focus {
  background-color: #4a4a4a;
  border-color: #6c757d;
  box-shadow: none;
}

.form-control-white::placeholder {
  color: white;
}
</style>