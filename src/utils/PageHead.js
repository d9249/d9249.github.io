import * as React from "react";
import { graphql, useStaticQuery } from "gatsby";

export default function PageHead({
  location,
  title,
  description,
  image,
  type = "website",
}) {
  const { site } = useStaticQuery(graphql`
    query ShareSiteUrl {
      site {
        siteMetadata {
          siteUrl
        }
      }
    }
  `);
  const { siteUrl } = site.siteMetadata;
  const url = new URL(location.pathname, siteUrl).href;
  const cover = /^\/images\/.+\.(?:png|jpe?g|webp)$/i.test(image)
    ? image
    : "/images/blog/share.png";
  const imageUrl = new URL(cover, siteUrl).href;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:url" content={url} />
    </>
  );
}
