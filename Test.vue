<template>
  <div class="ui container" style="margin-top: 40px;">
    <div class="ui raised segment">
      <h2 class="ui header">🧠 Vocabulary Test</h2>

      <!-- Simple Dropdown -->
      <div class="ui form">
        <div class="field">
          <label>🎯 Choose Test Direction</label>
          <select v-model="selectedMode" class="ui dropdown">
            <option disabled value="">-- Select Direction --</option>
            <option value="germanToEnglish">🇩🇪 German ➜ 🇬🇧 English</option>
            <option value="englishToJapanese">🇬🇧 English ➜ 🇯🇵 Japanese</option>
            <option value="japaneseToEnglish">🇯🇵 Japanese ➜ 🇬🇧 English</option>
            <option value="englishToGerman">🇬🇧 English ➜ 🇩🇪 German</option>
          </select>
        </div>
      </div>

      <!-- Not Enough Words -->
      <div v-if="words.length < 5" class="ui warning message" style="margin-top: 20px;">
        <div class="header">Not Enough Words</div>
        <p>You need at least <strong>5 words</strong> to start the test.</p>
      </div>

      <!-- Show Test -->
      <div v-else-if="selectedMode" style="margin-top: 30px;">
        <vocab-test :words="words" :mode="selectedMode" />
      </div>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helpers.js';
import VocabTest from '../components/VocabTest.vue';

export default {
  name: 'test',
  components: {
    VocabTest
  },
  data() {
    return {
      words: [],
      selectedMode: ''
    };
  },
  async mounted() {
    this.words = await api.getWords();
  }
};
</script>
