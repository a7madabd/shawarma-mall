import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 1200);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6">

      {/* Glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.15),transparent_50%)]" />

      <div className="relative text-center animate-fade-in-up space-y-4">

        {/* Logo Circle */}
        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-yellow-400 bg-yellow-400/10 shadow-[0_0_40px_rgba(250,204,21,0.3)]">
          <span className="text-3xl font-extrabold text-yellow-400">SM</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-yellow-400 tracking-wide">
          Shawarma Mall
        </h1>

        {/* Subtitle مباشرة تحتها */}
        <p className="text-white/80 text-sm md:text-base">
          خيارك الأفضل
        </p>

        {/* خط تحت النص */}
        <div className="mx-auto h-1 w-24 rounded-full bg-yellow-400 mt-2" />

      </div>
    </section>
  );
}