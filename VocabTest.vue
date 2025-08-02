<template>
  <div class="ui segment">
    <h2 class="ui teal header">
      🧠 Vocab Test — Score: {{ score }} / {{ words.length }}
    </h2>

    <form class="ui form" @submit.prevent="onSubmit">
      <!-- Prompt Field -->
      <div class="field">
        <label>
          <i :class="getFlag(promptField)" class="flag"></i>
          {{ capitalize(promptField) }}
        </label>
        <input type="text" :value="currPrompt" disabled />
      </div>

      <!-- Answer Field -->
      <div class="field">
        <label>
          <i :class="getFlag(answerField)" class="flag"></i>
          {{ capitalize(answerField) }}
        </label>
        <input
          v-model="answer"
          :placeholder="`Enter ${capitalize(answerField)}...`"
          :disabled="testOver"
          autocomplete="off"
        />
      </div>

      <button class="ui primary button" :disabled="testOver">Submit</button>
    </form>

    <!-- Result -->
    <div v-if="result" :class="['ui message', resultClass]" style="margin-top: 20px;">
      <p v-html="result"></p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'vocab-test',
  props: {
    words: Array,
    mode: String
  },
  data() {
    return {
      current: 0,
      score: 0,
      result: '',
      resultClass: '',
      testOver: false,
      answer: '',
      incorrectGuesses: [],
      promptField: '',
      answerField: '',
      shuffledWords: []
    };
  },
  computed: {
    currWord() {
      return this.shuffledWords[this.current];
    },
    currPrompt() {
      return this.currWord?.[this.promptField] || '';
    }
  },
  watch: {
    mode: {
      immediate: true,
      handler() {
        this.resetTest();
      }
    }
  },
  methods: {
    resetTest() {
      const map = {
        germanToEnglish: ['german', 'english'],
        englishToJapanese: ['english', 'japanese'],
        japaneseToEnglish: ['japanese', 'english'],
        englishToGerman: ['english', 'german']
      };
      [this.promptField, this.answerField] = map[this.mode] || ['german', 'english'];

      this.shuffledWords = [...this.words].sort(() => 0.5 - Math.random());
      this.current = 0;
      this.score = 0;
      this.result = '';
      this.resultClass = '';
      this.answer = '';
      this.incorrectGuesses = [];
      this.testOver = false;
    },
    onSubmit() {
      const correct = this.currWord[this.answerField]?.trim().toLowerCase();
      const user = this.answer.trim().toLowerCase();

      if (user === correct) {
        this.score++;
        this.result = '✅ Correct!';
        this.resultClass = 'positive';
      } else {
        this.incorrectGuesses.push(this.currWord);
        this.result = `❌ Incorrect! Correct: <strong>${this.currWord[this.answerField]}</strong>`;
        this.resultClass = 'negative';
      }

      this.answer = '';

      if (this.current + 1 >= this.shuffledWords.length) {
        this.testOver = true;
        this.displayResults();
      } else {
        this.current++;
      }
    },
    displayResults() {
      if (this.incorrectGuesses.length === 0) {
        this.result = '🎉 Perfect! All correct!';
        this.resultClass = 'positive';
      } else {
        const wrong = this.incorrectGuesses
          .map(w => `<li>${w[this.promptField]} → ${w[this.answerField]}</li>`)
          .join('');
        this.result = `<strong>❌ Incorrect:</strong><ul>${wrong}</ul>`;
        this.resultClass = 'negative';
      }
    },
    getFlag(lang) {
      if (lang === 'german') return 'germany';
      if (lang === 'english') return 'united kingdom';
      if (lang === 'japanese') return 'japan';
      return '';
    },
    capitalize(str) {
      return str.charAt(0).toUpperCase() + str.slice(1);
    }
  }
};
</script>

<style scoped>
.ui.message ul {
  padding-left: 20px;
  margin-top: 8px;
}
</style>
