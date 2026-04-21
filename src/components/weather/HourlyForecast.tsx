import React, { useRef } from "react";
import { View, FlatList, TouchableOpacity, Image, Text } from "react-native";
import { useSelector } from "react-redux";
import { useGetWeatherByHours } from "../../hooks/useGetWeatherByHours";
import {
  selectCurrentFormat,
  selectItemsToShow,
} from "../../redux/weatherSelector";

import { Timer, ArrowLeft, Sun } from "lucide-react-native";
import AppText from "../apptext";

export function HourlyForecast() {
  const { hoursToShow, activeSlideIndex, setActiveSlideIndex } =
    useGetWeatherByHours();

  const currentFormat = useSelector(selectCurrentFormat);
  const itemsToShow = useSelector(selectItemsToShow);

  const flatListRef = useRef<FlatList>(null);

  const scrollToIndex = (index: number) => {
    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0.5,
    });
    setActiveSlideIndex(index);
  };

  return (
    <View style={{ width: "100%", zIndex: 10 }}>
      <View
        style={{
          backgroundColor: "rgba(241,245,249,0.6)",
          borderWidth: 1,
          borderColor: "#93c5fd",
          borderRadius: 12,
          padding: 8,
        }}
      >
        {/* HEADER */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 8,
            alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <ArrowLeft size={20} color="#15719f" />
          </View>

          <TouchableOpacity onPress={() => scrollToIndex(0)}>
            <ArrowLeft size={20} color="#15719f" />
          </TouchableOpacity>
        </View>

        {/* CAROUSEL */}
        <FlatList
          ref={flatListRef}
          data={hoursToShow}
          horizontal
          keyExtractor={(item, index) => item.time + index}
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={activeSlideIndex}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              onPress={() => setActiveSlideIndex(index)}
              style={{
                alignItems: "center",
                marginHorizontal: 10,
                paddingVertical: 16,
                width: 80,
              }}
            >
              {/* TIME */}
              <View>
                {index === 0 ? (
                  <View>
                    <AppText>NOW</AppText>
                  </View>
                ) : (
                  <View>
                    <AppText>{item.time.split(" ")[1]}</AppText>
                  </View>
                )}
              </View>

              {/* ICON */}
              {/* RN: use uri */}
              <View style={{ marginVertical: 2 }}>
                <Image
                  source={{ uri: `https:${item.condition.icon}` }}
                  style={{ width: 32, height: 32 }}
                />
              </View>

              {/* TEMP */}
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Sun size={14} color="#facc15" />

                {currentFormat.Speed === "kph" ? (
                  <Text style={{ color: "white", fontSize: 18 }}>
                    {item.temp_c}°
                  </Text>
                ) : (
                  <Text style={{ color: "white", fontSize: 18 }}>
                    {item.temp_f}°
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}
