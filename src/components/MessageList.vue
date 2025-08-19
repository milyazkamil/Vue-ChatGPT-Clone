<template>
  <div class="message-list w-100 h-100 p-3" ref="messageContainer">
    <div v-for="(msg, index) in messages" :key="index"
    class="message-wrapper d-flex"
    :class="{
      'justify-content-end': msg.role === 'user',
      'is-last': index === messages.length - 1,
    }">
      <div class="message-bubble" :class="`bubble-${msg.role}`">
        {{ msg.content }}
      </div>
    </div>
    <ThinkingLoader v-if="isLoading" />
  </div>
</template>

<script>
import ThinkingLoader from './ThinkingLoader.vue';

export default {
  name: 'MessageList',
  components: {
    ThinkingLoader
  },
  props: {
    messages: {
      type: Array,
      required: true
    },
    isLoading: {
      type: Boolean,
      default: false,
    }
  },
  updated() {
    this.$nextTick(() => {
      const container = this.$refs.messageContainer;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    });
  }
}
</script>

<style scoped>
.message-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 700px;
}

@media screen and (min-width: 1920px) {
  .message-list {
    max-width: 900px;
  }
}
.message-bubble {
  padding: 10px 15px;
  border-radius: 18px;
  max-width: 80%;
  color: white;
  white-space: pre-wrap;
  word-wrap: break-word;
}
.bubble-assistant {
  background-color: #3a3a3a;
  border-bottom-left-radius: 4px;
}
.bubble-user {
  background-color: #303030;
  border-bottom-right-radius: 4px;
}
.message-wrapper.is-last {
  padding-bottom: 66px;
}
</style>