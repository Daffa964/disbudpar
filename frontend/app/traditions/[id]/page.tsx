'use client';

import Layout from '../../components/layouts';
import { WeatherBarTypeTwo } from '../../components/WeatherBar';
import ContentSection from '../../components/ContentSection';
import { InstagramEmbed, YouTubeEmbed } from 'react-social-media-embed';
import MockTraditions from '../../api/mocks/traditions.json';
import Custom404 from '../../not-found';

export default function DetailTraditions({
  params,
}: {
  params: { id: number };
}) {
  const data = MockTraditions;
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
        </div>
      </div>

      <div className="md:mx-20">
        <ContentSection
          titleSection={result.title}
          subTitleSection={'Mengenal tradisi di Kudus'}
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
          titleSection={`Lihat Tradisi ${result.title}`}
          subTitleSection={`Menarik kan? Yuk kenali lebih dalam!`}
        >
          <div className="flex flex-col md:flex-row items-start justify-center gap-10 mt-10">
            {result.feed_ig.map((url, index) => (
              <InstagramEmbed key={index} url={url} width={328} />
            ))}
          </div>
        </ContentSection>

        <ContentSection
          titleSection={`Lihat Kilas Balik ${result.title}`}
          subTitleSection={'Seperti ini tradisi dandangan'}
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
          titleSection={'Fakta Menarik'}
          subTitleSection={'Ternyata..'}
        >
          <p className="mt-3 text-justify whitespace-pre-line">
            {result.facts}
          </p>
        </ContentSection>
      </div>
    </Layout>
  );
}
