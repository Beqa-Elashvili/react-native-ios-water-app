import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { selectTbilisiWeather } from ".././redux/weatherSelector";

export function useGetWeatherByHours() {
  const TbilisiWeather = useSelector(selectTbilisiWeather);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  // 🕐 current hour (React Native safe)
  const currentHour = useMemo(() => new Date().getHours(), []);

  const forecastDays = TbilisiWeather?.forecast?.forecastday || [];

  // 🔥 flatten all hours from all days
  const allHours = useMemo(() => {
    if (!forecastDays.length) return [];

    const hours: any[] = [];

    forecastDays.forEach((day: any) => {
      if (day?.hour?.length) {
        hours.push(...day.hour);
      }
    });

    return hours;
  }, [forecastDays]);

  // 🔥 find first matching hour index
  const startIndex = useMemo(() => {
    return allHours.findIndex((h: any) => {
      const hour = new Date(h.time).getHours();
      return hour >= currentHour;
    });
  }, [allHours, currentHour]);

  // 🔥 get next 18 hours
  const hoursToShow = useMemo(() => {
    if (!allHours.length) return [];

    const index = startIndex === -1 ? 0 : startIndex;

    return allHours.slice(index, index + 18);
  }, [allHours, startIndex]);

  return {
    hoursToShow,
    activeSlideIndex,
    setActiveSlideIndex,
  };
}
