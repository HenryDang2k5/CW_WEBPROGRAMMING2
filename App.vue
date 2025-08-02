<template>
  <div id="app">
    <div :class="['ui message', isError ? 'red' : 'green']" v-if="message">
    {{ message }}
    </div>
    <div v-if="showNavbar">
      <div class="ui inverted segment navbar">
        <div class="ui center aligned container">
          <div class="ui large secondary inverted pointing menu compact">
            <router-link to="/words" exact class="item">Words</router-link>
            <router-link to="/words/new" class="item">New</router-link>
            <router-link to="/test" class="item">Test</router-link>
            <a v-if="isLoggedIn" href="#" @click.prevent="logout" class="item">Logout</a>
            <router-link v-if="!isLoggedIn" to="/register" class="item">Create Account</router-link>
          </div>
        </div>
      </div>
    </div>

    <div class="ui text container">
      <div class="ui one column grid">
        <div class="column">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import FlashMessage from 'vue-flash-message';
export default {
  name: 'App',
  data() {
    return {
      message: ''
    };
  },
  computed: {
    isLoggedIn() {
      return !!localStorage.getItem('user');
    },
    showNavbar() {
    const hiddenRoutes = ['/login', '/register'];
    return !hiddenRoutes.includes(this.$route.path);
  }
  },
  methods: {
    logout() {
      const confirmed = window.confirm("Are you sure you want to log out?");
      if (confirmed) {
        localStorage.removeItem("user");
        this.$router.replace("/login");
      }
    }
  },
  components: {
    FlashMessage // if flash-message is not globally registered
  }
};
</script>

<style>
.fade-in {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: none;
  }
}

body {
  background: linear-gradient(to right, #e0eafc, #cfdef3);
  font-family: 'Poppins', sans-serif;
  margin: 0;
  padding: 0;
}
#app > div.navbar {
  margin-bottom: 1.5em;
}
input {
  width: 300px;
}
div.label {
  width: 120px;
}
div.input {
  margin-bottom: 10px;
}
button.ui.button {
  margin-top: 15px;
  display: block;
}
.flash-message {
  position: fixed;
  top: 10px;
  right: 10px;
  z-index: 9999;
}
</style>
