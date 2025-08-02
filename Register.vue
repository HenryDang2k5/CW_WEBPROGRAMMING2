<template>
  <div class="ui container center aligned">
    <div
      class="ui raised very padded text container segment fade-in"
      style="max-width: 480px; margin-top: 80px; border-radius: 15px;
             background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(5px);
             box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);"
    >
      <h2 class="ui teal header">📝 Create Account</h2>

      <div v-if="message" class="ui red message">{{ message }}</div>
      <div v-if="successMessage" class="ui green message">{{ successMessage }}</div>

      <form class="ui form" @submit.prevent="handleRegister">
        <div class="field">
          <label>Username</label>
          <input v-model="username" type="text" required />
        </div>
        <div class="field">
          <label>Password</label>
          <input v-model="password" type="password" required />
        </div>
        <button class="ui primary fluid button" type="submit">Register</button>
      </form>

      <router-link to="/login" class="ui basic button fluid" style="margin-top: 10px;">
        🔙 Back to Login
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
      message: '',
      successMessage: ''
    };
  },
  methods: {
    async handleRegister() {
      try {
        const res = await axios.post('http://localhost:3000/register', {
          username: this.username,
          password: this.password
        });

        if (res.data.success) {
          this.successMessage = '🎉 Account created! Redirecting to login...';
          this.message = '';
          setTimeout(() => {
            this.$router.push('/login');
          }, 1500);
        } else {
          this.message = res.data.message || 'Registration failed.';
        }
      } catch (err) {
        this.message = err.response?.data?.message || 'Registration error.';
      }
    }
  }
};
</script>
