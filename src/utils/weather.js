export function weatherCodeToText(code) {
  const map = {
    0: "Céu limpo",
    1: "Pouco nublado",
    2: "Parcialmente nublado",
    3: "Encoberto",
    45: "Nevoeiro",
    48: "Nevoeiro gelado",
    51: "Chuvisco fraco",
    53: "Chuvisco",
    55: "Chuvisco forte",
    61: "Chuva fraca",
    63: "Chuva",
    65: "Chuva forte",
    71: "Neve",
    80: "Aguaceiros",
    95: "Trovoada",
  };

  return map[code] || "Desconhecido";
}

export function weatherCodeToIcon(code) {
  const map = {
    0: "mdi-weather-sunny",
    1: "mdi-weather-partly-cloudy",
    2: "mdi-weather-partly-cloudy",
    3: "mdi-weather-cloudy",
    45: "mdi-weather-fog",
    48: "mdi-weather-fog",
    51: "mdi-sun-wireless-outline",
    53: "mdi-sun-wireless-outline",
    55: "mdi-weather-pouring",
    61: "mdi-weather-rainy",
    63: "mdi-weather-rainy",
    65: "mdi-weather-pouring",
    71: "mdi-weather-snowy",
    80: "mdi-weather-rainy",
    95: "mdi-weather-lightning",
  };

  return map[code] || "mdi-sun-wireless-outline";
}
