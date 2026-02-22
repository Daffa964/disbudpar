'use client';

import Layout from '../components/layouts';
import SectionCard from '../components/ContentSection';
import MockCultures from '../api/mocks/cultures.json';
import CustomCard from '../components/CustomCard';
import { WeatherBarTypeTwo } from '../components/WeatherBar';
import { SearchBar } from '../components/SearchBar';
import { useRouter } from 'next/navigation';

export default function Cultures() {
  const router = useRouter();
  return (
    <Layout>
      <WeatherBarTypeTwo />
      <SearchBar />
      <SectionCard
        titleSection={'Adat dan Budaya di Kudus'}
        subTitleSection={'Yuk kenali lebih dalam adat dan budaya di Kudus!'}
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 text-primary">
          {MockCultures.map((value, i) => {
            return (
              <CustomCard
                key={i}
                image={value?.image}
                title={value.title}
                shortDesc={value.description}
                onClick={() => router.push(`/cultures/${value.id}`)}
              />
            );
          })}
          <CustomCard
            image={
              'https://batikkudus.com/wp-content/uploads/elementor/thumbs/parijotho-p20ia8z3p25d8tgi0loz1wavrcwate5q3t06wdbsmk.jpg'
            }
            title={'Motif Batik Kudus'}
            shortDesc={
              'Batik Kudus yang dibuat oleh pengrajin etnis Cina dikenal dengan batik nyonya atau batik saudagaran, mempunyai ciri khas kehalusan dan kerumitan isen-isennya'
            }
          />
          <CustomCard
            image={
              'https://i.pinimg.com/originals/f0/ff/4d/f0ff4d54d8205e5f9defffd9355ca504.jpg'
            }
            title={'Pakaian Adat Kudusan'}
            shortDesc={
              'Pakaian adat Kudusan untuk laki-laki, berupa atasan baju koko, bawahan sarung batik, serta iket kepala. Sedangkan untuk perempuan, mengenakan ...'
            }
          />
          <CustomCard
            image={
              'https://asset.kompas.com/crops/gCHDQLFz5HZ8zKTBrTcE5lNLang=/0x0:0x0/1200x800/data/photo/2023/07/03/64a2aea4924c3.jpg'
            }
            title={'Pusaka Keris Cintoko'}
            shortDesc={
              'Ritual penjamasan senjata kuno yang diperkirakan berusia sekitar 600 tahun itu dikerjakan oleh para ahli jamas pusaka. Tradisi mensucikan pusaka warisan salah satu ...'
            }
          />
          <CustomCard
            image={
              'https://zonanews.id/wp-content/uploads/2024/09/72c4682f-2638-4f36-9513-39ec5379dfd4-scaled.jpeg'
            }
            title={'Barongan Kudus'}
            shortDesc={
              'Barongan Kudus merupakan salah satu bentuk kebudayaan Jenis Reog Ponorogo yang berada dan berkembang di Kudus, Jawa Tengah ...'
            }
          />
          <CustomCard
            image={
              'https://osccdn.medcom.id/images/content/2021/10/22/82defede613930b2c58ad1cc9c211955.jpg'
            }
            title={'Tari Kretek'}
            shortDesc={
              'Tari Kretek adalah tarian khas Kudus yang menggambarkan proses pembuatan rokok kretek. Tarian ini diciptakan oleh Ibu Endang Tony Supriyadi pada tahun 1985 ...'
            }
          />
        </div>
      </SectionCard>
    </Layout>
  );
}
