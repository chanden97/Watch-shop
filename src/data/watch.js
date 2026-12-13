import rolex1 from "../assets/watch/rolex/rolex1.png";
import rolex2 from "../assets/watch/rolex/rolex2.jpg";
import rolex3 from "../assets/watch/rolex/rolex3.jpg";
import rolex4 from "../assets/watch/rolex/rolex4.avif";
import rolex5 from "../assets/watch/rolex/rolex5.avif";
import rolex7 from "../assets/watch/rolex/rolex7.avif";
import rolex8 from "../assets/watch/rolex/rolex8.jpg";
import rolex9 from "../assets/watch/rolex/rolex9.webp";

import omega1 from "../assets/watch/omega/om1.webp";
import omega2 from "../assets/watch/omega/om2.png";
import omega3 from "../assets/watch/omega/om3.jpg";
import omega4 from "../assets/watch/omega/om4.jpg";
import omega5 from "../assets/watch/omega/om5.jpg";
import omega6 from "../assets/watch/omega/om6.webp";

import seikoAuto from "../assets/watch/seiko/images.jpg";
import seikoDiver from "../assets/watch/seiko/SRPL79K1.webp";
import seikoMechanical from "../assets/watch/seiko/SSK003K-seiko-skx-sports-42.5mm.jpg";
import seikoClassic from "../assets/watch/seiko/30271795-c.webp";
import seikoDress from "../assets/watch/seiko/images (1).jpg";

import casioDigital from "../assets/watch/casio/image.avif";
import casioQuartz from "../assets/watch/casio/A158WEA-7EF.webp";
import casioClassic from "../assets/watch/casio/MTP-B145D-3AVEF_1_CASIO_ce9127b3-3792-4d8f-be6c-3feeeb15ace8.webp";
import casioSports from "../assets/watch/casio/F-91WF-1A.avif";
import casioEdifice from "../assets/watch/casio/CopyofProducttemplate_6_415e8157-89b2-4921-802b-885fae5a643b.webp";
import casioGshock1 from "../assets/watch/casio/image (1).avif";
import casioGshock2 from "../assets/watch/casio/image (2).avif";
import casioGshock3 from "../assets/watch/casio/image (3).avif";
import casioRetro from "../assets/watch/casio/images.jpg";
import casioPro from "../assets/watch/casio/img.avif";
import casioSteel from "../assets/watch/casio/isevx8u5t1suiyxvo4xyi5jgyrggwv76.webp";

import tissotDress from "../assets/watch/tissot/tissot-t1274071105100_1.jpg";
import tissotPrx from "../assets/watch/tissot/Tissot_PRX_Powermatic_80_T137.407.11.041.00_rannekello_1000x.webp";
import tissotChrono from "../assets/watch/tissot/T1494171101100-40mm.jpg";
import tissotShadow from "../assets/watch/tissot/164bc249-a604-453d-ae87-206b6f83d69a_T150-417-37-057-00_Shadow.webp";
import tissotHeritage from "../assets/watch/tissot/download_9c040c19-b377-47c5-8d57-7408b4375692.webp";
import tissotSeastar from "../assets/watch/tissot/images (1).jpg";
import tissotLeLocle from "../assets/watch/tissot/images (2).jpg";
import tissotClassic from "../assets/watch/tissot/images (3).jpg";
import tissotSport from "../assets/watch/tissot/images.jpg";

import appleWatch from "../assets/watch/apple-watch/ap1.webp";
import appleUltra from "../assets/watch/apple-watch/ap2.png";

const watches = [
  {
    id: 1,
    name: "Submariner",
    brand: "Rolex",
    type: "Luxury",
    price: 8500,
    image: rolex1,
    rating: 4.9,
    description:
      "A timeless luxury watch designed with elegance and precision.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "300m",
  },
  {
    id: 2,
    name: "Speedmaster",
    brand: "Omega",
    type: "Chronograph",
    price: 6200,
    image: omega1,
    rating: 4.8,
    description:
      "A professional chronograph combining classic design and performance.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "50m",
  },
  {
    id: 3,
    name: "Presage",
    brand: "Seiko",
    type: "Automatic",
    price: 450,
    image: seikoAuto,
    rating: 4.7,
    description:
      "Beautiful automatic watch with Japanese craftsmanship.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "100m",
  },
  {
    id: 4,
    name: "G-Shock Classic",
    brand: "Casio",
    type: "Digital",
    price: 150,
    image: casioDigital,
    rating: 4.6,
    description:
      "Durable digital watch designed for sports and everyday use.",
    movement: "Quartz",
    case: "Resin",
    strap: "Resin",
    waterResistance: "200m",
  },
  {
    id: 5,
    name: "Gentleman",
    brand: "Tissot",
    type: "Dress",
    price: 750,
    image: tissotDress,
    rating: 4.7,
    description:
      "Elegant dress watch suitable for formal occasions.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "100m",
  },
  {
    id: 6,
    name: "Apple Watch Series",
    brand: "Apple",
    type: "Smart Watch",
    price: 499,
    image: appleWatch,
    rating: 4.8,
    description:
      "Modern smartwatch with fitness and communication features.",
    movement: "Digital",
    case: "Aluminum",
    strap: "Silicone",
    waterResistance: "50m",
  },
  {
    id: 7,
    name: "Classic Mechanical",
    brand: "Seiko",
    type: "Mechanical",
    price: 680,
    image: seikoMechanical,
    rating: 4.5,
    description:
      "Classic mechanical watch with a sophisticated appearance.",
    movement: "Mechanical",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "100m",
  },
  {
    id: 8,
    name: "Sport Pro",
    brand: "Casio",
    type: "Sports",
    price: 220,
    image: casioSports,
    rating: 4.5,
    description:
      "Sport-focused watch designed for active lifestyles.",
    movement: "Quartz",
    case: "Resin",
    strap: "Rubber",
    waterResistance: "200m",
  },
  {
    id: 9,
    name: "Seamaster Diver 300M",
    brand: "Omega",
    type: "Diving",
    price: 5400,
    image: omega2,
    rating: 4.9,
    description:
      "Professional diving watch engineered with ceramic bezel and superior water resistance.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "300m",
  },
  {
    id: 10,
    name: "PRX Powermatic 80",
    brand: "Tissot",
    type: "Automatic",
    price: 695,
    image: tissotPrx,
    rating: 4.8,
    description:
      "Integrated-bracelet Swiss automatic timepiece with an 80-hour power reserve.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 11,
    name: "Vintage A158",
    brand: "Casio",
    type: "Quartz",
    price: 85,
    image: casioQuartz,
    rating: 4.6,
    description:
      "Retro stainless-steel quartz timepiece with crisp everyday practicality.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "30m",
  },
  {
    id: 12,
    name: "Datejust 41",
    brand: "Rolex",
    type: "Luxury",
    price: 10800,
    image: rolex2,
    rating: 5.0,
    description:
      "Signature luxury timepiece featuring fluted bezel styling and chronometer precision.",
    movement: "Automatic",
    case: "Oystersteel & Gold",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 13,
    name: "Prospex Diver",
    brand: "Seiko",
    type: "Diving",
    price: 520,
    image: seikoDiver,
    rating: 4.7,
    description:
      "Built for underwater reliability with luminous markers and unidirectional bezel.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Silicone",
    waterResistance: "200m",
  },
  {
    id: 14,
    name: "PR516 Chronograph",
    brand: "Tissot",
    type: "Chronograph",
    price: 540,
    image: tissotChrono,
    rating: 4.7,
    description:
      "Motorsport-inspired Swiss chronograph with tachymeter scale and sapphire crystal.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 15,
    name: "Apple Watch Ultra",
    brand: "Apple",
    type: "Smart Watch",
    price: 799,
    image: appleUltra,
    rating: 4.9,
    description:
      "Rugged titanium smartwatch built for endurance, navigation, and daily connectivity.",
    movement: "Digital",
    case: "Titanium",
    strap: "Alpine Loop",
    waterResistance: "100m",
  },
  {
    id: 16,
    name: "Classic Quartz MTP",
    brand: "Casio",
    type: "Quartz",
    price: 110,
    image: casioClassic,
    rating: 4.5,
    description:
      "Minimalist analog quartz watch with brushed steel case and clean dial.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "50m",
  },
  {
    id: 17,
    name: "Day-Date 40",
    brand: "Rolex",
    type: "Luxury",
    price: 14500,
    image: rolex3,
    rating: 5.0,
    description:
      "Prestigious gold-finished chronometer crafted for timeless elegance.",
    movement: "Automatic",
    case: "18k Gold",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 18,
    name: "GMT-Master II",
    brand: "Rolex",
    type: "Automatic",
    price: 12400,
    image: rolex4,
    rating: 4.9,
    description:
      "Dual-time-zone luxury watch engineered for international travelers.",
    movement: "Automatic",
    case: "Oystersteel",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 19,
    name: "Cosmograph Daytona",
    brand: "Rolex",
    type: "Chronograph",
    price: 16200,
    image: rolex5,
    rating: 5.0,
    description:
      "High-performance motorsport chronograph with tachymetric bezel.",
    movement: "Automatic",
    case: "Oystersteel",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 20,
    name: "Oyster Perpetual 41",
    brand: "Rolex",
    type: "Dress",
    price: 7800,
    image: rolex7,
    rating: 4.8,
    description:
      "Clean, versatile dress timepiece with classic Oyster architecture.",
    movement: "Automatic",
    case: "Oystersteel",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 21,
    name: "Yacht-Master 40",
    brand: "Rolex",
    type: "Diving",
    price: 13200,
    image: rolex8,
    rating: 4.9,
    description:
      "Nautical luxury watch built with bidirectional bezel and superior legibility.",
    movement: "Automatic",
    case: "Oystersteel & Platinum",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 22,
    name: "Explorer II",
    brand: "Rolex",
    type: "Sports",
    price: 10400,
    image: rolex9,
    rating: 4.8,
    description:
      "Rugged adventure watch with 24-hour display and high-contrast markers.",
    movement: "Automatic",
    case: "Oystersteel",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 23,
    name: "Aqua Terra 150M",
    brand: "Omega",
    type: "Dress",
    price: 5800,
    image: omega3,
    rating: 4.8,
    description:
      "Refined everyday dress timepiece combining maritime heritage and precision.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "150m",
  },
  {
    id: 24,
    name: "Constellation Co-Axial",
    brand: "Omega",
    type: "Luxury",
    price: 6900,
    image: omega4,
    rating: 4.9,
    description:
      "Iconic luxury watch recognized for its signature claws and refined dial.",
    movement: "Automatic",
    case: "Stainless Steel & Gold",
    strap: "Metal",
    waterResistance: "50m",
  },
  {
    id: 25,
    name: "De Ville Prestige",
    brand: "Omega",
    type: "Mechanical",
    price: 4700,
    image: omega5,
    rating: 4.7,
    description:
      "Slim mechanical watch with classical styling and timeless proportions.",
    movement: "Mechanical",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "30m",
  },
  {
    id: 26,
    name: "Planet Ocean 600M",
    brand: "Omega",
    type: "Diving",
    price: 6600,
    image: omega6,
    rating: 4.9,
    description:
      "Deep-sea diving instrument with helium escape valve and luminous hands.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "600m",
  },
  {
    id: 27,
    name: "Seiko 5 Sports",
    brand: "Seiko",
    type: "Sports",
    price: 340,
    image: seikoClassic,
    rating: 4.6,
    description:
      "Dependable automatic sports watch designed for everyday versatility.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 28,
    name: "Cocktail Time",
    brand: "Seiko",
    type: "Dress",
    price: 480,
    image: seikoDress,
    rating: 4.8,
    description:
      "Sunburst-dial dress timepiece inspired by classic Tokyo craftsmanship.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "50m",
  },
  {
    id: 29,
    name: "Edifice Chrono",
    brand: "Casio",
    type: "Chronograph",
    price: 195,
    image: casioEdifice,
    rating: 4.6,
    description:
      "Precision steel chronograph engineered for speed and modern style.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "100m",
  },
  {
    id: 30,
    name: "G-Shock Stealth",
    brand: "Casio",
    type: "Digital",
    price: 165,
    image: casioGshock1,
    rating: 4.7,
    description:
      "Shock-resistant digital watch built to withstand demanding conditions.",
    movement: "Quartz",
    case: "Resin",
    strap: "Resin",
    waterResistance: "200m",
  },
  {
    id: 31,
    name: "G-Shock Urban",
    brand: "Casio",
    type: "Sports",
    price: 180,
    image: casioGshock2,
    rating: 4.6,
    description:
      "Bold analog-digital sports timepiece with rugged bezel architecture.",
    movement: "Quartz",
    case: "Carbon & Resin",
    strap: "Resin",
    waterResistance: "200m",
  },
  {
    id: 32,
    name: "G-Shock Mudmaster",
    brand: "Casio",
    type: "Sports",
    price: 290,
    image: casioGshock3,
    rating: 4.8,
    description:
      "Heavy-duty outdoor watch designed for mud, dust, and impact resistance.",
    movement: "Quartz",
    case: "Resin",
    strap: "Rubber",
    waterResistance: "200m",
  },
  {
    id: 33,
    name: "Retro Digital Gold",
    brand: "Casio",
    type: "Digital",
    price: 95,
    image: casioRetro,
    rating: 4.5,
    description:
      "Iconic vintage digital watch with timeless retro appeal.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "30m",
  },
  {
    id: 34,
    name: "G-Shock Pro Carbon",
    brand: "Casio",
    type: "Digital",
    price: 240,
    image: casioPro,
    rating: 4.7,
    description:
      "Lightweight carbon-core digital watch built for performance and comfort.",
    movement: "Quartz",
    case: "Carbon",
    strap: "Resin",
    waterResistance: "200m",
  },
  {
    id: 35,
    name: "Enticer Steel",
    brand: "Casio",
    type: "Quartz",
    price: 125,
    image: casioSteel,
    rating: 4.5,
    description:
      "Refined everyday quartz watch with polished steel bracelet.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "50m",
  },
  {
    id: 36,
    name: "Supersport Shadow",
    brand: "Tissot",
    type: "Chronograph",
    price: 590,
    image: tissotShadow,
    rating: 4.8,
    description:
      "Dark-finished Swiss chronograph with bold sport presence.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "100m",
  },
  {
    id: 37,
    name: "Heritage Visodate",
    brand: "Tissot",
    type: "Mechanical",
    price: 720,
    image: tissotHeritage,
    rating: 4.7,
    description:
      "Vintage-inspired Swiss mechanical watch celebrating classic design.",
    movement: "Mechanical",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "30m",
  },
  {
    id: 38,
    name: "Seastar 1000",
    brand: "Tissot",
    type: "Diving",
    price: 825,
    image: tissotSeastar,
    rating: 4.8,
    description:
      "High-water-resistance Swiss dive watch with rotating bezel.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Metal",
    waterResistance: "300m",
  },
  {
    id: 39,
    name: "Le Locle Automatic",
    brand: "Tissot",
    type: "Automatic",
    price: 675,
    image: tissotLeLocle,
    rating: 4.8,
    description:
      "Classic Roman-numeral automatic timepiece honoring Swiss horology.",
    movement: "Automatic",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "30m",
  },
  {
    id: 40,
    name: "Everytime Classic",
    brand: "Tissot",
    type: "Quartz",
    price: 350,
    image: tissotClassic,
    rating: 4.6,
    description:
      "Minimalist Swiss quartz dress watch tailored for daily wear.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "30m",
  },
  {
    id: 41,
    name: "T-Sport Chrono XL",
    brand: "Tissot",
    type: "Sports",
    price: 460,
    image: tissotSport,
    rating: 4.7,
    description:
      "Oversized sporty Swiss timepiece with crisp dial readability.",
    movement: "Quartz",
    case: "Stainless Steel",
    strap: "Leather",
    waterResistance: "100m",
  },
];

export default watches;
