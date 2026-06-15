import { Link } from "react-router-dom";

export default function CategoryCard({ title, image, to }) {
  return (
    <Link
      to={to}
      className="group overflow-hidden rounded-2xl border border-yellow-400/70 bg-neutral-950 transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(250,204,21,0.18)]"
    >
      <div className="relative h-28 overflow-hidden bg-black md:h-36">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover scale-95 transition duration-500 group-hover:scale-100"
        />

        <div className="absolute inset-0 bg-black/25 transition group-hover:bg-yellow-400/10" />
      </div>

      <div className="p-3 text-center">
        <h3 className="text-sm font-bold text-white transition group-hover:text-yellow-400 md:text-base">
          {title}
        </h3>
      </div>
    </Link>
  );
}