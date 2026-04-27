import React from "react";
import { View } from "react-native";
import { useSelector } from "react-redux";
import { selectTbilisiWeather } from "../redux/weatherSelector";
import AppText from "./apptext";
import { Thermometer } from "lucide-react-native";

export const SuggestCard = () => {
  const weather = useSelector(selectTbilisiWeather);

  if (!weather) return null;

  const { feelslike_c, temp_c } = weather.current;

  return (
    <View className="flex-row items-center justify-between gap-4">
      <View className="bg-bgprimary rounded-2xl p-4">
        <View className="flex-row items-center gap-2">
          <Thermometer size={16} color={"#94a3b8"} />
          <AppText className="text-secondary font-semibold text-sm">
            FEELS LIKE
          </AppText>
        </View>
        <AppText className="text-white text-3xl font-semibold">
          {Math.round(feelslike_c)}°
        </AppText>
        <AppText className="text-2xl text-cyan-400 font-semibold">
          Actual: {Math.round(feelslike_c)}°
        </AppText>
        <AppText className="text-secondary text-xs mt-1">
          Actual: {Math.round(temp_c)}°C
        </AppText>
      </View>
      <View className="bg-bgprimary  rounded-2xl">
        <AppText className="text-secondary text-sm mb-2">FEELS LIKE</AppText>

        <AppText className="text-white text-3xl font-bold">
          {Math.round(feelslike_c)}°C
        </AppText>

        <AppText className="text-secondary text-xs mt-1">
          Actual: {Math.round(temp_c)}°C
        </AppText>
      </View>
    </View>
  );
};
