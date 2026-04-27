import React from "react";
import { View } from "react-native";
import { useSelector } from "react-redux";
import { selectTbilisiWeather } from "../redux/weatherSelector";
import { Compass } from "lucide-react-native";
import AppText from "./apptext";

export const WindCard = () => {
  const weather = useSelector(selectTbilisiWeather);

  if (!weather) return null;

  const { wind_kph, wind_dir, gust_kph } = weather.current;

  return (
    <View className="bg-bgprimary p-4 rounded-2xl">
      <AppText className="text-secondary text-sm mb-3">Tbilisi • WIND</AppText>

      <View className="flex-row items-center justify-between">
        {/* Compass */}
        <View className="relative items-center justify-center">
          <Compass size={80} color="#94a3b8" />
          <View className="absolute items-center justify-center">
            <AppText className="text-white text-lg font-bold">
              {Math.round(wind_kph)}
            </AppText>
            <AppText className="text-secondary text-xs">km/h</AppText>
          </View>
        </View>

        {/* Wind Info */}
        <View className="gap-2">
          <AppText className="text-white text-base">
            Direction: {wind_dir}
          </AppText>
          <AppText className="text-white text-base">
            Gusts: {Math.round(gust_kph)} km/h
          </AppText>
        </View>
      </View>
    </View>
  );
};
