<template>
  <div class='input-area rounded-5 p-1 mb-1' style='background-color: #303030; height: 120px;'>
    <textarea v-model='message' @keydown.enter.exact.prevent='sendMessage' type='text' class='form-control rounded-5 text-white p-4 py-3 border-0' style='background-color: transparent;' placeholder='Ask anything'>
    </textarea>
    <div class='d-flex p-2 justify-content-between align-items-center'>
      <div class='ps-1 hover-button'>
        <PlusSvg />
        <ToolsSvg />
      </div>
      <div class='d-flex hover-button align-items-center gap-2'>
        <MicrophoneSvg />
        <VoiceSvg v-if="!message.trim()" />
        <SendButton v-else @send="sendMessage" />
      </div>
    </div>
  </div>
</template>

<script>
import MicrophoneSvg from './Svgs/MicrophoneSvg.vue';
import PlusSvg from './Svgs/PlusSvg.vue';
import SendButton from './Svgs/SendButton.vue'
import ToolsSvg from './Svgs/ToolsSvg.vue';
import VoiceSvg from './Svgs/VoiceSvg.vue';

export default {
  name: 'ChatInput',
  data() {
    return {
      message: '',
    }
  },
  methods: {
    sendMessage() {
      if (!this.message.trim()) {
        return;
      }
      this.$emit('send', this.message);
      this.message = '';
    }
  },
  components: {
    PlusSvg,
    ToolsSvg,
    MicrophoneSvg,
    VoiceSvg,
    SendButton,
  }
}
</script>

<style>
  .input-area {
    width: 50%;
  }

 .input-area .form-control {
   height: 60px;
 }
 .input-area .form-control::placeholder {
   color: rgba(255, 255, 255, 0.6);
 }
 .input-area .form-control:focus {
   outline: none !important;
   box-shadow: none !important;
   border: none !important;
 }
 .input-area .form-control {
   overflow: hidden;
   resize: none;
 }
 .input-area .dropdown-toggle::after {
   display: none !important;
 }
 .dropdown-toggle {
   width: 35px;
   height: 35px;
 }
 .dropdown-toggle-2 {
   width: 85px;
   height: 35px;
 }
 .dropdown-toggle:hover, .dropdown-toggle-2:hover  {
   background-color: rgb(69, 69, 69);
 }
 .hover-button > .dropdown-toggle-4 {
   background-color: rgb(69, 69, 69);
   padding: 0.4rem;
 }
 .hover-button > .dropdown-toggle-4:hover {
   background-color: rgb(59, 59, 59);
 }
 .hover-button > .btn-group:hover, .hover-button > button:hover {
    background-color: #454545;
 }

 @media screen and (max-width: 992px) {
  .input-area {
    width: 100%;
  }
 }
</style>