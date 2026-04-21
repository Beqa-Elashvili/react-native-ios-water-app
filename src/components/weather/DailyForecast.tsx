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

  const formattedCurrentDay = new Date(currentDay).toLocaleDateString("en-GB");

  // ---------------- REFRESH RANGE (FIXED) ----------------
  const handleCorrectionDate = () => {
    setRotate(!rotate);
    setActiveIndex(0);

    dispatch(
      fetchDaysWithRange({
        baseDate: currentDay,
        unit: currentFormat.Speed === "kph" ? "metric" : "us",
      }) as any,
    );
  };
  useEffect(() => {
    dispatch(
      fetchDaysWithRange({
        baseDate: currentDay,
        unit: currentFormat.Speed === "kph" ? "metric" : "us",
      }) as any,
    );
  }, []);
  // ---------------- ITEM ----------------
  const renderItem = ({ item, index }: any) => {
    const isToday =
      index === 0 &&
      new Date(item.datetime).toLocaleDateString("en-GB") ===
        formattedCurrentDay;
    return (
      <View
        style={{
          width: width / 4,
          padding: 10,
          alignItems: "center",
          backgroundColor: "#1e293b20",
          marginHorizontal: 5,
          borderRadius: 12,
        }}
      >
        {/* DAY */}
        <Text style={{ color: "#15719f", fontSize: 14 }}>
          {isToday
            ? "Today"
            : new Date(item.datetime).toLocaleDateString("en-US", {
                weekday: "long",
              })}
        </Text>

        {/* DATE */}
        <Text style={{ color: "#64748b", fontSize: 12 }}>
          {item.datetime?.slice(5)}
        </Text>

        {/* TEMP */}
        <Text
          style={{
            color: "#15719f",
            fontSize: 16,
            marginVertical: 5,
          }}
        >
          {currentFormat.Speed === "kph" ? `${item.temp}°C` : `${item.temp}°F`}
        </Text>

        {/* ICON */}
        <Image
          source={{ uri: getIcons(item.icon) }}
          style={{ width: 40, height: 40 }}
        />
      </View>
    );
  };

  // ---------------- LOADING ----------------
  if (loading) {
    return (
      <View
        style={{
          height: 150,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#15719f" />
        <Text style={{ marginTop: 10, color: "#15719f" }}>
          Loading weather...
        </Text>
      </View>
    );
  }

  // ---------------- EMPTY ----------------
  if (!currentWeathers || currentWeathers.length === 0) {
    return (
      <View
        style={{
          height: 150,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#15719f", fontSize: 16 }}>
          Daily weather is not available
        </Text>
      </View>
    );
  }

  // ---------------- UI ----------------
  return (
    <View
      style={{
        backgroundColor: "#f1f5f9",
        borderRadius: 12,
        padding: 10,
      }}
    >
      {/* HEADER */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 16, color: "#15719f" }}>DAYS FORECAST</Text>

        <Pressable onPress={handleCorrectionDate}>
          <Text
            style={{
              color: "#15719f",
              transform: [{ rotate: rotate ? "360deg" : "0deg" }],
            }}
          >
            ⟳
          </Text>
        </Pressable>
      </View>

      {/* CAROUSEL */}
      <FlatList
        data={currentWeathers}
        horizontal
        keyExtractor={(item) => item.datetime}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        snapToInterval={width / 4}
        decelerationRate="fast"
        onScroll={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / (width / 4));
          setActiveIndex(index);
        }}
      />
    </View>
  );
}
