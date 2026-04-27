import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

import { getTbilisiWeatherApi, getDaysApi } from "../services/weatherApi";

import { WeatherState, FormatType } from "../types/weather.types";

import { getStartAndEndDate } from "../utils/weather.utils";

// ---------------- CONSTANTS ----------------
const Enam: FormatType[] = [
  { Speed: "kph", Temp: "C" },
  { Speed: "Mph", Temp: "F" },
];

// ---------------- INITIAL STATE ----------------
const initialState: WeatherState = {
  TbilisiWeather: null,
  currentWeathers: [],

  currentVideo: "good",
  currentFormat: Enam[0],
  currentDay: new Date().toISOString(),
  currentWeekDay: "",
  timeZone: null,
  searchResult: [],
  itemsToShow: 8,
  loading: false,
  weatherLoading: false,
  daysLoading: false,
  currentTime: new Date().toISOString(),

  formattedStartDate: "",
  formattedEndDate: "",
};

// ---------------- WEATHER ----------------
export const fetchTbilisiWeather = createAsyncThunk(
  "weather/fetchTbilisiWeather",
  async (_, thunkAPI) => {
    try {
      const res = await getTbilisiWeatherApi();
      return res.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response?.data || "Weather error");
    }
  },
);

// ---------------- 🔥 FIXED GET DAYS (THIS IS YOUR OLD getDays()) ----------------
export const fetchDaysWithRange = createAsyncThunk(
  "weather/fetchDaysWithRange",
  async (
    payload: {
      baseDate: string;
      unit: string;
    },
    thunkAPI,
  ) => {
    try {
      // ⬇️ SAME LOGIC AS YOUR OLD FUNCTION
      const { start, end } = getStartAndEndDate(payload.baseDate);

      const resp = await getDaysApi(start, end, payload.unit);

      return {
        days: resp.data.days,
        start,
        end,
      };
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error?.response?.data || "Failed to fetch days",
      );
    }
  },
);

// ---------------- SLICE ----------------
const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    toggleFormat(state) {
      if (state.currentFormat.Speed === "kph") {
        state.currentFormat = Enam[1];
        localStorage.setItem("Speed", "Mph");
      } else {
        state.currentFormat = Enam[0];
        localStorage.setItem("Speed", "kph");
      }
    },

    hydrateFormat(state) {
      const stored = localStorage.getItem("Speed");
      state.currentFormat = stored === "Mph" ? Enam[1] : Enam[0];
    },

    setCurrentWeekDay(state, action: PayloadAction<string>) {
      state.currentWeekDay = action.payload;
    },

    setCurrentDay(state, action: PayloadAction<string>) {
      state.currentDay = action.payload;
    },

    setCurrentTime(state, action: PayloadAction<string>) {
      state.currentTime = action.payload;
    },

    setItemsToShow(state, action: PayloadAction<number>) {
      state.itemsToShow = action.payload;
    },
  },

  extraReducers: (builder) => {
    // ---------------- WEATHER ----------------
    builder.addCase(fetchTbilisiWeather.pending, (state) => {
      state.loading = true;
    });

    builder.addCase(fetchTbilisiWeather.fulfilled, (state, action) => {
      state.loading = false;
      state.TbilisiWeather = action.payload;
      state.timeZone = action.payload?.location?.tz_id ?? null;

      const text = action.payload?.current?.condition?.text;

      switch (text) {
        case "Sunny":
        case "Partly cloudy":
          state.currentVideo = "good";
          break;

        case "Cloudy":
        case "Patchy rain nearby":
        case "Moderate rain at times":
          state.currentVideo = "middle";
          break;

        case "Moderate rain":
          state.currentVideo = "bad";
          break;

        case "Mist":
        case "Overcast":
          state.currentVideo = "mist";
          break;

        case "Blizzard":
        case "Light Snow":
          state.currentVideo = "high snow";
          break;

        default:
          state.currentVideo = "good";
      }
    });

    builder.addCase(fetchTbilisiWeather.rejected, (state) => {
      state.loading = false;
    });

    // ---------------- 🔥 DAYS RESPONSE ----------------

    builder.addCase(fetchDaysWithRange.fulfilled, (state, action) => {
      state.daysLoading = false;
      state.currentWeathers = action.payload.days;
      state.formattedStartDate = action.payload.start;
      state.formattedEndDate = action.payload.end;
    });
    builder.addCase(fetchDaysWithRange.rejected, (state) => {
      state.daysLoading = false;
    });
  },
});

export const {
  toggleFormat,
  hydrateFormat,
  setCurrentWeekDay,
  setCurrentDay,
  setCurrentTime,
  setItemsToShow,
} = weatherSlice.actions;

export default weatherSlice.reducer;
