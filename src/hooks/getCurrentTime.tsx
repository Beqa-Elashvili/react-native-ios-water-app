import React, { useEffect } from "react";
import { Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { setCurrentTime } from "../redux/weatherSlice";

export function GetCurrentTime() {
  const dispatch = useDispatch();
  const timeZone = useSelector((state: RootState) => state.weather.timeZone);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      // ✅ SAFE timezone formatting
      const formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: timeZone || undefined,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });

      const parts = formatter.formatToParts(now);

      const hours = parts.find((p) => p.type === "hour")?.value;
      const minutes = parts.find((p) => p.type === "minute")?.value;
      const seconds = parts.find((p) => p.type === "second")?.value;

      const formatted = `${hours}:${minutes}:${seconds}`;

      dispatch(setCurrentTime(formatted));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, [timeZone]);

  const currentTime = useSelector(
    (state: RootState) => state.weather.currentTime,
  );

  return <Text>{currentTime}</Text>;
}
