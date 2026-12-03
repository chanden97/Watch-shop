import rolex1 from "../assets/watch/rolex/rolex1.png";
import omega1 from "../assets/watch/omega/om1.webp";
import seikoAuto from "../assets/watch/seiko/images.jpg";
import casioDigital from "../assets/watch/casio/image.avif";
import tissotDress from "../assets/watch/tissot/tissot-t1274071105100_1.jpg";
import appleWatch from "../assets/watch/apple-watch/ap1.webp";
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
];

export default watches;