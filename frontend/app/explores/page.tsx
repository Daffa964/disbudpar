'use client';

import Layout from '../components/layouts';
import SectionCardDestinations from '../components/ContentSection';
import MockExplores from '../api/mocks/explores.json';
import { Card, CardHeader } from '@digital-tourism/ui-components';
import { SearchBar } from '../components/SearchBar';
import SectionQuestion from '../components/SectionQuestion';
import Image from 'next/image';
import { WeatherBarTypeTwo } from '../components/WeatherBar';
import { useRouter } from 'next/navigation';

export default function Explores() {
  const router = useRouter();
  return (
    <Layout>
      <WeatherBarTypeTwo />
      <SearchBar />
      <SectionCardDestinations
        titleSection={'Telusuri Hal Menarik di Kudus Lainnya'}
        subTitleSection={
          'Yuk kenali Kudus lebih dalam! ada banyak hal yang menarik loh!'
        }
      >
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {MockExplores.slice(0, 6).map((value, i) => {
            return (
              <Card
                key={i}
                className="w-auto shadow border-0 hover:cursor-pointer hover:shadow-2xl relative"
                onClick={() => router.push(`${value.link}`)}
              >
                <CardHeader className="p-0">
                  <div className="w-full h-80 rounded-lg">
                    <Image
                      src={value.image}
                      className="w-full h-full rounded-lg"
                      width={500}
                      height={500}
                      style={{
                        objectFit: 'cover',
                      }}
                      alt="Image"
                    />
                    <div className="absolute bottom-6 flex flex-col items-center justify-center w-full text-white">
                      <p className="font-bold font-sans mx-2 uppercase text-4xl">
                        {value.title}
                      </p>
                      <p className="mx-2 text-8xl font-qwitcherQrypen">
                        {value.shortDesc}
                      </p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </SectionCardDestinations>
      <SectionQuestion />
    </Layout>
  );
}
