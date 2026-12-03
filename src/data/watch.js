import rolex1 from "../assets/watch/rolex/rolex1.png";
import rolex2 from "../assets/watch/rolex/rolex2.jpg";
import omega1 from "../assets/watch/omega/om1.webp";
import omega2 from "../assets/watch/omega/om2.png";
import seikoAuto from "../assets/watch/seiko/images.jpg";
import seikoDiver from "../assets/watch/seiko/SRPL79K1.webp";
import casioDigital from "../assets/watch/casio/image.avif";
import casioQuartz from "../assets/watch/casio/A158WEA-7EF.webp";
import casioClassic from "../assets/watch/casio/MTP-B145D-3AVEF_1_CASIO_ce9127b3-3792-4d8f-be6c-3feeeb15ace8.webp";
import tissotDress from "../assets/watch/tissot/tissot-t1274071105100_1.jpg";
import tissotPrx from "../assets/watch/tissot/Tissot_PRX_Powermatic_80_T137.407.11.041.00_rannekello_1000x.webp";
import tissotChrono from "../assets/watch/tissot/T1494171101100-40mm.jpg";
import appleWatch from "../assets/watch/apple-watch/ap1.webp";
import appleUltra from "../assets/watch/apple-watch/ap2.png";
import seikoMechanical from "../assets/watch/seiko/SSK003K-seiko-skx-sports-42.5mm.jpg";
import casioSports from "../assets/watch/casio/F-91WF-1A.avif";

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
];

export default watches;