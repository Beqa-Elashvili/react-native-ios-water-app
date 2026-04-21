import React, { useEffect } from "react";
import { View, FlatList, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MousePointer2, Calendar } from "lucide-react-native";
import AppText from "../components/apptext";
import { waiters, dayForecast } from "../constants/data";
import { VideoView, useVideoPlayer } from "expo-video";
import { LinearGradient } from "expo-linear-gradient";

import { useDispatch, useSelector } from "react-redux";
import { fetchTbilisiWeather } from "../redux/weatherSlice";

import {
  selectTbilisiWeather,
  selectHourlyForecast,
  selectForecastDays,
  selectLoading,
} from "../redux/weatherSelector";

import { AppDispatch, RootState } from "../redux/store";
import { HomeWeather } from "../components/weather/HomeWeather";
import { HourlyForecast } from "../components/weather/HourlyForecast";
import { DailyForecast } from "../components/weather/DailyForecast";

export default function HomeScreen() {
  const dispatch = useDispatch<AppDispatch>();

  const weather = useSelector(selectTbilisiWeather);
  const loading = useSelector(selectLoading);

  useEffect(() => {
    dispatch(fetchTbilisiWeather());
  }, []);

  const player = useVideoPlayer(
    "https://raw.githubusercontent.com/Beqa-Elashvili/Weather_App/main/public/videos/good%20weather.mp4",
    (player) => {
      player.loop = true;
      player.muted = true;
      player.play();
    },
  );
  console.log(weather);

  return (
    <SafeAreaView className="flex-1 relative">
      <VideoView
        style={StyleSheet.absoluteFill}
        player={player}
        contentFit="cover"
      />

      <HomeWeather />
      <DailyForecast />

      <HourlyForecast />
      {/* <LinearGradient
        colors={["transparent", "#436ab7", "rgba(37,99,235,0.6)"]}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "90%",
          zIndex: 0,
        }}
        pointerEvents="none"
      /> */}

      <FlatList
        renderItem={null}
        data={[]}
        keyExtractor={() => "main"}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          paddingVertical: 40,
          paddingHorizontal: 20,
        }}
        ListHeaderComponent={() => (
          <>
            <View className="items-center">
              <View className="flex-row items-center">
                <MousePointer2 size={22} fill={"#ffffff"} color="#fff" />
                <AppText className="text-xl font-medium text-white ml-2">
                  Home
                </AppText>
              </View>

              <AppText className="text-4xl text-white mt-2">Georgia</AppText>
            </View>
            <View>{loading ?? <AppText>loading....</AppText>}</View>
            <View className="items-center mt-2">
              <AppText className="text-8xl text-white">15°</AppText>
              <AppText className="text-2xl font-semibold text-cyan-300 mt-2">
                Feels Like 11°
              </AppText>
              <AppText className="text-2xl text-white">H:15° L:8°</AppText>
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
