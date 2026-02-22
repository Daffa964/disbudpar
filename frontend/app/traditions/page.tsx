'use client';

import Layout from '../components/layouts';
import SectionCard from '../components/ContentSection';
import MockTraditions from '../api/mocks/traditions.json';
import CustomCard from '../components/CustomCard';
import { WeatherBarTypeTwo } from '../components/WeatherBar';
import { SearchBar } from '../components/SearchBar';
import { useRouter } from 'next/navigation';

export default function Traditions() {
  const router = useRouter();
  return (
    <Layout>
      <WeatherBarTypeTwo />
      <SearchBar />
      <SectionCard
        titleSection={'Tradisi Populer di Kudus'}
        subTitleSection={'Yuk cari tahu tradisi di Kudus, menarik loh!'}
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-primary">
          {MockTraditions.map((value, i) => {
            return (
              <CustomCard
                key={i}
                image={value?.image}
                title={value.title}
                shortDesc={value.description}
                onClick={() => router.push(`/traditions/${value.id}`)}
              />
            );
          })}
          <CustomCard
            image={
              'https://zonanews.id/wp-content/uploads/2023/07/IMG-20230724-WA0063.jpg'
            }
            title={'Buka Luwur'}
            shortDesc={
              'Tradisi bulusan, bagi warga sekitar dianggap sebagai upaya memperingati hari lahirnya (haul) bulus, jelmaan dari Kumoro dan Komari. Perayaan ...'
            }
          />
          <CustomCard
            image={
              'https://awsimages.detik.net.id/community/media/visual/2023/04/29/tradisi-kupatan-gebyar-festival-budaya-bulusan-di-desa-hadipolo-kecamatan-jekulo-kudus-sabtu-2942023-1_43.jpeg?w=1200'
            }
            title={'Bulusan'}
            shortDesc={
              'Buka luwur adalah bagian dari melestarikan dan nguri-uri budaya, untuk menghormati Kanjeng Sunan Kudus sebagai leluhur. Pembagian sega berkat ...'
            }
          />
          <CustomCard
            image={
              'https://img.antarafoto.com/cache/1200x797/2022/06/23/tradisi-wiwit-kopi-di-kudus-10kul-dom.jpg'
            }
            title={'Wiwit Kopi'}
            shortDesc={
              'Ritual wiwitan yang digelar dengan menyiapkan berbagai sesaji yang merupakan makanan tradisional seperti tempe, tahu, ayam, telor, nasi serta ...'
            }
          />
          <CustomCard
            image={
              'https://img.antarafoto.com/cache/1200x797/2023/06/04/kirab-tradisi-sedekah-bumi-di-kudus-16scf-dom.jpg'
            }
            title={'Sedekah Bumi Rahtawu'}
            shortDesc={
              'Sedekah Bumi Rahtawu adalah upacara adat yang dilakukan sebagai bentuk rasa syukur kepada Tuhan Yang Maha Esa atas rezeki yang diberikan. Tradisi ini juga mengajarkan ...'
            }
          />
          <CustomCard
            image={
              'https://assets.promediateknologi.id/crop/0x0:0x0/750x500/webp/photo/2023/07/13/beni14-1765910861.jpg'
            }
            title={'Wayang Klitik'}
            shortDesc={
              'Wayang klitik merupakan salah satu pertunjukan tradisional yang bersifat sakral sebagai sarana bersih sendang upacara yang masih lestari hingga saat ini di Desa Wonosoco, Kecamatan Undaan ...'
            }
          />
        </div>
      </SectionCard>
    </Layout>
  );
}
