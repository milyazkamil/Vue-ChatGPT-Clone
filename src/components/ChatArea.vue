<template>
  <div class='p-0 m-0 h-100 main-chat-area'>
    <div class="content-wrapper w-100 d-flex justify-content-center">
      <MessageList v-if="isConversationActive" :messages="messages" :is-loading="isLoading" />

      <div v-if="!isConversationActive" class="w-100 initial-content-wrapper">
         <h2 class="text-white text-center mb-5">Hello, how can I help you today?</h2>
         <div class="mt-4 w-100 d-flex justify-content-center pb-5">
           <ChatInput @send="handleSend" />
         </div>
      </div>
    </div>

    <div v-if="isConversationActive" class='bottom-input-wrapper pt-5'>
      <div class='d-flex w-100 flex-column justify-content-end'>
        <div class='d-flex justify-content-center'>
          <ChatInput @send="handleSend" />
        </div>
        <small class='text-secondary mt-2'>ChatGPT can make mistakes. Check important info.</small>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';
import ChatInput from './ChatInput.vue';
import MessageList from './MessageList.vue';

export default {
  name: 'ChatArea',
  components: { ChatInput, MessageList },
  computed: {
    ...mapState(['isLoading', 'messages', 'activeChatId']),
    isConversationActive() {
      return this.messages.length > 0;
    }
  },
  methods: {
    ...mapActions(['sendMessage']),
    handleSend(text) {
      if (!text) return;
      this.sendMessage(text);
    }
  }
}
</script>

<style scoped>
.main-chat-area {
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: relative;
}

.content-wrapper {
  flex-grow: 1;
  overflow-y: auto;
  padding-bottom: 150px;
}

.bottom-input-wrapper {
  position: sticky;
  bottom: 0;
  padding: 1rem;
  background-color: #212121;
  text-align: center;
}

.initial-content-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.message-list-wrapper {
   min-height: 100%;
}

.content-wrapper::-webkit-scrollbar {
  width: 12px;
}
.content-wrapper::-webkit-scrollbar-track {
  background: #000;
}
.content-wrapper::-webkit-scrollbar-thumb {
  background-color: rgb(74, 74, 74);
  border-radius: 4px;
  border: 2px solid transparent;
  background-clip: content-box;
}
.content-wrapper::-webkit-scrollbar-thumb:hover {
  background-color: rgb(137, 137, 137);
}
</style>