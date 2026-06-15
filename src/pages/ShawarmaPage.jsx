import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";
import PageHeader from "../components/PageHeader";
import { shawarmaTypes } from "../data/categories";


export default function ShawarmaPage() {
  return (
    <section className="min-h-screen bg-black">
      <div className="mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-12">
        <div className="mb-8">
          <BackButton />
        </div>

        <div className="mb-10">
          <PageHeader title="قسم الشاورما" subtitle="اختر النوع المطلوب" />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {shawarmaTypes.map((item) => {
            const isItalianHalabi = item.id === "italian-halabi";
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`rounded-[2rem] border border-yellow-400 bg-neutral-950 p-10 text-center text-2xl font-bold transition hover:bg-yellow-400 hover:text-black
                  ${isItalianHalabi ? "md:col-span-2 md:w-1/2 md:mx-auto" : ""}`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}