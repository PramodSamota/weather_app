import axios from "axios";

const URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "f33a484cf794d08d0148764789aaba32";

export const fetchWeather = async (query) => {
  try {
    const { data } = await axios.get(URL, {
      params: {
        q: query,
        units: "metric",
        APPID: API_KEY,
      },
    });

    console.log("API data:", data);
    return data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return { error: "City not found. Please enter a valid city name." };
    }

    return { error: "Something went wrong. Please try again later." };
  }
};
