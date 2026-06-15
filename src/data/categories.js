import grilledChickenImg from "../assets/images/grilled-chicken.jpg";
import broastedImg from "../assets/images/broasted.jpg";

export const categories = [
  {
    id: "snacks",
    name: "سناكات",
    path: "/menu/snacks",
    image: "https://tse2.mm.bing.net/th/id/OIP.pgnca8528B9RUZU1MS2fRgHaE8?pid=Api&h=220&P=0",
  },
  {
    id: "shawarma",
    name: "شاورما",
    path: "/shawarma",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
  },
  {
    id: "broasted",
    name: "بروستد",
    path: "/menu/broasted",
    image: broastedImg,
  },
  {
    id: "grilled-chicken",
    name: "فروج مشوي",
    path: "/menu/grilled-chicken",
    image: grilledChickenImg,
  },
];

export const shawarmaTypes = [
  {
    id: "meat",
    name: "شاورما لحمة",
    path: "/menu/shawarma/meat",
  },
  {
    id: "chicken",
    name: "شاورما دجاج",
    path: "/menu/shawarma/chicken",
  },
  {
    id: "italian-halabi",
    name: "إيطالي / حلبي",
    path: "/menu/shawarma/italian-halabi",
  },
];