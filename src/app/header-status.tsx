import { JapanClock } from "@/app/japan-clock";
import { WeatherIcon } from "@/app/weather-icon";
import { getShigaWeather } from "@/lib/weather";

export async function HeaderStatus() {
  const weather = await getShigaWeather();

  return (
    <div className="border-b border-zinc-200 bg-white/90 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <JapanClock />
          {weather ? (
            <p className="flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300">
              <span className="text-xs text-zinc-500">滋賀</span>
              <WeatherIcon
                code={weather.currentWeatherCode}
                label={weather.currentWeather}
              />
              <span className="font-medium tabular-nums">
                {Math.round(weather.currentTemp)}℃
              </span>
            </p>
          ) : (
            <p className="text-xs text-zinc-500">天気を取得できませんでした</p>
          )}
        </div>
        {weather ? (
          <ul className="grid grid-cols-3 gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            {weather.days.map((day) => (
              <li
                key={day.date}
                className="flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <span>{day.label}</span>
                <WeatherIcon
                  code={day.weatherCode}
                  label={day.weather}
                  className="h-4 w-4"
                />
                <span className="tabular-nums">
                  {Math.round(day.maxTemp)}/{Math.round(day.minTemp)}℃
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
