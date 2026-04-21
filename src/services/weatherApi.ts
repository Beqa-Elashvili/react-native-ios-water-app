import axios from "axios";

export const getTbilisiWeatherApi = async () => {
  return axios.get(
    `https://api.weatherapi.com/v1/forecast.json?key=91a6e75e56dc4dad8e192202241306&lang=en&q=Tbilisi&days=7&aqi=yes`,
  );
};

export const getDaysApi = async (start: string, end: string, unit: string) => {
  return axios.get(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Tbilisi/${start}/${end}?unitGroup=${unit}&key=UZX2S8964NKCR42RGD2KYW4WG&contentType=json`,
  );
};
