<template>
  <div class="message-wrapper d-flex">
    <div class="message-bubble bubble-assistant thinking-bubble">
      <div class="d-flex align-items-center">
        <span>{{ currentText }}</span>
        <div class="dots-container">
          <span class="dot dot-1">.</span>
          <span class="dot dot-2">.</span>
          <span class="dot dot-3">.</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ThinkingLoader',
  data() {
    return {
      thinkingTexts: ['Thinking', 'Generating', 'Just a moment'],
      currentIndex: 0,
      intervalId: null,
    };
  },
  computed: {
    currentText() {
      return this.thinkingTexts[this.currentIndex];
    }
  },
  mounted() {
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.thinkingTexts.length;
    }, 2500);
  },
  beforeDestroy() {
    clearInterval(this.intervalId);
  }
};
</script>

<style scoped>
.thinking-bubble {
  background-color: #3a3a3a;
  color: rgba(255, 255, 255, 0.7);
}

.dots-container {
  display: inline-block;
  margin-left: 2px;
}

.dot {
  display: inline-block;
  animation: blink 1.4s infinite;
  animation-fill-mode: both;
}

.dot-2 {
  animation-delay: 0.2s;
}

.dot-3 {
  animation-delay: 0.4s;
}

@keyframes blink {
  0% {
    opacity: .2;
  }
  20% {
    opacity: 1;
  }
  100% {
    opacity: .2;
  }
}

.message-wrapper {
  margin-bottom: 15px;
}
.message-bubble {
  padding: 10px 15px;
  border-radius: 18px;
  max-width: 80%;
  white-space: pre-wrap;
  word-wrap: break-word;
}
.bubble-assistant {
  border-bottom-left-radius: 4px;
}
</style>