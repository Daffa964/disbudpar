'use client';

import Layout from '../components/layouts';
import { WeatherBarTypeTwo } from '../components/WeatherBar';
import { SearchBar } from '../components/SearchBar';
import ContentSection from '../components/ContentSection';
import SectionQuestion from '../components/SectionQuestion';
import MockEvents from '../api/mocks/events.json';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@digital-tourism/ui-components';
import { CarouselHeader } from '../components/CarouselHeader';

export default function Events() {
  return (
    <Layout>
      <WeatherBarTypeTwo />
      <SearchBar />
      <CarouselHeader className="mt-5" withWeather={false} />
      <ContentSection
        titleSection={'Kalender Event'}
        subTitleSection={
          'Yuk kenali  Event di Kudus lebih dalam! ada banyak hal yang menarik loh!'
        }
      >
        <Carousel className="w-full mt-4">
          <CarouselContent className="gap-10 pb-10">
            {MockEvents.map((val, i) => {
              return (
                <CarouselItem
                  key={i}
                  className="mt-4 bg-white rounded-3xl shadow md:basis-1/2 lg:basis-1/3 h-fit"
                >
                  <div
                    className="bg-cover bg-center rounded-3xl"
                    style={{
                      backgroundImage: `url(${val.image})`,
                    }}
                  >
                    <p className="font-bold text-white py-20 text-center text-4xl capitalize">
                      {val.mounts}
                    </p>
                  </div>
                  {val.events.map((event, i) => {
                    const lastIndex = val.events.length - 1 == i;
                    return (
                      <div
                        key={i}
                        className={`mx-20 py-8 -space-y-1 ${
                          lastIndex ? '' : 'border-b'
                        }`}
                      >
                        <p className="font-bold">{event.name}</p>
                        <p>{event.location}</p>
                      </div>
                    );
                  })}
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </ContentSection>
      <SectionQuestion />
    </Layout>
  );
}
