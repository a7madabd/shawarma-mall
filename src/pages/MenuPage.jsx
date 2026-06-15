import { useParams, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { beefShawarmaMenu, shawarmaChickenMenu, grilledChickenMenu, broastedMenu, italianHalabiMenu, snacksMenu } from "../data/menu";

const titles = {
  snacks: "سناكات",
  broasted: "بروستد",
  "grilled-chicken": "فروج مشوي",
  meat: "شاورما لحمة",
  chicken: "شاورما دجاج",
  "italian-halabi": "إيطالي / حلبي",
};

export default function MenuPage() {
  const { category, type } = useParams();
  const pageKey = type || category;
  const pageTitle = titles[pageKey] || "المنيو";

  // استخدام useLocation لقراءة الروابط والمعاملات
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  // فحص إذا كان الرابط يحتوي على ?mode=qr
  const isQrMode = searchParams.get("mode") === "qr";

  const [activeTab, setActiveTab] = useState("all");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const baseMenuItems =
    pageKey === "grilled-chicken"
      ? grilledChickenMenu
      : pageKey === "broasted"
      ? broastedMenu
      : pageKey === "chicken"
      ? shawarmaChickenMenu
      : pageKey === "meat"
      ? beefShawarmaMenu
      : pageKey === "italian-halabi"
      ? italianHalabiMenu
      : pageKey === "snacks"
      ? snacksMenu
      : [];

  const menuItems = baseMenuItems.filter((item) => {
    if (pageKey !== "snacks" || activeTab === "all") return true;
    if (activeTab === "sandwiches" && item.id <= 13) return true;
    if (activeTab === "burgers" && item.id >= 14 && item.id <= 21) return true;
    if (activeTab === "sides" && item.id >= 22) return true;
    return false;
  });

  return (
    <div className="min-h-screen bg-black px-4 py-10 text-white relative scroll-smooth">
      <h1 className="mb-6 text-center text-4xl font-extrabold text-yellow-400 md:text-5xl animate-fade-in">
        {pageTitle}
      </h1>

      {pageKey === "snacks" && (
        <div className="mx-auto mb-8 max-w-2xl bg-neutral-950 p-2 rounded-2xl border border-yellow-400/20">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scrollbar-hide justify-start md:justify-center px-1 py-1 whitespace-nowrap">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 ${
                activeTab === "all" ? "bg-yellow-400 text-black shadow-md" : "text-white hover:text-yellow-400"
              }`}
            >
              الكل ({baseMenuItems.length})
            </button>
            <button
              onClick={() => setActiveTab("sandwiches")}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 ${
                activeTab === "sandwiches" ? "bg-yellow-400 text-black shadow-md" : "text-white hover:text-yellow-400"
              }`}
            >
              سناكات وتورتيلا
            </button>
            <button
              onClick={() => setActiveTab("burgers")}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 ${
                activeTab === "burgers" ? "bg-yellow-400 text-black shadow-md" : "text-white hover:text-yellow-400"
              }`}
            >
              قسم البرغر
            </button>
            <button
              onClick={() => setActiveTab("sides")}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 ${
                activeTab === "sides" ? "bg-yellow-400 text-black shadow-md" : "text-white hover:text-yellow-400"
              }`}
            >
              الطلبات الجانبية
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
        {menuItems.map((item, index) => (
          <div
            key={item.id}
            style={{ animationDelay: `${index * 50}ms` }}
            className="rounded-2xl border border-yellow-400/60 bg-neutral-950 p-5 transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(250,204,21,0.25)] flex flex-col justify-between opacity-0 animate-slide-up"
          >
            <div>
              <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <h2 className="text-xl font-bold text-white text-right w-full order-1 md:order-1">{item.name}</h2>
                <span className="shrink-0 rounded-full bg-yellow-400 px-4 py-1 text-xs font-extrabold text-black self-end md:self-center order-2 md:order-2 whitespace-nowrap">
                  {item.price}
                </span>
              </div>

              <ul className="mb-5 space-y-2 text-sm leading-7 text-white/80 text-right" style={{ direction: 'rtl' }}>
                {item.details.map((detail, index) => (
                  <li key={index}>• {detail}</li>
                ))}
              </ul>
            </div>

            {/* شرط الاختفاء الذكي: لن يظهر الزر إذا تم فتح الرابط عبر كود QR وبصحبته المعامل المعين */}
            {!isQrMode && (
              <a
                href="tel:053855666"
                className="block w-full rounded-xl bg-yellow-400 py-2 text-center font-bold text-black transition-all hover:bg-yellow-300 mt-auto"
              >
                اطلب الآن 📞
              </a>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 bg-yellow-400 text-black p-3 rounded-full shadow-2xl transition-all duration-300 hover:bg-yellow-300 z-50 ${
          showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
      >
        ▲
      </button>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.4s ease forwards;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}