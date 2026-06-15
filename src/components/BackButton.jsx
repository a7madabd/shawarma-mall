import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="inline-flex items-center gap-2 rounded-full border border-yellow-400 px-4 py-2 text-sm font-medium text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
    >
      <ChevronRight size={18} />
      رجوع
    </button>
  );
}