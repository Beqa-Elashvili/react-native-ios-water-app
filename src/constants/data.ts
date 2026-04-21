import { TWaiters, TDayForecast } from "../types/types";

export const waiters: TWaiters[] = [
  { hour: 0, icon: require("../assets/rain.png"), gradus: 14 },
  { hour: 1, icon: require("../assets/cloudy.png"), gradus: 14 },
  { hour: 2, icon: require("../assets/drizzle-noght.png"), gradus: 13 },
  { hour: 3, icon: require("../assets/clear-night.png"), gradus: 13 },
  { hour: 4, icon: require("../assets/fog.png"), gradus: 12 },
  { hour: 5, icon: require("../assets/freezing-rain.png"), gradus: 12 },
  { hour: 6, icon: require("../assets/haze.png"), gradus: 13 },
  { hour: 7, icon: require("../assets/heavy-rain.png"), gradus: 14 },
  { hour: 8, icon: require("../assets/heavy-snow.png"), gradus: 16 },
  { hour: 9, icon: require("../assets/sunrise.png"), gradus: 18 },
  { hour: 10, icon: require("../assets/thunderstorm.png"), gradus: 20 },
  { hour: 11, icon: require("../assets/windy-breezy.png"), gradus: 22 },
  { hour: 12, icon: require("../assets/windy-breezy.png"), gradus: 24 },
  { hour: 13, icon: require("../assets/windy-breezy.png"), gradus: 25 },
  { hour: 14, icon: require("../assets/windy-breezy.png"), gradus: 26 },
  { hour: 15, icon: require("../assets/windy-breezy.png"), gradus: 26 },
  { hour: 16, icon: require("../assets/sunset.png"), gradus: 25 },
  { hour: 17, icon: require("../assets/clear-night.png"), gradus: 23 },
  { hour: 18, icon: require("../assets/clear-night.png"), gradus: 21 },
  { hour: 19, icon: require("../assets/clear-night.png"), gradus: 19 },
  { hour: 20, icon: require("../assets/clear-night.png"), gradus: 18 },
  { hour: 21, icon: require("../assets/clear-night.png"), gradus: 17 },
  { hour: 22, icon: require("../assets/clear-night.png"), gradus: 16 },
  { hour: 23, icon: require("../assets/clear-night.png"), gradus: 15 },
];

export const dayForecast: TDayForecast[] = [
  {
    day: "today",
    icon: require("../assets/rain.png"),
    min: 15,
    max: 26,
  },
  {
    day: "friday",
    icon: require("../assets/cloudy.png"),
    min: 16,
    max: 27,
  },
  {
    day: "saturday",
    icon: require("../assets/clear-mostly-clear.png"),
    min: 14,
    max: 28,
  },
  {
    day: "sunday",
    icon: require("../assets/windy-breezy.png"),
    min: 13,
    max: 25,
  },
  {
    day: "monday",
    icon: require("../assets/clear-mostly-clear.png"),
    min: 12,
    max: 24,
  },
  {
    day: "tuesday",
    icon: require("../assets/haze.png"),
    min: 11,
    max: 23,
  },
  {
    day: "wednesday",
    icon: require("../assets/fog.png"),
    min: 10,
    max: 22,
  },
];
