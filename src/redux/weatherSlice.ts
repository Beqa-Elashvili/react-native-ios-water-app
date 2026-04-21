import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { getTbilisiWeatherApi, getDaysApi } from "../services/weatherApi";
import { FormatType, WeatherState } from "../types/weather.types";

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
  currentTime: new Date().toISOString(),
};

// ---------------- THUNKS ----------------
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

export const fetchDays = createAsyncThunk(
  "weather/fetchDays",
  async (payload: { start: string; end: string; unit: string }) => {
    const res = await getDaysApi(payload.start, payload.end, payload.unit);
    return res.data.days;
  },
);

// ---------------- SLICE ----------------
const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    toggleFormat(state) {
      state.currentFormat =
        state.currentFormat.Speed === "kph" ? Enam[1] : Enam[0];
    },

    setCurrentDay(state, action: PayloadAction<string>) {
      state.currentDay = action.payload;
    },

    setItemsToShow(state, action: PayloadAction<number>) {
      state.itemsToShow = action.payload;
    },

    setCurrentTime(state, action: PayloadAction<string>) {
      state.currentTime = action.payload;
    },
  },

  extraReducers: (builder) => {
    // ---------------- WEATHER ----------------
    builder.addCase(fetchTbilisiWeather.pending, (state) => {
      state.loading = true;
    });

    builder.addCase(fetchTbilisiWeather.fulfilled, (state, action) => {
      state.loading = false;

      if (!action.payload) return;

      state.TbilisiWeather = action.payload;
      state.timeZone = action.payload?.location?.tz_id ?? null;

      const condition = action.payload?.current?.condition?.text;

      state.currentVideo = condition || "good";
    });

    builder.addCase(fetchTbilisiWeather.rejected, (state) => {
      state.loading = false;
    });

    builder.addCase(fetchDays.fulfilled, (state, action) => {
      state.currentWeathers = action.payload;
    });
  },
});

export const { toggleFormat, setCurrentDay, setItemsToShow, setCurrentTime } =
  weatherSlice.actions;

export default weatherSlice.reducer;
