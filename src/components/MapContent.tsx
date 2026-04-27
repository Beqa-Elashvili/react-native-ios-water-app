import React from "react";
import { View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useSelector } from "react-redux";
import { selectTbilisiWeather } from "../redux/weatherSelector";
import AppText from "./apptext";
import { MapMinus } from "lucide-react-native";

export const MapContent = () => {
  const weather = useSelector(selectTbilisiWeather);

  if (!weather) return null;

  const { lat, lon } = weather.location;

  return (
    <View className="bg-bgprimary h-[300px] w-full rounded-[14px] p-3 overflow-hidden">
      {/* Header */}
      <View className="flex-row items-center gap-2 mb-2">
        <MapMinus color="#94a3b8" />
        <AppText className="text-secondary font-semibold">Map View</AppText>
      </View>

      {/* Map */}
      <MapView
        provider={PROVIDER_GOOGLE}
        style={{ flex: 1, borderRadius: 14 }}
        initialRegion={{
          latitude: lat,
          longitude: lon,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
      >
        <Marker
          coordinate={{ latitude: lat, longitude: lon }}
          title={weather.location.name}
          description={`${weather.current.temp_c}°C`}
        />
      </MapView>
    </View>
  );
};
