<template>
  <div class="ui container fade-in" style="margin-top: 60px; max-width: 600px;">
    <div class="ui raised padded segment" style="border-radius: 12px;">
      <h2 class="ui teal header">➕ Add New Word</h2>

      <!-- Flash Message -->
      <div
        v-if="message"
        :class="['ui message', isError ? 'red' : 'green']"
        style="margin-bottom: 20px;"
      >
        {{ message }}
      </div>

      <!-- Word Form -->
      <word-form @createOrUpdate="createOrUpdate" />
    </div>
  </div>
</template>

<script>
import WordForm from '../components/WordForm.vue';
import { api } from '../helpers/helpers.js';

export default {
  name: 'new-word',
  components: {
    'word-form': WordForm
  },
  data() {
    return {
      message: '',
      isError: false
    };
  },
  methods: {
    async createOrUpdate(word) {
      try {
        const res = await api.createWord(word);
        this.message = '✅ Word created successfully!';
        this.isError = false;

        setTimeout(() => {
          this.message = '';
          this.$router.push(`/words/${res._id}`);
        }, 1500);
      } catch (err) {
        console.error(err);
        this.message = '❌ Failed to create word.';
        this.isError = true;
      }
    }
  }
};
</script>

<style scoped>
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
</style>
