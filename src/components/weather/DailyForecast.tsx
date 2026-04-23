import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from "react-native";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../redux/store";

import { useGetIcons } from "../../hooks/useGetIcons";

import { fetchDaysWithRange, setCurrentDay } from "../../redux/weatherSlice";
import { Calendar } from "lucide-react-native";
import AppText from "../apptext";

const { width } = Dimensions.get("window");

export function DailyForecast() {
  const { getIcons } = useGetIcons();
  const dispatch = useDispatch();

  const {
    currentWeathers,
    currentFormat,
    currentDay,
    loading,
    formattedStartDate,
    formattedEndDate,
  } = useSelector((state: RootState) => state.weather);

  const [activeIndex, setActiveIndex] = useState(0);
  const [rotate, setRotate] = useState(false);

  const formattedCurrentDay = new Date(currentDay).toLocaleDateString("en-GB", {
    weekday: "long",
  });

  // ---------------- REFRESH RANGE (FIXED) ----------------
  // const handleCorrectionDate = () => {
  //   setRotate(!rotate);
  //   setActiveIndex(0);

  //   dispatch(
  //     fetchDaysWithRange({
  //       baseDate: currentDay,
  //       unit: currentFormat.Speed === "kph" ? "metric" : "us",
  //     }) as any,
  //   );
  // };
  useEffect(() => {
    dispatch(
      fetchDaysWithRange({
        baseDate: currentDay,
        unit: currentFormat.Speed === "kph" ? "metric" : "us",
      }) as any,
    );
  }, []);

  // ---------------- LOADING ----------------
  // if (loading) {
  //   return (
  //     <View
  //       style={{
  //         height: 150,
  //         justifyContent: "center",
  //         alignItems: "center",
  //       }}
  //     >
  //       <ActivityIndicator size="large" color="#15719f" />
  //       <Text style={{ marginTop: 10, color: "#15719f" }}>
  //         Loading weather...
  //       </Text>
  //     </View>
  //   );
  // }

  return (
    <View className="mt-20 z-10 rounded-xl  p-4 bg-blue-600/70 ">
      <View className="flex-row gap-2 items-center">
        <Calendar size={20} color={"#ffffff"} />
        <AppText className="text-white/50 font-semibold">
          10-DAY FORECAST
        </AppText>
      </View>
      <View className="h-px bg-gray-100/20 w-full my-4" />
      <FlatList
        data={currentWeathers}
        keyExtractor={(item) => item.datetime}
        scrollEnabled={true}
        style={{ gap: 12 }}
        renderItem={({ item, index }) => (
          <View>
            <View className="flex-row w-full justify-between items-center rounded-xl">
              <AppText className="text-white w-16  text-xl font-semibold">
                {index === 0
                  ? "Today"
                  : new Date(item.datetime).toLocaleDateString("en-GB", {
                      weekday: "short",
                    })}
              </AppText>

              <Image
                source={{ uri: getIcons(item.icon) }}
                className="w-8 h-8"
                resizeMode="contain"
              />

              <View className="flex-row w-1/2 items-center justify-end gap-2">
                <AppText className="text-blue-300 text-xl font-semibold">
                  {Math.floor(item.tempmax)}°
                </AppText>

                <View className="h-1.5 w-2/3 bg-slate-900/10 rounded-full">
                  <View
                    className="h-1.5 bg-blue-400 rounded-full"
                    style={{
                      width: `${((item.tempmax - item.tempmin) / 40) * 100}%`,
                      marginLeft: `${(item.tempmin / 40) * 100}%`,
                    }}
                  />
                </View>
                <AppText className="text-white text-xl font-semibold">
                  {Math.floor(item.tempmin)}°
                </AppText>
              </View>
            </View>
            {index !== currentWeathers.length - 1 && (
              <View className="h-px bg-gray-100/20 w-full mt-4" />
            )}
          </View>
        )}
      />
    </View>
  );
}
