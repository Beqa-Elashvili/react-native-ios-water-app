import React from "react";
import { View, Text, Image, FlatList } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootState } from "../../redux/store";
import { GetCurrentTime } from "../../hooks/getCurrentTime";
import AppText from "../apptext";

import {
  Thermometer,
  Wind,
  Droplets,
  Cloud,
  MousePointer2,
  Calendar,
} from "lucide-react-native";
import { waiters, dayForecast } from "../../constants/data";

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
      className="flex-1 relative"
    >
      <View className="absolute top-2 left-2">
        <GetCurrentTime />
      </View>

      <FlatList
        renderItem={null}
        data={[]}
        keyExtractor={() => "main"}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          // paddingVertical: 2,
          paddingHorizontal: 20,
        }}
        ListHeaderComponent={() => (
          <>
            <View className="items-center">
              <View className="flex-row items-center">
                <AppText className="text-4xl font-light text-white">
                  {TbilisiWeather.location.name}
                </AppText>
              </View>
            </View>
            {/* <View>{loading ?? <AppText>loading....</AppText>}</View> */}
            <View className="items-center mt-2 leading-0">
              <AppText className="font-light text-8xl text-white">
                {Math.floor(TbilisiWeather.current.temp_c)}
              </AppText>
              <AppText className="text-2xl font-semibold text-cyan-300">
                {TbilisiWeather.current.condition.text}
              </AppText>
              <AppText className="text-2xl text-white">{`H:${Math.floor(TbilisiWeather.current.temp_c)}° L:${Math.floor(TbilisiWeather.current.feelslike_c - 5)}°`}</AppText>
            </View>

            {/* HOURLY FORECAST */}
            <View className="mt-6 rounded-xl py-2 bg-blue-600/70 w-full">
              <AppText className="p-2 text-lg text-white">
                Partly cloudy conditions expected around 19:00. The lowest feels
                like temperature will be 5° around 23:00.
              </AppText>

              <View className="h-px bg-gray-100/20 w-full my-2" />

              <FlatList
                data={waiters}
                horizontal
                keyExtractor={(item) => item.hour.toString()}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 10, gap: 12 }}
                renderItem={({ item, index }) => (
                  <View className="items-center mx-2 rounded-xl">
                    <AppText className="text-lg">
                      {index === 0 ? "now" : `${item.hour}`}
                    </AppText>

                    <Image
                      source={item.icon}
                      className="w-8 h-8 my-2"
                      resizeMode="contain"
                    />

                    <AppText className="text-white text-2xl">
                      {item.gradus}°
                    </AppText>
                  </View>
                )}
              />
            </View>

            {/* 10 DAY FORECAST */}
            <View className="mt-6 rounded-xl p-4 bg-blue-600/70 ">
              <View className="flex-row gap-2 items-center">
                <Calendar size={20} color={"#ffffff"} />
                <AppText className="text-white/50 font-semibold">
                  10-DAY FORECAST
                </AppText>
              </View>
              <View className="h-px bg-gray-100/20 w-full my-4" />
              <FlatList
                data={dayForecast}
                keyExtractor={(item) => item.day}
                scrollEnabled={false}
                style={{ gap: 12 }}
                renderItem={({ item, index }) => (
                  <View>
                    <View className="flex-row w-full justify-between items-center rounded-xl">
                      <AppText className="text-white w-16  text-xl font-semibold">
                        {index === 0
                          ? item.day.charAt(0).toUpperCase() + item.day.slice(1)
                          : item.day.slice(0, 3).toUpperCase()}
                      </AppText>

                      <Image
                        source={item.icon}
                        className="w-8 h-8"
                        resizeMode="contain"
                      />

                      <View className="flex-row w-1/2 items-center justify-end gap-2">
                        <AppText className="text-blue-300 text-xl font-semibold">
                          {item.min}°
                        </AppText>

                        <View className="h-1.5 w-2/3 bg-slate-900/10 rounded-full">
                          <View
                            className="h-1.5 bg-blue-400 rounded-full"
                            style={{
                              width: `${((item.max - item.min) / 40) * 100}%`,
                              marginLeft: `${(item.min / 40) * 100}%`,
                            }}
                          />
                        </View>
                        <AppText className="text-white text-xl font-semibold">
                          {item.max}°
                        </AppText>
                      </View>
                    </View>
                    {index !== dayForecast.length - 1 && (
                      <View className="h-px bg-gray-100/20 w-full mt-4" />
                    )}
                  </View>
                )}
              />
            </View>
          </>
        )}
      />
    </SafeAreaView>
  );
}
