<template>
  <div class="ui container fade-in" style="margin-top: 60px;">
    <!-- ✅ Message box -->
    <div
      v-if="message"
      :class="['ui message', isError ? 'red' : 'green']"
      style="max-width: 600px; margin: 0 auto 20px auto;"
    >
      {{ message }}
    </div>

    <div class="ui raised padded segment" style="border-radius: 12px;">
      <h1 class="ui teal header">📚 Word List</h1>

      <table id="words" class="ui celled striped compact table">
        <thead>
          <tr>
            <th>English</th>
            <th>German</th>
            <th>Japanese</th>
            <th colspan="3" class="center aligned">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(word, i) in words" :key="i">
            <td>{{ word.english }}</td>
            <td>{{ word.german }}</td>
            <td>{{ word.japanese }}</td>
        <td class="center aligned">
        <router-link :to="{ name: 'show', params: { id: word._id } }" class="ui blue mini button">
          <i class="eye icon"></i> Show
        </router-link>
        </td>
        <td class="center aligned">
        <router-link :to="{ name: 'edit', params: { id: word._id } }" class="ui orange mini button">
          <i class="edit icon"></i> Edit
        </router-link>
        </td>
        <td class="center aligned">
          <button @click.prevent="onDestroy(word._id)" class="ui red mini button">
        <i class="trash icon"></i> Delete
        </button>
        </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helpers.js';

export default {
  name: 'words',
  data() {
    return {
      words: [],
      message: '',
      isError: false
    };
  },
  methods: {
    async onDestroy(id) {
      const sure = window.confirm('Are you sure?');
      if (!sure) return;

      try {
        await api.deleteWord(id);
        this.words = this.words.filter(word => word._id !== id);
        this.message = '✅ Word deleted successfully!';
        this.isError = false;

        setTimeout(() => {
          this.message = '';
        }, 2000);
      } catch (err) {
        console.error(err);
        this.message = '❌ Failed to delete word.';
        this.isError = true;
      }
    }
  },
  async mounted() {
    this.words = await api.getWords();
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
td button.ui.button {
  padding: 0.8em;
  margin: 0;
  font-size: 0.9em;
  vertical-align: right;
}
</style>
