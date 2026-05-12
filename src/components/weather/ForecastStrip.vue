<script setup>
import { computed } from "vue";
import { formatDate } from "@/utils/format";
import { weatherCodeToIcon, weatherCodeToText } from "@/utils/weather";

const props = defineProps({
  days: { type: Array, default: () => [] },
});

const pretty = (d) => formatDate(d);
const icon = (code) => weatherCodeToIcon(code);
const label = (code) => weatherCodeToText(code);
const round = (n) => (n != null ? Math.round(n) : "--");

// Compute max temp across the forecast for the bar visualization
const tempRange = computed(() => {
  const temps = props.days
    .flatMap((d) => [d.tempMax, d.tempMin])
    .filter((t) => t != null);
  if (!temps.length) return { min: 0, max: 0 };
  return { min: Math.min(...temps), max: Math.max(...temps) };
});

function barStyle(day) {
  const { min, max } = tempRange.value;
  const span = Math.max(max - min, 1);
  const dayMin = day.tempMin ?? day.tempMax ?? min;
  const dayMax = day.tempMax ?? day.tempMin ?? max;
  const left = ((dayMin - min) / span) * 100;
  const right = ((max - dayMax) / span) * 100;
  return {
    left: `${left}%`,
    right: `${right}%`,
  };
}
</script>

<template>
  <v-card class="pa-5 rounded-xl forecast-card" elevation="0">
    <div class="d-flex align-center mb-4">
      <v-icon icon="mdi-calendar-week" size="20" class="text-primary mr-2" />
      <h4 class="text-subtitle-1 font-weight-bold mb-0">Previsão a 7 dias</h4>
    </div>

    <div class="forecast-list">
      <div
        v-for="(day, i) in days"
        :key="i"
        class="forecast-row"
        :class="{ 'is-today': i === 0 }"
      >
        <div class="day-label">
          {{ i === 0 ? "Hoje" : pretty(day.date) }}
        </div>

        <v-tooltip :text="label(day.code)" location="top">
          <template #activator="{ props: tip }">
            <v-icon
              v-bind="tip"
              :icon="icon(day.code)"
              size="28"
              class="day-icon"
            />
          </template>
        </v-tooltip>

        <div class="temp-min">{{ round(day.tempMin) }}&deg;</div>

        <div class="temp-bar">
          <span class="temp-fill" :style="barStyle(day)" />
        </div>

        <div class="temp-max">{{ round(day.tempMax) }}&deg;</div>
      </div>
    </div>
  </v-card>
</template>

<style scoped>
.forecast-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(15, 23, 42, 0.06);
  color: #0f172a;
}
.forecast-card h4 {
  color: #0f172a;
}
.forecast-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.forecast-row {
  display: grid;
  grid-template-columns: 72px 36px 40px 1fr 40px;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 12px;
  transition: background 0.2s ease, transform 0.2s ease;
}
.forecast-row:hover {
  background: rgba(99, 102, 241, 0.06);
}
.forecast-row.is-today {
  background: linear-gradient(
    90deg,
    rgba(99, 102, 241, 0.12) 0%,
    rgba(139, 92, 246, 0.06) 100%
  );
  border: 1px solid rgba(99, 102, 241, 0.18);
}
.day-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #1e293b;
}
.temp-min {
  color: rgba(15, 23, 42, 0.55);
}
.temp-max {
  color: #0f172a;
}
.day-icon {
  color: #6366f1;
}
.is-today .day-icon {
  color: #8b5cf6;
}
.temp-min,
.temp-max {
  font-size: 0.9rem;
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
.temp-bar {
  position: relative;
  height: 6px;
  background: rgba(99, 102, 241, 0.12);
  border-radius: 999px;
  overflow: hidden;
}
.temp-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  background: linear-gradient(
    90deg,
    #06b6d4 0%,
    #6366f1 45%,
    #ec4899 80%,
    #f59e0b 100%
  );
  border-radius: 999px;
}
</style>
