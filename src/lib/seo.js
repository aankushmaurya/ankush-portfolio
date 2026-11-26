export const SITE_URL = "https://ankushmaurya.vercel.app";

const OG_IMAGE = {
  url: "/Mylogo.png",
  width: 1200,
  height: 630,
  alt: "Ankush Maurya – Full Stack Developer Lucknow",
};

/**
 * Per-page metadata. Each route gets its own title, description and
 * canonical URL (child pages must not inherit the homepage canonical).
 */
export function pageMetadata({ title, description, path = "/" }) {
  const fullTitle = title ? `${title} | Ankush Maurya` : "Ankush Maurya | Full Stack Developer Lucknow";
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "Ankush Maurya Portfolio",
      images: [OG_IMAGE],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
