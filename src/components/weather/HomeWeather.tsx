import React from "react";
import { View, Text, Image, FlatList } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootState } from "../../redux/store";
import { GetCurrentTime } from "../../hooks/getCurrentTime";
import AppText from "../apptext";
import { HourlyForecast } from "./HourlyForecast";

import {
  Thermometer,
  Wind,
  Droplets,
  Cloud,
  MousePointer2,
  Calendar,
} from "lucide-react-native";
import { waiters, dayForecast } from "../../constants/data";
import { DailyForecast } from "./DailyForecast";

export function HomeWeather() {
  const TbilisiWeather = useSelector(
    (state: RootState) => state.weather.TbilisiWeather,
  );

  const currentWeekDay = useSelector(
    (state: RootState) => state.weather.currentWeekDay,
  );

  const currentFormat = useSelector(
    (state: RootState) => state.weather.currentFormat,
  );

  if (!TbilisiWeather) return null;

  const isMetric = currentFormat.Speed === "kph";

  return (
    <SafeAreaView
      style={{ zIndex: 1, margin: 0, padding: 0, flex: 1 }}
      className="relative w-full" 
    >
      <View className="absolute top-2 left-2">
        <GetCurrentTime />
      </View>

      <View className="items-center">
        <View className="flex-row items-center">
          <AppText className="text-4xl font-light text-white">
            {TbilisiWeather.location.name}
          </AppText>
        </View>
      </View>
      {/* <View>{loading ?? <AppText>loading....</AppText>}</View> */}
      <View className="items-center mb-14 mt-2 leading-0">
        <AppText className="font-light text-8xl text-white">
          {Math.floor(TbilisiWeather.current.temp_c)}
        </AppText>
        <AppText className="text-2xl font-semibold text-cyan-300">
          {TbilisiWeather.current.condition.text}
        </AppText>
        <AppText className="text-2xl text-white">{`H:${Math.floor(TbilisiWeather.current.temp_c)}° L:${Math.floor(TbilisiWeather.current.feelslike_c - 5)}°`}</AppText>
      </View>
    </SafeAreaView>
  );
}
