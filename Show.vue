<template>
  <div class="ui container fade-in" style="margin-top: 60px; max-width: 600px;">
    <div class="ui raised padded segment" style="border-radius: 12px;">
      <h2 class="ui teal header">📄 Word Details</h2>

      <div class="ui form">
        <div class="field">
          <label><i class="united kingdom flag"></i> English</label>
          <input type="text" readonly :value="word.english" />
        </div>

        <div class="field">
          <label><i class="germany flag"></i> German</label>
          <input type="text" readonly :value="word.german" />
        </div>

        <div class="field">
          <label><i class="japan flag"></i> Japanese</label>
          <input type="text" readonly :value="word.japanese" />
        </div>

        <router-link
          :to="{ name: 'edit', params: { id: $route.params.id } }"
          class="ui orange button"
          style="margin-top: 20px;"
        >
          ✏️ Edit Word
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helpers.js';

export default {
  name: 'show',
  data() {
    return {
      word: {}
    };
  },
  async mounted() {
    this.word = await api.getWord(this.$route.params.id);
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
