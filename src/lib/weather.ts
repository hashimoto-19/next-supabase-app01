const SHIGA_OTSU = {
  latitude: 35.0045,
  longitude: 135.8686,
};

const WEATHER_LABELS: Record<number, string> = {
  0: "快晴",
  1: "晴れ",
  2: "晴れ時々曇り",
  3: "曇り",
  45: "霧",
  48: "霧",
  51: "小雨",
  53: "雨",
  55: "強い霧雨",
  56: "みぞれ",
  57: "みぞれ",
  61: "小雨",
  63: "雨",
  65: "大雨",
  66: "みぞれ",
  67: "みぞれ",
  71: "小雪",
  73: "雪",
  75: "大雪",
  77: "霧雪",
  80: "にわか雨",
  81: "にわか雨",
  82: "激しいにわか雨",
  85: "にわか雪",
  86: "にわか雪",
  95: "雷雨",
  96: "雷雨",
  99: "雷雨",
};

export type DailyForecast = {
  date: string;
  label: string;
  weather: string;
  weatherCode: number;
  maxTemp: number;
  minTemp: number;
  rainChance: number;
};

export type ShigaWeather = {
  place: string;
  currentTemp: number;
  currentWeather: string;
  currentWeatherCode: number;
  humidity: number;
  days: DailyForecast[];
};

type OpenMeteoResponse = {
  current?: {
    temperature_2m?: number;
    weather_code?: number;
    relative_humidity_2m?: number;
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_probability_max?: number[];
  };
};

export function weatherLabel(code: number) {
  return WEATHER_LABELS[code] ?? "天気不明";
}

function dayLabel(date: string, index: number) {
  if (index === 0) {
    return "今日";
  }

  if (index === 1) {
    return "明日";
  }

  if (index === 2) {
    return "明後日";
  }

  return date;
}

const CACHE_VERSION = 2;

let cachedWeather: {
  version: number;
  expiresAt: number;
  value: ShigaWeather | null;
} | null = null;

export async function getShigaWeather(): Promise<ShigaWeather | null> {
  if (
    cachedWeather &&
    cachedWeather.version === CACHE_VERSION &&
    cachedWeather.expiresAt > Date.now()
  ) {
    return cachedWeather.value;
  }

  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(SHIGA_OTSU.latitude));
  url.searchParams.set("longitude", String(SHIGA_OTSU.longitude));
  url.searchParams.set(
    "current",
    "temperature_2m,weather_code,relative_humidity_2m",
  );
  url.searchParams.set(
    "daily",
    "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
  );
  url.searchParams.set("timezone", "Asia/Tokyo");
  url.searchParams.set("forecast_days", "3");

  try {
    const response = await fetch(url, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(4000),
    });

    if (!response.ok) {
      cachedWeather = {
        version: CACHE_VERSION,
        expiresAt: Date.now() + 60_000,
        value: null,
      };
      return null;
    }

    const data = (await response.json()) as OpenMeteoResponse;
    const current = data.current;
    const daily = data.daily;

    if (
      current?.temperature_2m == null ||
      current.weather_code == null ||
      current.relative_humidity_2m == null ||
      !daily?.time ||
      !daily.weather_code ||
      !daily.temperature_2m_max ||
      !daily.temperature_2m_min ||
      !daily.precipitation_probability_max
    ) {
      cachedWeather = {
        version: CACHE_VERSION,
        expiresAt: Date.now() + 60_000,
        value: null,
      };
      return null;
    }

    const value = {
      place: "滋賀県（大津）",
      currentTemp: current.temperature_2m,
      currentWeather: weatherLabel(current.weather_code),
      currentWeatherCode: current.weather_code,
      humidity: current.relative_humidity_2m,
      days: daily.time.map((date, index) => {
        const weatherCode = daily.weather_code?.[index] ?? -1;

        return {
          date,
          label: dayLabel(date, index),
          weather: weatherLabel(weatherCode),
          weatherCode,
          maxTemp: daily.temperature_2m_max?.[index] ?? 0,
          minTemp: daily.temperature_2m_min?.[index] ?? 0,
          rainChance: daily.precipitation_probability_max?.[index] ?? 0,
        };
      }),
    };

    cachedWeather = {
      version: CACHE_VERSION,
      expiresAt: Date.now() + 30 * 60_000,
      value,
    };
    return value;
  } catch {
    cachedWeather = {
      version: CACHE_VERSION,
      expiresAt: Date.now() + 60_000,
      value: null,
    };
    return null;
  }
}
