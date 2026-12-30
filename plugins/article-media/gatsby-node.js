const path = require("node:path");
const { parse } = require("node-html-parser");
const sharp = require("sharp");

const imageRoot = path.resolve("static/images");

async function prepareImages(html) {
  if (!html?.includes("<img")) return html;

  // Replace only the image tags so raw HTML, code samples and captions survive.
  const images = parse(html).querySelectorAll("img");
  let result = "";
  let offset = 0;
  for (const [index, image] of images.entries()) {
    const [start, end] = image.range;
    const src = image.getAttribute("src")?.split(/[?#]/)[0];
    if (
      src?.startsWith("/images/") &&
      !image.hasAttribute("width") &&
      !image.hasAttribute("height")
    ) {
      const file = path.resolve("static", src.slice(1));
      if (file.startsWith(imageRoot + path.sep)) {
        const { width, height } = await sharp(file).metadata();
        image.setAttribute("width", String(width));
        image.setAttribute("height", String(height));
      }
    }

    // Keep the lead image and any adjacent opening illustrations eager.
    const opening =
      index === 0 ||
      html
        .slice(0, start)
        .replace(/<[^>]+>/g, "")
        .trim().length < 500;
    image.setAttribute("loading", opening ? "eager" : "lazy");
    result += html.slice(offset, start) + image.toString();
    offset = end;
  }
  return result + html.slice(offset);
}

exports.createResolvers = ({ createResolvers }) => {
  createResolvers({
    MarkdownRemark: {
      html: {
        async resolve(source, args, context, info) {
          const html = await info.originalResolver(source, args, context, info);
          return prepareImages(html);
        },
      },
    },
  });
};
