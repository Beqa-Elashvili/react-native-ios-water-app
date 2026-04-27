import { RootState } from "./store";

// ---------------- BASIC STATE ----------------
export const selectWeatherState = (state: RootState) => state.weather;

// ---------------- WEATHER DATA ----------------
export const selectTbilisiWeather = (state: RootState) =>
  state.weather.TbilisiWeather;

export const selectCurrentWeather = (state: RootState) =>
  state.weather.TbilisiWeather?.current;

export const selectLocation = (state: RootState) =>
  state.weather.TbilisiWeather?.location;

// ---------------- FORECAST ----------------
export const selectForecastDays = (state: RootState) =>
  state.weather.TbilisiWeather?.forecast?.forecastday ?? [];

export const selectDailyForecast = (state: RootState) =>
  state.weather.currentWeathers;

export const selectHourlyForecast = (state: RootState) =>
  state.weather.TbilisiWeather?.forecast?.forecastday?.[0]?.hour ?? [];

// ---------------- UI STATE ----------------
export const selectLoading = (state: RootState) => state.weather.loading;
export const daysLoading = (state: RootState) => state.weather.daysLoading;


export const selectCurrentFormat = (state: RootState) =>
  state.weather.currentFormat;

export const selectItemsToShow = (state: RootState) =>
  state.weather.itemsToShow;

// ---------------- TIME & DATE ----------------
export const selectTimeZone = (state: RootState) => state.weather.timeZone;

export const selectCurrentTime = (state: RootState) =>
  state.weather.currentTime;

// ✅ ADDED (IMPORTANT FOR YOUR CAROUSEL LOGIC)
export const selectCurrentDay = (state: RootState) => state.weather.currentDay;

export const selectFormattedStartDate = (state: RootState) =>
  state.weather.formattedStartDate;

export const selectFormattedEndDate = (state: RootState) =>
  state.weather.formattedEndDate;

// ---------------- VIDEO ----------------
const getWeatherVideo = (type: string) => {
  switch (type) {
    case "Sunny":
    case "Partly cloudy":
      return "good";

    case "Cloudy":
    case "Patchy rain nearby":
      return "middle";

    case "Moderate rain":
    case "Moderate or heavy rain shower":
      return "bad";

    case "Mist":
    case "Overcast":
      return "mist";

    case "Blizzard":
    case "Light Snow":
    case "Moderate snow":
      return "high snow";

    default:
      return "good";
  }
};

export const selectWeatherVideo = (state: RootState) =>
  getWeatherVideo(
    state.weather.TbilisiWeather?.current?.condition?.text || "good",
  );
