import React from "react";
import { View, Text, Image } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { GetCurrentTime } from "../../hooks/getCurrentTime";

// lucide-react-native icons
import { Thermometer, Wind, Droplets, Cloud } from "lucide-react-native";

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
    <View className="relative w-full p-4  gap-3">
      {/* TIME */}
      <View className="absolute top-2 left-2">
        <GetCurrentTime />
      </View>

      {/* LOCATION */}
      <View className="items-center mt-6">
        <Text className="text-[#15719f] text-xl font-bold">
          {TbilisiWeather.location.name}
        </Text>

        <Text className="text-[#15719f]">
          Country: {TbilisiWeather.location.country}
        </Text>

        <Text className="text-[#15719f] mt-1">{currentWeekDay}</Text>

        {/* ICON */}
        <Image
          source={{ uri: `https:${TbilisiWeather.current.condition.icon}` }}
          style={{ width: 80, height: 80 }}
          resizeMode="contain"
        />

        {/* TEMP */}
        <Text className="text-5xl text-[#15719f] mt-2">
          {isMetric
            ? `${TbilisiWeather.current.temp_c}°C`
            : `${TbilisiWeather.current.temp_f}°F`}
        </Text>

        <Text className="text-2xl text-[#3c91b8] text-center mt-2">
          {TbilisiWeather.current.condition.text}
        </Text>
      </View>

      {/* GRID */}
      <View className="flex-row flex-wrap justify-between gap-3 mt-4">
        {/* FEELS LIKE */}
        <View className="w-[48%] bg-slate-500 p-3 rounded-xl">
          <View className="flex-row items-center gap-2">
            <Thermometer size={20} color="#a0d9f5" />
            <Text className="text-[#a0d9f5]">Feels Like</Text>
          </View>

          <Text className="text-xl mt-2 text-white">
            {isMetric
              ? `${TbilisiWeather.current.feelslike_c}°C`
              : `${TbilisiWeather.current.feelslike_f}°F`}
          </Text>
        </View>

        {/* WIND */}
        <View className="w-[48%] bg-slate-500 p-3 rounded-xl">
          <View className="flex-row items-center gap-2">
            <Wind size={20} color="#a0d9f5" />
            <Text className="text-[#a0d9f5]">Wind</Text>
          </View>

          <Text className="text-xl mt-2 text-white">
            {isMetric
              ? `${TbilisiWeather.current.wind_kph} kph`
              : `${TbilisiWeather.current.wind_mph} mph`}
          </Text>
        </View>

        {/* HUMIDITY */}
        <View className="w-[48%] bg-slate-500 p-3 rounded-xl">
          <View className="flex-row items-center gap-2">
            <Droplets size={20} color="#a0d9f5" />
            <Text className="text-[#a0d9f5]">Humidity</Text>
          </View>

          <Text className="text-xl mt-2 text-white">
            {TbilisiWeather.current.humidity}%
          </Text>
        </View>

        {/* CLOUD */}
        <View className="w-[48%] bg-slate-500 p-3 rounded-xl">
          <View className="flex-row items-center gap-2">
            <Cloud size={20} color="#a0d9f5" />
            <Text className="text-[#a0d9f5]">Cloud</Text>
          </View>

          <Text className="text-xl mt-2 text-white">
            {TbilisiWeather.current.cloud}%
          </Text>
        </View>
      </View>
    </View>
  );
}
