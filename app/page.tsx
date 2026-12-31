import { load } from "../lib/data";
import { site } from "../lib/site";
import Portfolio from "./portfolio";
export const revalidate = 3600;
export async function generateMetadata() {
  const { seo } = await load();
  return {
    metadataBase: site,
    ...seo,
    alternates: { canonical: "/" },
    openGraph: { ...seo, url: site.href, type: "profile" },
    twitter: { card: "summary_large_image", ...seo },
  };
}
export default async function Home() {
  const data = await load(),
    p = data.settings;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    url: site.href,
    jobTitle: p.job,
    image: p.image,
    description: p.bio,
    homeLocation: { "@type": "Place", name: p.location },
    sameAs: data.social.map((s) => s.url),
    knowsAbout: p.topics,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replaceAll("<", "\\u003c"),
        }}
      />
      <Portfolio data={data} />
    </>
  );
}
