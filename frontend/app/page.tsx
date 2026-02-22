'use client';

import Layout from './components/layouts';
import SectionCardDestinations from './components/ContentSection';
import MockDestinations from './api/mocks/destinations.json';
import { Button } from '@digital-tourism/ui-components';
import CustomCard from './components/CustomCard';
import { useRouter } from 'next/navigation';
import SectionFAQ from './components/SectionFAQ';
import SectionQuestion from './components/SectionQuestion';
import { CarouselHeader } from './components/CarouselHeader';
import { WeatherBarTypeTwo } from './components/WeatherBar';
import { SearchBar } from './components/SearchBar';
import MockFoods from './api/mocks/foods.json';

export default function Index() {
  const router = useRouter();

  const datafaqs = [
    {
      title: 'Bagaimana cara menuju ke kudus?',
      category: 'Wisata',
      content:
        'Kabupaten Kudus dapat dijangkau melalui berbagai moda transportasi, baik darat maupun udara. Anda dapat menggunakan bus atau kendaraan pribadi jika dari kota-kota terdekat seperti Semarang atau Surabaya. Jika menggunakan pesawat, bandara terdekat adalah Bandara Internasional Ahmad Yani di Semarang, lalu melanjutkan perjalanan darat sekitar 1,5-2 jam ke Kudus.',
    },
    {
      title: 'Apakah ada pemandu wisata lokal yang bisa dihubungi?',
      category: 'Wisata',
      content:
        'Ya, Anda dapat memesan jasa pemandu wisata lokal melalui agen perjalanan wisata di Kudus, atau langsung menghubungi layanan pemandu wisata yang terdaftar di website e-tourism ini. Pemandu wisata lokal biasanya memiliki pengetahuan mendalam tentang sejarah, budaya, dan destinasi wisata di Kudus.',
    },
    {
      title: 'Apakah di Kudus ada layanan transportasi umum?',
      category: 'Layanan',
      content:
        'Di Kudus, tersedia layanan transportasi umum seperti angkutan kota dan ojek. Selain itu, Anda juga bisa menggunakan layanan taksi online atau menyewa kendaraan pribadi untuk berkeliling.',
    },
    {
      title: 'Apa saja destinasi wisata populer di Kabupaten Kudus?',
      category: 'Wisata',
      content:
        'Di Kabupaten Kudus, Anda bisa mengunjungi berbagai destinasi wisata seperti Menara Kudus, Makam Sunan Kudus, Museum Kretek, Air Terjun Montel, Desa Wisata Colo di Pegunungan Muria, dan Klenteng Hok Ling Bio. Ada juga wisata religi, budaya, serta wisata alam yang tersebar di beberapa wilayah.',
    },
    {
      title: 'Apa kuliner khas yang wajib dicoba di Kudus?',
      category: 'Kuliner',
      content:
        'Beberapa kuliner khas Kudus yang wajib dicoba antara lain Soto Kudus, Lentog Tanjung, Sate Kerbau, Jenang Kudus, dan Garang Asem. Kuliner-kuliner ini tersedia di banyak warung tradisional di sekitar Kudus.',
    },
  ];

  return (
    <Layout>
      <CarouselHeader withWeather />
      <WeatherBarTypeTwo className="block lg:hidden" />
      <SearchBar className="block lg:hidden" />
      <SectionCardDestinations
        titleSection={'Wisata Terbaik'}
        subTitleSection={'Cobalah rekomendasi wisata di Kudus ini!'}
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-primary">
          {MockDestinations.slice(0, 6).map((value, i) => {
            return (
              <CustomCard
                key={i}
                image={value.image == '' ? '/images/img-1.jpg' : ''}
                rating={value.rating}
                title={value.title}
                shortDesc={value.description}
                onClick={() => router.push(`/destinations/${value.id}`)}
              />
            );
          })}
          <CustomCard
            image={'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjqng982-GhQlZieHNMiWEdeT2cRJMergk-otM6zX9P3ntG8UIukkpO3a16nSIGcyakFwLs-S7Cc8JkfHSDS12OxtUrtZZ1y3BmFnY5N7Df5FDidRBrpbJargsgxEhT7yAFL6PuGUO_/s1600/lokasi-dan-harga-tiket-masuk-wisata-ternadi-kudus.JPG'}
            rating={4.1}
            title={'Wana Wisata Ternadi'}
            shortDesc={"Desa Wisata Ternadi yang berada di wilayah Pegunungan Muria,yang memiliki udara yang sejuk, dan alam yang masih asri menyimpan banyak potensi ..."}
          />
          <CustomCard
            image={'https://jatengprov.go.id/wp-content/uploads/2022/03/Bendungan-Logung.jpg'}
            rating={4.1}
            title={'Bendungan Logung'}
            shortDesc={"Bendungan Logung mulai dibangun sejak 2014 dan diresmikan pada 2018 itu memiliki pesona alam yang indah. Panorama bebukitan yang mengelilingi  ..."}
          />
        </div>

        <div className="flex justify-center mt-10">
          <Button className="font-semibold py-[23px] text-[16px] w-full md:w-fit" onClick={() => router.push('/destinations')}>
            <span>Muat Lebih Banyak</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 ml-auto md:ml-[130px]"
              viewBox="0 -960 960 960"
              fill="#e8eaed"
            >
              <path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z" />
            </svg>
          </Button>
        </div>
      </SectionCardDestinations>
      <SectionCardDestinations
        titleSection={'Kuliner Terenak'}
        subTitleSection={
          'Mau kulineran terenak di Kudus? Coba rekomendasi berikut!'
        }
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-primary">
          {MockFoods.slice(0, 3).map((value, i) => {
            return (
              <CustomCard
                key={i}
                image={value?.image}
                rating={value.rating}
                title={value.title}
                shortDesc={value.description}
                onClick={() => router.push(`foods/${value.id}`)}
              />
            );
          })}
          <CustomCard
            image={'https://pwso.org/wp-content/uploads/2024/01/lentog-tanjung-59f506aa441e3192bb4237a4e87b2a36-58f458a2f449fe27c2f5747b6908a2c7_600x400.jpg'}
            rating={4.6}
            title={'Lentog Kudus Pentol'}
            shortDesc={"Lentog adalah makanan khas Kudus yang merupakan campuran lontong sayur lodeh. Selain itu sebagai pelengkap biasanya terdapat sate telur puyuh dengan rasa khas ..."}
          />
          <CustomCard
            image={'https://cdn.idntimes.com/content-images/community/2021/12/screenshot-2021-12-30-07-50-12-37-1c337646f29875672b5a61192b9010f9-6d2cbb4bbec2340f770674be006d2944-e375fdaf717fc9505c99f413abe45228.jpg'}
            rating={4.4}
            title={'Sate Kerbau '}
            shortDesc={"Sate kerbau atau sate kebo merupakan sate khas Kudus, Jawa Tengah (Jateng). Tapi, jika dihitung, penjual sate ayam di Kudus lebih banyak ..."}
          />
        </div>
        <div className="flex justify-center mt-10">
          <Button className="font-semibold py-[23px] text-[16px] w-full md:w-fit" onClick={() => router.push('/foods')}>
            <span>Muat Lebih Banyak</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 ml-auto md:ml-[130px]"
              viewBox="0 -960 960 960"
              fill="#e8eaed"
            >
              <path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z" />
            </svg>
          </Button>
        </div>
      </SectionCardDestinations>
      <SectionFAQ data={datafaqs} />
      <SectionQuestion />
    </Layout>
  );
}
