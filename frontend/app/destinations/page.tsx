'use client';

import Layout from '../components/layouts';
import SectionCardDestinations from '../components/ContentSection';
import MockDestinations from '../api/mocks/destinations.json';
import CustomCard from '../components/CustomCard';
import { WeatherBarTypeTwo } from '../components/WeatherBar';
import { SearchBar } from '../components/SearchBar';
import { useRouter } from 'next/navigation';

export default function Destinations() {
  const router = useRouter();
  return (
    <Layout>
      <WeatherBarTypeTwo />
      <SearchBar />
      <SectionCardDestinations
        titleSection={'Rekomendasi Wisata di Sekitarmu'}
        subTitleSection={
          'Cobalah rekomendasi wisata di Kudus ini! Gak jauh loh dari tempatmu'
        }
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-primary">
          {MockDestinations.map((value, i) => {
            return (
              <CustomCard
                key={i}
                image={value.image == '' ? '/images/img-1.jpg' : ''}
                rating={value.rating}
                title={value.title}
                shortDesc={value.description}
                onClick={() => router.push(`destinations/${value.id}`)}
              />
            );
          })}
          <CustomCard
            image={
              'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjqng982-GhQlZieHNMiWEdeT2cRJMergk-otM6zX9P3ntG8UIukkpO3a16nSIGcyakFwLs-S7Cc8JkfHSDS12OxtUrtZZ1y3BmFnY5N7Df5FDidRBrpbJargsgxEhT7yAFL6PuGUO_/s1600/lokasi-dan-harga-tiket-masuk-wisata-ternadi-kudus.JPG'
            }
            rating={4.1}
            title={'Wana Wisata Ternadi'}
            shortDesc={
              'Desa Wisata Ternadi yang berada di wilayah Pegunungan Muria,yang memiliki udara yang sejuk, dan alam yang masih asri menyimpan banyak potensi ...'
            }
          />
          <CustomCard
            image={
              'https://jatengprov.go.id/wp-content/uploads/2022/03/Bendungan-Logung.jpg'
            }
            rating={4.1}
            title={'Bendungan Logung'}
            shortDesc={
              'Bendungan Logung mulai dibangun sejak 2014 dan diresmikan pada 2018 itu memiliki pesona alam yang indah. Panorama bebukitan yang mengelilingi  ...'
            }
          />
        </div>
      </SectionCardDestinations>
      <SectionCardDestinations
        titleSection={'Populer di Kudus'}
        subTitleSection={'Kalau cari yang populer, coba ini ya!'}
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-primary">
          {MockDestinations.map((value, i) => {
            return (
              <CustomCard
                key={i}
                image={value.image == '' ? '/images/img-1.jpg' : ''}
                rating={value.rating}
                title={value.title}
                shortDesc={value.description}
                onClick={() => router.push(`destinations/${value.id}`)}
              />
            );
          })}
          <CustomCard
            image={
              'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjqng982-GhQlZieHNMiWEdeT2cRJMergk-otM6zX9P3ntG8UIukkpO3a16nSIGcyakFwLs-S7Cc8JkfHSDS12OxtUrtZZ1y3BmFnY5N7Df5FDidRBrpbJargsgxEhT7yAFL6PuGUO_/s1600/lokasi-dan-harga-tiket-masuk-wisata-ternadi-kudus.JPG'
            }
            rating={4.1}
            title={'Wana Wisata Ternadi'}
            shortDesc={
              'Desa Wisata Ternadi yang berada di wilayah Pegunungan Muria,yang memiliki udara yang sejuk, dan alam yang masih asri menyimpan banyak potensi ...'
            }
          />
          <CustomCard
            image={
              'https://jatengprov.go.id/wp-content/uploads/2022/03/Bendungan-Logung.jpg'
            }
            rating={4.1}
            title={'Bendungan Logung'}
            shortDesc={
              'Bendungan Logung mulai dibangun sejak 2014 dan diresmikan pada 2018 itu memiliki pesona alam yang indah. Panorama bebukitan yang mengelilingi  ...'
            }
          />
        </div>
      </SectionCardDestinations>
    </Layout>
  );
}
