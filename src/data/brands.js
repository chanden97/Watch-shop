import rolex1 from "../assets/watch/rolex/rolex1.png";
import omega1 from "../assets/watch/omega/om1.webp";
import seikoAuto from "../assets/watch/seiko/images.jpg";
import tissotPrx from "../assets/watch/tissot/Tissot_PRX_Powermatic_80_T137.407.11.041.00_rannekello_1000x.webp";
import casioDigital from "../assets/watch/casio/image.avif";
import appleWatch from "../assets/watch/apple-watch/ap1.webp";

const brands = [
  {
    id: "rolex",
    name: "Rolex",
    origin: "Switzerland",
    tagline: "Iconic luxury & precision",
    image: rolex1,
  },
  {
    id: "omega",
    name: "Omega",
    origin: "Switzerland",
    tagline: "Master chronographs & divers",
    image: omega1,
  },
  {
    id: "seiko",
    name: "Seiko",
    origin: "Japan",
    tagline: "Refined mechanical craft",
    image: seikoAuto,
  },
  {
    id: "tissot",
    name: "Tissot",
    origin: "Switzerland",
    tagline: "Timeless Swiss heritage",
    image: tissotPrx,
  },
  {
    id: "casio",
    name: "Casio",
    origin: "Japan",
    tagline: "Durable everyday icons",
    image: casioDigital,
  },
  {
    id: "apple",
    name: "Apple",
    origin: "United States",
    tagline: "Modern smart timepieces",
    image: appleWatch,
  },
];

export default brands;
