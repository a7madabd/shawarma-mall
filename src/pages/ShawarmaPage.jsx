import { Link, useLocation } from "react-router-dom";
import BackButton from "../components/BackButton";
import PageHeader from "../components/PageHeader";
import { shawarmaTypes } from "../data/categories";

export default function ShawarmaPage() {
  // 1. قراءة المتغيرات من الرابط الحالي لمعرفة إذا كان الزبون يتصفح عبر الـ QR
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isQrMode = searchParams.get("mode") === "qr";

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
            
            // 2. التعديل الذكي: إذا كان المستخدم بوضعية الـ QR، نمرر كلمة السر للقسم الفرعي (لحمة، دجاج، إيطالي)
            const targetPath = isQrMode ? `${item.path}?mode=qr` : item.path;

            return (
              <Link
                key={item.id}
                to={targetPath}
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