<template>
  <div class="ui container fade-in" style="margin-top: 60px; max-width: 600px;">
    <div class="ui raised padded segment" style="border-radius: 12px;">
      <h2 class="ui teal header">✏️ Edit Word</h2>

      <div v-if="message" :class="['ui message', isError ? 'red' : 'green']">
        {{ message }}
      </div>

      <word-form @createOrUpdate="createOrUpdate" :word="word" />
    </div>
  </div>
</template>

<script>
import WordForm from '../components/WordForm.vue';
import { api } from '../helpers/helpers.js';

export default {
  name: 'edit',
  components: {
    WordForm
  },
  data() {
    return {
      word: {},
      message: '',
      isError: false
    };
  },
  async mounted() {
    try {
      this.word = await api.getWord(this.$route.params.id);
    } catch (err) {
      console.error(err);
      this.message = '❌ Failed to load word.';
      this.isError = true;
    }
  },
  methods: {
    async createOrUpdate(word) {
      try {
        const res = await api.updateWord(word); // ✅ Correct method here
        this.message = '✅ Word updated successfully!';
        this.isError = false;

        // Show message briefly then redirect
        setTimeout(() => {
          this.message = '';
          this.$router.push(`/words/${res._id}`);
        }, 1500);
      } catch (err) {
        console.error(err);
        this.message = '❌ Failed to update word.';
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
