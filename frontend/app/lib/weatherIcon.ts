import {
  WEATHER_CLOUDY,
  WEATHER_FOGGY,
  WEATHER_HAZY,
  WEATHER_HEAVY_CLOUDIES,
  WEATHER_HEAVY_RAIN,
  WEATHER_DRIZZLE,
  WEATHER_LOCAL_RAIN,
  WEATHER_MODERATE_RAIN,
  WEATHER_SMOGGY,
  WEATHER_SUNNY,
  WEATHER_SUNNY_CLOUDY,
  WEATHER_THUNDER_RAIN,
} from '../constants/weather';

export const getWeatherIcon = (weather: string | undefined) => {
  switch (weather) {
    case WEATHER_SUNNY:
      return {
        label: WEATHER_SUNNY,
        icon: '/images/icons/weather-icons/sunny.png',
      };

    case WEATHER_SUNNY_CLOUDY:
      return {
        label: WEATHER_SUNNY_CLOUDY,
        icon: '/images/icons/weather-icons/sunny-cloudy.png',
      };

    case WEATHER_CLOUDY:
      return {
        label: WEATHER_CLOUDY,
        icon: '/images/icons/weather-icons/cloudy.png',
      };

    case WEATHER_HEAVY_CLOUDIES:
      return {
        label: WEATHER_HEAVY_CLOUDIES,
        icon: '/images/icons/weather-icons/heavy-cloudies.png',
      };

    case WEATHER_HAZY:
      return {
        label: WEATHER_HAZY,
        icon: '/images/icons/weather-icons/haze.png',
      };

    case WEATHER_SMOGGY:
      return {
        label: WEATHER_SMOGGY,
        icon: '/images/icons/weather-icons/haze.png',
      };

    case WEATHER_FOGGY:
      return {
        label: WEATHER_FOGGY,
        icon: '/images/icons/weather-icons/fog.png',
      };

    case WEATHER_DRIZZLE:
      return {
        label: WEATHER_DRIZZLE,
        icon: '/images/icons/weather-icons/drizzle.png',
      };
    case WEATHER_MODERATE_RAIN:
      return {
        label: WEATHER_MODERATE_RAIN,
        icon: '/images/icons/weather-icons/rain.png',
      };

    case WEATHER_HEAVY_RAIN:
      return {
        label: WEATHER_HEAVY_RAIN,
        icon: '/images/icons/weather-icons/heavy-rain.png',
      };

    case WEATHER_LOCAL_RAIN:
      return {
        label: WEATHER_LOCAL_RAIN,
        icon: '/images/icons/weather-icons/rain.png',
      };

    case WEATHER_THUNDER_RAIN:
      return {
        label: WEATHER_THUNDER_RAIN,
        icon: '/images/icons/weather-icons/thunder-rain.png',
      };

    default:
      return {
        label: WEATHER_CLOUDY,
        icon: '/images/icons/weather-icons/cloudy.png',
      };
  }
};
