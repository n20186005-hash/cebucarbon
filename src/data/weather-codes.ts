export type WeatherWetness = 'dry' | 'light' | 'wet';

export type WeatherLabel = {
  icon: string;
  ceb: string;
  fil: string;
  en: string;
  wetness: WeatherWetness;
};

const labels: Record<number, WeatherLabel> = {
  0: { icon: '☀', ceb: 'Tin-aw', fil: 'Maaliwalas', en: 'Clear', wetness: 'dry' },
  1: { icon: '🌤', ceb: 'Hapit tin-aw', fil: 'Halos maaliwalas', en: 'Mainly clear', wetness: 'dry' },
  2: { icon: '⛅', ceb: 'Medyo madag-umon', fil: 'Bahagyang maulap', en: 'Partly cloudy', wetness: 'dry' },
  3: { icon: '☁', ceb: 'Madag-umon', fil: 'Maulap', en: 'Cloudy', wetness: 'dry' },
  45: { icon: '🌫', ceb: 'Gabon', fil: 'Hamog', en: 'Fog', wetness: 'dry' },
  48: { icon: '🌫', ceb: 'Gabon nga may yelo', fil: 'Makapal na hamog', en: 'Rime fog', wetness: 'dry' },
  51: { icon: '🌦', ceb: 'Gamay nga ambon', fil: 'Magaan na ambon', en: 'Light drizzle', wetness: 'light' },
  53: { icon: '🌦', ceb: 'Ambon', fil: 'Ambon', en: 'Drizzle', wetness: 'light' },
  55: { icon: '🌦', ceb: 'Dasok nga ambon', fil: 'Makapal na ambon', en: 'Dense drizzle', wetness: 'light' },
  56: { icon: '🌧', ceb: 'Ambon nga bugnaw', fil: 'Malamig na ambon', en: 'Light freezing drizzle', wetness: 'light' },
  57: { icon: '🌧', ceb: 'Dasok nga ambon nga bugnaw', fil: 'Makapal na malamig na ambon', en: 'Dense freezing drizzle', wetness: 'light' },
  61: { icon: '🌧', ceb: 'Gamay nga ulan', fil: 'Magaan na ulan', en: 'Light rain', wetness: 'light' },
  63: { icon: '🌧', ceb: 'Ulan', fil: 'Ulan', en: 'Rain', wetness: 'wet' },
  65: { icon: '🌧', ceb: 'Kusog nga ulan', fil: 'Malakas na ulan', en: 'Heavy rain', wetness: 'wet' },
  66: { icon: '🌧', ceb: 'Ulan nga bugnaw', fil: 'Malamig na ulan', en: 'Light freezing rain', wetness: 'light' },
  67: { icon: '🌧', ceb: 'Kusog nga ulan nga bugnaw', fil: 'Malakas na malamig na ulan', en: 'Heavy freezing rain', wetness: 'wet' },
  71: { icon: '🌨', ceb: 'Gamay nga niyebe', fil: 'Magaan na niyebe', en: 'Light snow', wetness: 'light' },
  73: { icon: '🌨', ceb: 'Niyebe', fil: 'Niyebe', en: 'Snow', wetness: 'light' },
  75: { icon: '❄', ceb: 'Kusog nga niyebe', fil: 'Malakas na niyebe', en: 'Heavy snow', wetness: 'wet' },
  77: { icon: '🌨', ceb: 'Gagmay nga niyebe', fil: 'Mga butil ng niyebe', en: 'Snow grains', wetness: 'light' },
  80: { icon: '🌦', ceb: 'Ulan-ulan', fil: 'Paminsan-minsang ulan', en: 'Light showers', wetness: 'light' },
  81: { icon: '🌧', ceb: 'Kanunay nga ulan-ulan', fil: 'Madalas na pag-ulan', en: 'Showers', wetness: 'wet' },
  82: { icon: '⛈', ceb: 'Kusog nga ulan-ulan', fil: 'Malakas na pag-ulan', en: 'Heavy showers', wetness: 'wet' },
  85: { icon: '🌨', ceb: 'Ulan-ulan nga niyebe', fil: 'Paminsan-minsang niyebe', en: 'Light snow showers', wetness: 'light' },
  86: { icon: '❄', ceb: 'Kusog nga niyebe-ulan', fil: 'Malakas na niyebe', en: 'Heavy snow showers', wetness: 'wet' },
  95: { icon: '⛈', ceb: 'Thunderstorm', fil: 'Thunderstorm', en: 'Thunderstorm', wetness: 'wet' },
  96: { icon: '⛈', ceb: 'Thunderstorm nga may yelo', fil: 'Thunderstorm na may yelo', en: 'Thunderstorm with hail', wetness: 'wet' },
  99: { icon: '⛈', ceb: 'Kusog nga thunderstorm nga may yelo', fil: 'Malakas na thunderstorm na may yelo', en: 'Severe thunderstorm with hail', wetness: 'wet' },
};

export function weatherLabel(code: number): WeatherLabel {
  return labels[code] ?? { icon: '☁', ceb: 'Madag-umon', fil: 'Maulap', en: 'Cloudy', wetness: 'dry' };
}

/** Serialised into the page so the visitor-side refresh uses the same wording. */
export function weatherLabelMap(): Record<string, WeatherLabel> {
  return Object.fromEntries(Object.entries(labels).map(([code, label]) => [code, label]));
}
