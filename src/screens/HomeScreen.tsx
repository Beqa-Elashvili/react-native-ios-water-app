import React, { useEffect } from "react";
import { View, FlatList, Image, StyleSheet, ScrollView } from "react-native";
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
  daysLoading,
} from "../redux/weatherSelector";

import { AppDispatch, RootState } from "../redux/store";
import { HomeWeather } from "../components/weather/HomeWeather";
import { HourlyForecast } from "../components/weather/HourlyForecast";
import { DailyForecast } from "../components/weather/DailyForecast";
import { MapContent } from "../components/MapContent";
import { WindCard } from "../components/WindCard";
import { SuggestCard } from "../components/suggestCard";

export default function HomeScreen() {
  const dispatch = useDispatch<AppDispatch>();

  const weather = useSelector(selectTbilisiWeather);
  const loading = useSelector(selectLoading);
  const dayLoading = useSelector(daysLoading);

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

  if (loading || dayLoading) {
    return <View className="bg-blue-700 h-screen"></View>;
  }

  return (
    <SafeAreaView className="flex-1 relative">
      <VideoView
        style={StyleSheet.absoluteFill}
        player={player}
        contentFit="cover"
      />
      <LinearGradient
        colors={["transparent", "#436ab7", "rgba(37,99,235,0.6)"]}
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          left: 0,
          right: 0,
          height: "100%",
          zIndex: 0,
        }}
        pointerEvents="none"
      />
      <FlatList
        data={[{ key: "content" }]}
        keyExtractor={(item) => item.key}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          alignItems: "center",
          width: "100%",
          paddingHorizontal: 12,
          paddingBottom: 40,
        }}
        renderItem={() => (
          <View style={{ alignContent: "center", gap: 20 }}>
            <HomeWeather />
            <HourlyForecast />
            <DailyForecast />
            {/* <MapContent /> */}
            <SuggestCard />
            <WindCard />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
