import Vue from 'vue';
import Router from 'vue-router';
import Words from './views/Words.vue';
import New from './views/New.vue';
import Show from './views/Show.vue';
import Edit from './views/Edit.vue';
import Test from './views/Test.vue';
import Login from './views/Login.vue';
import Register from './views/Register.vue';

Vue.use(Router);

const router = new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  linkActiveClass: 'active',
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    { path: '/words', component: Words },
    { path: '/words/new', component: New },
    { path: '/words/:id', component: Show, name: 'show' },
    { path: '/words/:id/edit', component: Edit, name: 'edit' },
    { path: '/test', component: Test }
  ]
});

export default router;
