'use client';

import Layout from '../components/layouts';
import SectionCard from '../components/ContentSection';
import MockHistoricalSites from '../api/mocks/historical-sites.json';
import CustomCard from '../components/CustomCard';
import { WeatherBarTypeTwo } from '../components/WeatherBar';
import { SearchBar } from '../components/SearchBar';
import { useRouter } from 'next/navigation';

export default function HistoricalSites() {
  const router = useRouter();
  return (
    <Layout>
      <WeatherBarTypeTwo />
      <SearchBar />
      <SectionCard
        titleSection={'Ada situs sejarah apa saja di Kudus?'}
        subTitleSection={
          'Gak cuma destinasi wisatanya aja yang menarik, tapi juga Kudus penih dengan situs bersejarah, loh! '
        }
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-primary">
          {MockHistoricalSites.map((value, i) => {
            return (
              <CustomCard
                key={i}
                image={value?.image}
                rating={value.rating}
                title={value.title}
                shortDesc={value.description}
                onClick={() => router.push(`/historical-sites/${value.id}`)}
              />
            );
          })}
          <CustomCard
            image={
              'https://betanews.id/wp-content/uploads/2022/01/Tugu-Identidas-Kudus-1.jpg'
            }
            title={'Tugu Identitas Kudus'}
            shortDesc={
              'Tugu Identitas Kudus terdapat di tengah kota Kabupaten Kudus tepatnya di depan Matahari Departement Store. Tugu ini dibangun mulai tanggal 25 Mei 1986 dan ...'
            }
          />
          <CustomCard
            image={
              'https://awsimages.detik.net.id/community/media/visual/2020/11/07/salah-satu-sisi-omah-kembar-yang-jadi-saksi-bisu-kejayaan-raja-kretek-nitisemito_169.jpeg?w=1200'
            }
            title={'Omah Kembar Nitisemito'}
            shortDesc={
              'Omah Kembar menjadi saksi bisu kejayaan Sang Raja Kretek Nitisemito. Menurut Yudi Ernawan, cucu Nitisemito, kedua rumah itu dibangun pada tahun ...'
            }
          />
          <CustomCard
            image={
              'https://assets-a1.kompasiana.com/items/album/2024/07/19/whatsapp-image-2024-07-19-at-11-14-42-d19a6d22-6699e87f34777c6e5e136263.jpg'
            }
            title={'Sumur Gentong Loram'}
            shortDesc={
              'Sumur ini berada di dalam sebuah bangunan sederhana yang terletak di Desa Loram Wetan, Kecamatan Jati, Kabupaten Kudus, Jawa Tengah ...'
            }
          />
          <CustomCard
            image={
              'https://betanews.id/wp-content/uploads/2023/05/20230501_Betanews_Sendang-Jodo.jpg'
            }
            title={'Sendang Jodo'}
            shortDesc={
              'Sendang Jodo adalah objek wisata alamyang berada di Kota Kudus. Sendang Jodo berwujud mata air (sendang) yang memancarkan air tak henti-henti ...'
            }
          />
          <CustomCard
            image={
              'https://zonanews.id/wp-content/uploads/2023/05/rendeng-scaled.jpg'
            }
            title={'Daerah Pabrik Gula Rendeng'}
            shortDesc={
              'PG Rendeng adalah satu dari beberapa pabrik gula di Hindia Belanda yang tak hanya menjadi bagian sejarah ekonomi Indonesia, tetapi juga sejarah ...'
            }
          />
        </div>
      </SectionCard>
    </Layout>
  );
}
