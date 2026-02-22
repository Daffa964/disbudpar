import axios from 'axios';
import { useState, useCallback } from 'react';
import { Weather } from 'shared-types/src/lib/weather-type';

export const useWeather = () => {
  const [weather, setWeather] = useState<Weather>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});

  const getWeather = useCallback(async (codeSubdistrict: string) => {
    const baseURL =
      process.env.WEATHER_URL ?? 'https://ferryar.github.io/bmkg-api/data';
    setLoading(true);
    try {
      const response = await axios.get(`${baseURL}/${codeSubdistrict}.json`);
      setWeather(response.data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err); // Explicitly narrowing err's type
        console.error('Error fetching weather data:', err.message);
      } else {
        console.error('Unexpected error:', err);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    weather,
    loading,
    error,
    getWeather,
  };
};
