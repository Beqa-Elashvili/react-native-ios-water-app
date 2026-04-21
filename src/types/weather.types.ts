export type SpeedType = "kph" | "Mph";
export type TempType = "C" | "F";

export type FormatType = {
  Speed: SpeedType;
  Temp: TempType;
};

export type WeatherState = {
  TbilisiWeather: any | null;
  currentWeathers: any[];

  currentVideo: string;
  currentFormat: FormatType;

  currentDay: string;
  currentWeekDay: string;

  timeZone: string | null;

  searchResult: any[];

  itemsToShow: number;

  loading: boolean;

  currentTime: string;

  formattedStartDate: string;
  formattedEndDate: string;
};