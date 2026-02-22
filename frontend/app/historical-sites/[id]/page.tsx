'use client';

import { MapPin, Star } from 'lucide-react';
import Layout from '../../components/layouts';
import { WeatherBarTypeTwo } from '../../components/WeatherBar';
import ContentSection from '../../components/ContentSection';
import { Button } from '@digital-tourism/ui-components';
import { InstagramEmbed } from 'react-social-media-embed';
import MockHistoricalSites from '../../api/mocks/historical-sites.json';
import Custom404 from '../../not-found';
import { useRouter } from 'next/navigation';

export default function DetailHistoricalSites({
  params,
}: {
  params: { id: number };
}) {
  const router = useRouter();
  const data = MockHistoricalSites;
  const result = data.find((item) => item.id === Number(params.id));

  if (!result) {
    return <Custom404 />;
  }

  return (
    <Layout>
      <WeatherBarTypeTwo />
      <div
        className="bg-cover bg-center min-h-96 lg:h-[694px] rounded-3xl mt-20"
        style={{
          backgroundImage: `url(${result.image})`,
        }}
      >
        <div className=" block lg:flex justify-between h-full items-end">
          <div className="font-bold text-white p-20">
            <div className="capitalize text-4xl">{result.title}</div>
          </div>
          <div className="bg-primary rounded-tl-full p-16 hidden md:block">
            <div className="flex items-center gap-2 font-bold text-white mt-5 mb-3">
              <Star size={28} />
              <div className="font-bold text-xl">{result.rating}</div>
            </div>
            <div className="flex items-center gap-2 font-bold text-white">
              <MapPin size={28} />
              <div className="font-bold text-xl">0.8 km</div>
            </div>
          </div>
        </div>
      </div>

      <div className="md:mx-20">
        <ContentSection
          titleSection={result.title}
          subTitleSection={'Apa yang membuatnya beda dari daerah lain?'}
        >
          <p className="mt-3 text-justify whitespace-pre-line">
            {result.description}
          </p>
        </ContentSection>

        <ContentSection
          titleSection={`Sejarah ${result.title}`}
          subTitleSection={'Untold Moment'}
        >
          <p className="mt-3 text-justify">{result.history}</p>
        </ContentSection>

        <ContentSection
          titleSection={`Lihat ${result.title} lebih dekat!`}
          subTitleSection={`Menarik kan? Yuk coba!`}
        >
          <div className="flex flex-col md:flex-row items-start justify-center gap-10 mt-10">
            {result.feed_ig.map((url, index) => (
              <InstagramEmbed key={index} url={url} width={328} />
            ))}
          </div>
        </ContentSection>

        <ContentSection
          titleSection={`Filosofis ${result.title}`}
          subTitleSection={''}
        >
          <p className="mt-3 text-justify whitespace-pre-line">
            {result.philosophical}
          </p>
        </ContentSection>

        <ContentSection
          titleSection={'Fakta Menarik'}
          subTitleSection={'Ternyata..'}
        >
          <p className="mt-3 text-justify whitespace-pre-line">
            {result.facts}
          </p>
        </ContentSection>

        <ContentSection
          titleSection={`Lokasi ${result.title}`}
          subTitleSection={'Lokasi akan tertampil di peta berikut'}
        >
          <div className="relative flex items-center justify-center mt-10">
            <iframe
              width="900"
              height="450"
              loading="lazy"
              src={result.location}
            ></iframe>
            <Button
              className="absolute bottom-10"
              onClick={() => window.open(result.location, '_blank')}
            >
              Route Google Maps
            </Button>
          </div>
        </ContentSection>
      </div>
    </Layout>
  );
}
