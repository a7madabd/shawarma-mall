export default function Footer() {
  return (
    <footer className="px-4 pb-8 text-center">
      <div className="mx-auto max-w-4xl rounded-3xl border border-yellow-400/30 bg-black/60 p-6 backdrop-blur-sm">
        
        <h3 className="mb-4 text-lg font-bold text-yellow-400">
          تابعونا
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-3">
          
          <a
            href="https://www.facebook.com/share/1CyuWiUstx/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-yellow-400/60 px-4 py-2 text-sm text-white transition hover:bg-yellow-400 hover:text-black"
          >
            فيسبوك
          </a>

          <a
            href="https://www.instagram.com/shawarma_mall?igsh=em40NHFmajc0M2hz"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-yellow-400/60 px-4 py-2 text-sm text-white transition hover:bg-yellow-400 hover:text-black"
          >
            انستغرام
          </a>

          <a
            href="https://snapchat.com/t/d5vQUDOj"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-yellow-400/60 px-4 py-2 text-sm text-white transition hover:bg-yellow-400 hover:text-black"
          >
            سناب شات
          </a>

          <a
            href="https://maps.app.goo.gl/1Yv1z82cR8eS7ErF7?g_st=ic"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-yellow-400/60 px-4 py-2 text-sm text-white transition hover:bg-yellow-400 hover:text-black"
          >
            موقعنا
          </a>

        </div>

        <p className="mt-6 text-xs text-white/60">
          © 2026 Shawarma Mall
        </p>

      </div>
    </footer>
  );
}