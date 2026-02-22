'use client';

import Layout from '../../../components/layouts';
import SectionCard from '../../../components/ContentSection';
import MockFoods from '../../../api/mocks/foods.json';
import CustomCard from '../../../components/CustomCard';
import { WeatherBarTypeTwo } from '../../../components/WeatherBar';
import { SearchBar } from '../../../components/SearchBar';
import { useRouter } from 'next/navigation';

export default function Destinations() {
  const router = useRouter();
  return (
    <Layout>
      <WeatherBarTypeTwo />
      <SearchBar />
      <SectionCard
        titleSection={'Rekomendasi Soto Kudus di Sekitarmu'}
        subTitleSection={
          'Cobalah rekomendasi dari kami! Gak jauh loh dari tempatmu'
        }
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-primary">
          {MockFoods.map((value, i) => {
            return (
              <CustomCard
                key={i}
                image={value?.image}
                rating={value.rating}
                title={value.title}
                shortDesc={value.description}
                onClick={() => router.push(`/foods/${value.id}`)}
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
      </SectionCard>
      <SectionCard
        titleSection={'Populer di Kudus'}
        subTitleSection={'Kalau cari yang populer, coba ini ya!'}
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-primary">
          {MockFoods.map((value, i) => {
            return (
              <CustomCard
                key={i}
                image={value?.image}
                rating={value.rating}
                title={value.title}
                shortDesc={value.description}
                onClick={() => router.push(`/foods/${value.id}`)}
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
      </SectionCard>
    </Layout>
  );
}
