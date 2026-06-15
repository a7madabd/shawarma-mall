import { useLocation } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";
import { categories } from "../data/categories";
import restaurantImg from "../assets/images/shawarma mall.jpeg";
import logo from "../assets/images/logo.png";

export default function HomePage() {
  // قراءة المعاملات من الرابط الحالي لمعرفة إذا كان الدخول عبر QR
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isQrMode = searchParams.get("mode") === "qr";

  return (
    <section className="relative min-h-screen overflow-hidden text-white">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <img
          src={restaurantImg}
          alt="Shawarma Mall"
          className="h-full w-full object-cover object-center blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
        
        {/* Header مع اللوجو */}
        <div className="mb-10 text-center animate-fade-in-up">
          <img
            src={logo}
            alt="Shawarma Mall"
            className="mx-auto mb-4 w-28 md:w-36 drop-shadow-[0_0_15px_rgba(250,204,21,0.4)]"
          />

          <h1 className="text-3xl font-extrabold text-yellow-400 md:text-5xl">
            Shawarma Mall
          </h1>

          <p className="mt-2 text-white/90 text-sm md:text-base">
            خيارك الأفضل
          </p>

          <div className="mx-auto mt-3 h-1 w-20 bg-yellow-400" />
        </div>

        {/* Intro Card */}
        <div className="mx-auto mb-10 max-w-3xl rounded-3xl border border-yellow-400/50 bg-black/70 p-5 text-center shadow-[0_0_25px_rgba(250,204,21,0.15)]">
          <h2 className="text-xl font-extrabold text-yellow-400 md:text-2xl">
            أقسام المنيو
          </h2>

          <p className="mt-2 text-sm text-white/80 md:text-base">
            اختر القسم المطلوب للدخول إلى المنيو
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((item) => {
            // التعديل السحري هنا: إذا دخل الزبون بالـ QR، نمرر كلمة السر للرابط التالي تلقائياً
            const targetPath = isQrMode ? `${item.path}?mode=qr` : item.path;

            return (
              <CategoryCard
                key={item.id}
                title={item.name}
                image={item.image}
                to={targetPath}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}