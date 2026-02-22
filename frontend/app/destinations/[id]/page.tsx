'use client';

import { MapPin, Star } from 'lucide-react';
import Layout from '../../components/layouts';
import { WeatherBarTypeTwo } from '../../components/WeatherBar';
import ContentSection from '../../components/ContentSection';
import { Button } from '@digital-tourism/ui-components';
import { InstagramEmbed, YouTubeEmbed } from 'react-social-media-embed';
import MockDestinations from '../../api/mocks/destinations.json';
import { CarouselVideos } from '../../components/CarouselHeader';
import { SearchBar } from '../../components/SearchBar';

export default function DetailDestination({
  params,
}: {
  params: { id: number };
}) {
  const data = MockDestinations;

  const result = data.find((item) => item.id === Number(params.id));

  if (!result) {
    return (
      <Layout>
        <h2>Destination not found</h2>
      </Layout>
    );
  }

  return (
    <Layout>
      <WeatherBarTypeTwo />
      <SearchBar />
      <div className="bg-[url('/images/img-1.jpg')] bg-cover bg- min-h-[30rem] lg:h-[694px] rounded-3xl mt-20 relative">
        <div className=" block lg:flex justify-between h-full items-end">
          <div className="font-bold text-white md:p-20 ml-6 mb-14 md:mb-0 absolute bottom-0">
            <div className="capitalize text-xl md:text-4xl">{result.title}</div>
          </div>
          <div className="bg-primary rounded-br-3xl rounded-tl-full p-10 md:p-16 absolute bottom-0 right-0">
            <div className="flex items-center gap-x-2 font-bold text-white mt-8 mb-3 ml-4">
              <Star size={28} />
              <div className="font-bold text-sm md:text-xl">{result.rating}</div>
            </div>
            <div className="flex items-center gap-x-2 font-bold text-white ml-4">
              <MapPin size={28} />
              <div className="font-bold text-sm md:text-xl">0.8 km</div>
            </div>
          </div>
        </div>
      </div>

      <div className="md:mx-20">
        <ContentSection
          titleSection={result.title}
          subTitleSection={'Yuk Kenalan lebih dekat!'}
        >
          <p className="mt-3 text-justify">{result.description}</p>
        </ContentSection>

        {/* <ContentSection
          titleSection={'Kenalan Lebih Dekat'}
          subTitleSection={'Lihat video untuk experience yang maksimal'}
        >
          <Carousel className="w-full mt-5">
            <CarouselContent className="-ml-1">
              {result.video.map((videoUrl, index) => (
                <CarouselItem
                  key={index}
                  className="pl-1 md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1">
                    <YouTubeEmbed
                      url={videoUrl}
                      width={500}
                      height={200}
                      style={{ borderRadius: '16px' }}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <CarouselVideos />
        </ContentSection> */}

        <ContentSection
          titleSection={'Sejarah Tempat Wisata'}
          subTitleSection={'Untold Moment'}
        >
          <p className="mt-3 text-justify">{result.history}</p>
        </ContentSection>

        <ContentSection
          titleSection={'Inspirasi Momen'}
          subTitleSection={'Abadikan momenmu disini seperti mereka!'}
        >
          <div className="flex flex-col md:flex-row items-start justify-center gap-10 mt-10">
            {result.feed_ig.map((url, index) => (
              <InstagramEmbed key={index} url={url} width={328} />
            ))}
          </div>
        </ContentSection>

        <ContentSection
          titleSection={'Lihat Apa Kata Mereka'}
          subTitleSection={'Lihatlah keseruan wisatawan yang berada di lokasi!'}
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-10">
            {result.youtube_short.map((url, index) => (
              <YouTubeEmbed
                key={index}
                url={url}
                width={325}
                height={580}
                style={{ borderRadius: '16px' }}
              />
            ))}
          </div>
        </ContentSection>

        <ContentSection
          titleSection={'Mengapa Harus Kesini?'}
          subTitleSection={
            'Jangan pernah melewatkan destinasi wisata ini di Kudus!'
          }
        >
          <p className="mt-3 text-justify">{result.reason}</p>
        </ContentSection>

        <ContentSection
          titleSection={'Lokasi akan tertampil di peta berikut'}
          subTitleSection={''}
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
