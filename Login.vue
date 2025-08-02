<template>
  <div class="ui container center aligned">
  <div class="ui raised very padded text container segment fade-in"
       style="max-width: 480px; margin-top: 80px; border-radius: 15px; background: rgba(255,255,255,0.9); box-shadow: 0 4px 20px rgba(0,0,0,0.15);">
    <h2 class="ui teal header">🔐 Login</h2>

    <div v-if="message" class="ui red message">{{ message }}</div>

    <form class="ui form" @submit.prevent="handleLogin">
      <div class="field">
        <label>Username</label>
        <input v-model="username" type="text" required />
      </div>
      <div class="field">
        <label>Password</label>
        <input v-model="password" type="password" required />
      </div>
      <button class="ui primary fluid button" type="submit">Login</button>
    </form>

    <router-link to="/register" class="ui basic button fluid" style="margin-top: 10px;">
      ➕ Create Account
    </router-link>
  </div>
</div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      username: '',
      password: '',
      message: ''
    };
  },
  methods: {
    async handleLogin() {
      try {
        const res = await axios.post('http://localhost:3000/login', {
          username: this.username,
          password: this.password
        });

        if (res.data.success) {
          localStorage.setItem('user', this.username);
          this.$router.push('/words');
        } else {
          this.message = res.data.message || 'Login failed.';
        }
      } catch (err) {
        this.message = err.response?.data?.message || 'Login error.';
      }
    }
  }
};
</script>
