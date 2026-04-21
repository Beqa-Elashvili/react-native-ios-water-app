export const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const getStartAndEndDate = (baseDate: string) => {
  const start = new Date(baseDate);
  const end = new Date(baseDate);

  end.setDate(start.getDate() + 17);

  return {
    start: start.toISOString().split("T")[0],
    end: end.toISOString().split("T")[0],
  };
};

export const getWeatherVideoPath = (currentVideo: string) => {
  switch (currentVideo) {
    case "good":
      return "/videos/good weather.mp4";
    case "middle":
      return "/videos/middle weather.mp4";
    case "bad":
      return "/videos/bad weather.mp4";
    case "mist":
      return "/videos/mist weather.mp4";
    case "high snow":
      return "/videos/high snow.mp4";
    default:
      return "";
  }
};
