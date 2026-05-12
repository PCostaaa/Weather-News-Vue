<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: String, default: "" },
});
const emit = defineEmits(["update:modelValue", "search"]);

const localCity = ref(props.modelValue);

watch(localCity, (val) => emit("update:modelValue", val));
watch(
  () => props.modelValue,
  (val) => {
    if (val !== localCity.value) localCity.value = val;
  },
);

function triggerSearch() {
  const term = (localCity.value || "").trim();
  if (term) emit("search", term);
}
</script>

<template>
  <div class="search-wrapper">
    <v-text-field
      v-model="localCity"
      placeholder="Pesquisar cidade — Lisboa, Tóquio, Nova Iorque..."
      prepend-inner-icon="mdi-magnify"
      variant="solo"
      density="comfortable"
      hide-details
      flat
      rounded="pill"
      bg-color="white"
      class="search-field"
      @keyup.enter="triggerSearch"
    >
      <template #append-inner>
        <v-btn
          color="primary"
          variant="flat"
          rounded="pill"
          size="small"
          class="px-4 search-btn"
          @click="triggerSearch"
        >
          Pesquisar
        </v-btn>
      </template>
    </v-text-field>
  </div>
</template>

<style scoped>
.search-wrapper {
  position: relative;
}
.search-field :deep(.v-field) {
  border-radius: 999px !important;
  box-shadow: 0 4px 16px -6px rgba(99, 102, 241, 0.18) !important;
  border: 1px solid rgba(99, 102, 241, 0.12);
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
}
.search-field :deep(.v-field--focused) {
  box-shadow: 0 6px 22px -6px rgba(99, 102, 241, 0.35) !important;
  border-color: rgba(99, 102, 241, 0.4);
}
.search-field :deep(input) {
  font-size: 0.95rem;
}
.search-btn {
  letter-spacing: 0.02em;
}
</style>
