type WeatherDataEntry = {
  tanggal: string;
  suhuMin: number | null;
  suhuMax: number | null;
  kelembapanMin: number | null;
  kelembapanMax: number | null;
  kelembapan: number;
  suhu: number;
  kodeCuaca: number;
  ketCuaca: string;
  arahAngin: string;
  kecepatanAngin: number;
};

export type Weather = {
  kodeKecamatan: string;
  namaKecamatan: string;
  namaKabupaten: string;
  namaProvinsi: string;
  latitude: string;
  longitude: string;
  data: WeatherDataEntry[];
};
