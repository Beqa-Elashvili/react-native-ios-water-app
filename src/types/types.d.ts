import { ImageSourcePropType } from "react-native";

export interface TWaiters {
  hour: number;
  icon: ImageSourcePropType;
  gradus: number;
}

export type TDayForecast = {
  day: string;
  icon: any;
  min: number;
  max: number;
};
