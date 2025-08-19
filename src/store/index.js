import Vue from 'vue';
import Vuex from 'vuex';
import axios from 'axios';
import { db } from '@/firebase';
import { ref, push, onValue, update, remove } from "firebase/database";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    messages: [], 
    isLoading: false,
    chatList: [],
    activeChatId: null, 
  },

  mutations: {
    SET_LOADING(state, payload) {
      state.isLoading = payload;
    },
    SET_ACTIVE_CHAT_MESSAGES(state, messages) {
      state.messages = messages;
    },
    SET_ACTIVE_CHAT_ID(state, chatId) {
      state.activeChatId = chatId;
    },
    SET_CHAT_LIST(state, chats) {
      state.chatList = chats;
    },
    ADD_MESSAGE(state, message) {
      state.messages.push(message);
    }
  },

  actions: {
    fetchChatList({ commit }) {
      const chatsRef = ref(db, 'chats');
      onValue(chatsRef, (snapshot) => {
        const data = snapshot.val();
        const chatList = [];
        for (let id in data) {
          chatList.push({ id, title: data[id].title });
        }
        commit('SET_CHAT_LIST', chatList.reverse()); 
      });
    },

    selectChat({ commit, state }, chatId) {
      if (state.activeChatId === chatId) return;

      commit('SET_ACTIVE_CHAT_ID', chatId);
      const chatRef = ref(db, `chats/${chatId}`);
      onValue(chatRef, (snapshot) => {
        const chatData = snapshot.val();
        const messages = chatData.messages || [{ role: "system", content: "You are a helpful assistant." }];
        commit('SET_ACTIVE_CHAT_MESSAGES', messages);
      }, {
        onlyOnce: true
      });
    },
    
    createNewChatSession({ commit }) {
        commit('SET_ACTIVE_CHAT_ID', null);
        commit('SET_ACTIVE_CHAT_MESSAGES', []);
    },

    async sendMessage({ commit, state }, userText) {
      if (state.isLoading) return;
      
      const userMessage = { role: 'user', content: userText };
      commit('ADD_MESSAGE', userMessage);
      commit('SET_LOADING', true);
      
      let currentChatId = state.activeChatId;

      if (!currentChatId) {
        try {
          const chatsRef = ref(db, 'chats');
          const newChatData = {
              title: userText.substring(0, 30),
              createdAt: Date.now(),
              messages: [
                  { role: "system", content: "You are a helpful assistant." },
                  userMessage
              ]
          };
          const newChatRef = await push(chatsRef, newChatData);
          currentChatId = newChatRef.key;
          commit('SET_ACTIVE_CHAT_ID', currentChatId);
        } catch(error) {
            console.error("Error creating new chat:", error);
            commit('SET_LOADING', false);
            return;
        }
      }

      const API_KEY = process.env.VUE_APP_OPENAI_API_KEY;
      console.log(API_KEY)
      const API_URL = "https://openrouter.ai/api/v1/chat/completions";
      try {
        const apiMessages = state.messages.map(({ role, content }) => ({ role, content }));
        const response = await axios.post( API_URL, { model: "openai/gpt-oss-20b:free", messages: apiMessages }, { headers: { 'Authorization': `Bearer ${API_KEY}` } });
        const botMessage = response.data.choices[0].message;
        
        commit('ADD_MESSAGE', botMessage);

        const finalMessages = [...state.messages];
        const updates = {};
        updates[`/chats/${currentChatId}/messages`] = finalMessages;
        await update(ref(db), updates);

      } catch (error) {
        console.error("Error with API or saving message:", error);
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async deleteChat({ commit, state }, chatId) {
      if (!chatId) return;

      try {
        const chatRef = ref(db, `chats/${chatId}`);
        await remove(chatRef);
        console.log(`Chat with ID ${chatId} deleted successfully.`);

        if (state.activeChatId === chatId) {
          commit('SET_ACTIVE_CHAT_ID', null);
          commit('SET_ACTIVE_CHAT_MESSAGES', []);
        }
      } catch (error) {
        console.error("Error deleting chat:", error);
      }
    },
    async renameChat(context, payload) {
      const { chatId, newTitle } = payload;
      
      if (!chatId || !newTitle) return;

      try {
        const updates = {};
        updates[`/chats/${chatId}/title`] = newTitle;
        await update(ref(db), updates);
        console.log(`Chat with ID ${chatId} renamed to "${newTitle}" successfully.`);
      } catch (error) {
        console.error("Error renaming chat:", error);
      }
    },
  }
});