import { useEffect } from 'react';
import { useWeather } from '../api/weather';
import { MapPin, Search } from 'lucide-react';
import Image from 'next/image';
import { getWeatherIcon } from '../lib/weatherIcon';

type WeatherBarProps = {
  className?: string;
};

export function WeatherBar({ className }: WeatherBarProps) {
  const { weather, getWeather } = useWeather();
  const getWeatherToday = weather?.data[weather?.data.length - 1];

  useEffect(() => {
    getWeather('501250');
  }, [getWeather]);

  return (
    <div
      className={`${className} mt-5 rounded-3xl shadow-[0px_5px_60px_rgba(0,0,0,0.1)] flex items-center h-fit bg-white lg:w-[900px]`}
    >
      <div className="w-full bg-white flex items-center justify-between px-8 py-1 rounded-tl-3xl rounded-bl-3xl h-full">
        <div className="w-full text-gray-400">
          <input
            className="w-full focus:outline-none"
            placeholder="Cari Destinasi Wisata di Sekitarmu.."
          />
        </div>
        <div className="bg-primary text-white p-2 rounded-md">
          <Search size={22} />
        </div>
      </div>
      <div className="flex items-center gap-5 lg:gap-8 bg-primary px-8 py-2 rounded-tr-3xl rounded-br-3xl h-full">
        <div className="text-white flex flex-col gap-1 items-center">
          <Image
            src={getWeatherIcon(getWeatherToday?.ketCuaca).icon}
            className="w-5 lg:w-10"
            width={100}
            height={100}
            alt={getWeatherIcon(getWeatherToday?.ketCuaca).label}
          />
          <p className="text-sm font-medium text-center">
            {getWeatherIcon(getWeatherToday?.ketCuaca).label}
          </p>
        </div>
        <div className="border-l border-white h-12"></div>
        <div className="text-white flex flex-col items-start gap-2">
          <div className="flex items-center gap-2 font-bold">
            <MapPin size={15} />
            <div className="text-sm">{weather?.namaKecamatan ?? 'kudus'}</div>
          </div>
          <div className="text-lg lg:text-4xl font-extrabold">
            {getWeatherToday?.suhu ?? 0}&deg;C
          </div>
        </div>
      </div>
    </div>
  );
}

type WeatherBarTypeTwoProps = {
  className?: string;
};

export function WeatherBarTypeTwo({ className }: WeatherBarTypeTwoProps) {
  const { weather, getWeather } = useWeather();
  const getWeatherToday = weather?.data[weather?.data.length - 1];

  useEffect(() => {
    getWeather('501250');
  }, [getWeather]);

  return (
    <div
      className={`${className} mt-5 rounded-lg lg:rounded-3xl shadow-[0px_5px_60px_rgba(0,0,0,0.1)] flex items-center justify-between h-fit bg-white w-full`}
    >
      <div className="lg:w-full bg-white flex items-center gap-2 lg:gap-7 px-8 py-4 lg:py-5 h-full">
        <div className="hidden lg:block">
          <MapPin color="#3a4c59" size={32} />
        </div>
        <div className="block lg:hidden">
          <MapPin color="#3a4c59" size={20} />
        </div>
        <div className="capitalize text-primary">
          <p className="text-sm font-light hidden lg:block">
            Lokasi anda saat ini
          </p>
          <p className="lg:text-3xl font-bold">
            {weather?.namaKecamatan ?? 'kudus'}
          </p>
        </div>
      </div>
      <div className="flex flex-row-reverse lg:flex-row items-center gap-5 lg:gap-8 bg-primary px-4 py-4 lg:px-14 lg:py-5 rounded-tr-lg rounded-br-lg lg:rounded-tr-3xl lg:rounded-br-3xl h-full">
        <div className="text-white flex lg:flex-col gap-3 items-center">
          <Image
            src={getWeatherIcon(getWeatherToday?.ketCuaca).icon}
            className="w-8 lg:w-12"
            width={100}
            height={100}
            alt={getWeatherIcon(getWeatherToday?.ketCuaca).label}
          />
          <p className="text-sm lg:text-sm font-medium text-center">
            {getWeatherIcon(getWeatherToday?.ketCuaca).label}
          </p>
        </div>
        <div className="border-l border-white h-4 lg:h-12"></div>
        {/* <div className="flex items-center gap-2 font-bold">
            <MapPin size={15} />
            <div className="text-sm">{weather?.namaKecamatan ?? 'kudus'}</div>
          </div> */}
        <div className="text-sm lg:text-4xl font-extrabold text-white">
          {getWeatherToday?.suhu ?? 0}&deg;C
        </div>
      </div>
    </div>
  );
}
