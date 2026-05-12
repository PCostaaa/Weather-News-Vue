<script setup>
import { computed } from "vue";
import { weatherCodeToText, weatherCodeToIcon } from "@/utils/weather";

const props = defineProps({
  cityName: { type: String, required: true },
  country: { type: String, default: "" },
  current: { type: Object, required: true },
});

const icon = computed(() =>
  props.current?.weatherCode != null
    ? weatherCodeToIcon(props.current.weatherCode)
    : "mdi-weather-partly-cloudy",
);

const text = computed(() =>
  props.current?.weatherCode != null
    ? weatherCodeToText(props.current.weatherCode)
    : "",
);

const temperatureRounded = computed(() =>
  props.current?.temperature != null
    ? Math.round(props.current.temperature)
    : "--",
);

const updatedAt = computed(() => {
  if (!props.current?.time) return "";
  try {
    return new Date(props.current.time).toLocaleString("pt-PT", {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return props.current.time;
  }
});

// Choose hero gradient based on weather code family
const heroGradient = computed(() => {
  const code = props.current?.weatherCode;
  if (code == null) return "default";
  if ([0, 1].includes(code)) return "sunny";
  if ([2, 3].includes(code)) return "cloudy";
  if ([45, 48].includes(code)) return "fog";
  if (code >= 51 && code <= 65) return "rain";
  if (code === 71 || code === 73 || code === 75) return "snow";
  if (code === 80 || code === 81 || code === 82) return "shower";
  if (code >= 95) return "storm";
  return "default";
});
</script>

<template>
  <v-card
    class="current-weather pa-6 rounded-xl text-white"
    :class="`hero-${heroGradient}`"
    elevation="0"
  >
    <div class="weather-orbs" aria-hidden="true">
      <span class="orb orb-1" />
      <span class="orb orb-2" />
    </div>

    <div class="d-flex align-center justify-space-between flex-wrap position-relative">
      <div class="z-1">
        <div class="text-overline opacity-80">Tempo atual</div>
        <h3 class="text-h5 font-weight-bold mb-1">
          {{ cityName }}<span
            v-if="country"
            class="font-weight-regular"
          >, {{ country }}</span>
        </h3>
        <div class="text-body-2 opacity-90">{{ text }}</div>
      </div>
      <v-icon :icon="icon" size="96" class="weather-icon z-1" />
    </div>

    <div class="d-flex align-end mt-2 position-relative z-1">
      <div class="temp-display">
        {{ temperatureRounded }}<span class="degree">&deg;C</span>
      </div>
    </div>

    <v-divider class="my-4 border-opacity-25" />

    <div class="stats-row position-relative z-1">
      <div class="stat">
        <v-icon icon="mdi-weather-windy" size="20" />
        <div>
          <div class="text-caption opacity-80">Vento</div>
          <div class="font-weight-medium">
            {{ current?.windspeed != null ? `${current.windspeed} km/h` : "--" }}
          </div>
        </div>
      </div>

      <div class="stat">
        <v-icon icon="mdi-thermometer" size="20" />
        <div>
          <div class="text-caption opacity-80">Sensação térmica</div>
          <div class="font-weight-medium">{{ temperatureRounded }}&deg;</div>
        </div>
      </div>

      <div v-if="updatedAt" class="stat">
        <v-icon icon="mdi-clock-outline" size="20" />
        <div>
          <div class="text-caption opacity-80">Atualizado</div>
          <div class="font-weight-medium">{{ updatedAt }}</div>
        </div>
      </div>
    </div>
  </v-card>
</template>

<style scoped>
.current-weather {
  position: relative;
  overflow: hidden;
  color: #fff;
  box-shadow: 0 18px 40px -18px rgba(31, 41, 55, 0.45);
}
.hero-default,
.hero-sunny {
  background: linear-gradient(135deg, #f59e0b 0%, #ef4444 60%, #ec4899 100%);
}
.hero-cloudy {
  background: linear-gradient(135deg, #64748b 0%, #4f8cff 60%, #6366f1 100%);
}
.hero-fog {
  background: linear-gradient(135deg, #94a3b8 0%, #64748b 60%, #475569 100%);
}
.hero-rain {
  background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 60%, #06b6d4 100%);
}
.hero-shower {
  background: linear-gradient(135deg, #0e7490 0%, #0284c7 60%, #6366f1 100%);
}
.hero-snow {
  background: linear-gradient(135deg, #93c5fd 0%, #c4b5fd 60%, #e0e7ff 100%);
  color: #1e293b !important;
}
.hero-storm {
  background: linear-gradient(135deg, #312e81 0%, #5b21b6 60%, #1e293b 100%);
}

.weather-icon {
  filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.3));
  animation: bob 5s ease-in-out infinite;
}
@keyframes bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

.temp-display {
  font-size: 4.5rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
  text-shadow: 0 4px 18px rgba(0, 0, 0, 0.15);
}
.degree {
  font-size: 1.75rem;
  font-weight: 500;
  margin-left: 4px;
  vertical-align: super;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 12px;
}
.stat {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 12px;
  backdrop-filter: blur(8px);
}

.weather-orbs {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  border-radius: inherit;
}
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.35;
  background: #fff;
}
.orb-1 {
  width: 220px;
  height: 220px;
  top: -80px;
  right: -60px;
}
.orb-2 {
  width: 180px;
  height: 180px;
  bottom: -90px;
  left: -50px;
  opacity: 0.22;
}
.z-1 {
  position: relative;
  z-index: 1;
}
</style>
