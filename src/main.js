import Vue from 'vue';
import App from './App.vue';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'primeicons/primeicons.css';
import store from './store';
import Vue2Teleport from 'vue2-teleport';

Vue.use(Vue2Teleport);
Vue.config.productionTip = false

new Vue({
  store,
  render: h => h(App),
}).$mount('#app')