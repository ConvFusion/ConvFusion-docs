<script setup lang="ts">
defineProps<{ kind: 'question' | 'answer' }>()
</script>

<template>
  <svg
    class="faq-icon"
    :class="`faq-icon--${kind}`"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <template v-if="kind === 'question'">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.1 9.2a3 3 0 0 1 5.8 1c0 2-2.9 2.2-2.9 3.9m0 2.8h.01" />
    </template>
    <template v-else>
      <path d="M20.5 11.5a8.5 7 0 0 1-8.5 7c-1.1 0-2.1-.2-3.1-.6L4 20l1.4-4A6.4 6.4 0 0 1 3.5 11.5a8.5 7 0 0 1 17 0Z" />
      <path d="M8.5 10.5h7m-7 3h4.5" />
    </template>
  </svg>
</template>

<style scoped>
.faq-icon {
  display: inline-block;
  inline-size: 1em;
  block-size: 1em;
  margin-inline-end: 0.2em;
  vertical-align: -0.125em;
  color: var(--vp-c-text-2);
}

.faq-icon--question {
  color: var(--vp-c-brand-1);
}
</style>
