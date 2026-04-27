import React, { useRef } from "react";
import { View, FlatList, Image } from "react-native";
import { useSelector } from "react-redux";
import { useGetWeatherByHours } from "../../hooks/useGetWeatherByHours";
import {
  selectCurrentFormat,
  selectItemsToShow,
} from "../../redux/weatherSelector";

import AppText from "../apptext";
import { RootState } from "../../redux/store";

export function HourlyForecast() {
  const { hoursToShow, activeSlideIndex, setActiveSlideIndex } =
    useGetWeatherByHours();

  const TbilisiWeather = useSelector(
    (state: RootState) => state.weather.TbilisiWeather,
  );

  const currentFormat = useSelector(selectCurrentFormat);
  const itemsToShow = useSelector(selectItemsToShow);

  const flatListRef = useRef<FlatList>(null);

  let summary = "";

  if (TbilisiWeather !== null) {
    summary = `Currently it feels like ${Math.round(
      TbilisiWeather?.current?.feelslike_c,
    )}°C with ${TbilisiWeather?.current?.humidity}% humidity and light ${TbilisiWeather.current.wind_dir} winds at ${TbilisiWeather.current.wind_kph} kph. UV index is ${TbilisiWeather.current.uv} and visibility reaches ${TbilisiWeather.current.vis_km} km under clear conditions.`;
  }

  return (
    <View className="z-10 rounded-xl py-2 bg-bgprimary w-full">
      <AppText className="p-2 text-lg text-white">{summary}</AppText>
      <View className="h-px mx-2 bg-blue-800/50  my-2" />
      <FlatList
        ref={flatListRef}
        data={hoursToShow}
        horizontal
        keyExtractor={(item, index) => item.time + index}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 14, gap: 12 }}
        initialScrollIndex={activeSlideIndex}
        renderItem={({ item, index }) => (
          <View className="items-center mx-2 rounded-xl">
            <AppText className="text-lg">
              {index === 0 ? "now" : `${item.time.split(" ")[1].split(":")[0]}`}
            </AppText>

            <Image
              source={{ uri: `https:${item.condition.icon}` }}
              className="w-10 h-10 my-2"
              resizeMode="contain"
            />

            <AppText className="text-white text-2xl">
              {Math.floor(item.temp_c)}°
            </AppText>
          </View>
        )}
      />
    </View>
  );
}
