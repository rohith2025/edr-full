import { LoaderCircle } from "lucide-react";

function Loading({
  message = "Loading data...",
  fullScreen = false,
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen" : "min-h-48"
      }`}
    >
      <LoaderCircle
        size={22}
        className="animate-spin text-cyan-500"
      />

      <span className="text-sm text-slate-600">
        {message}
      </span>
    </div>
  );
}

export default Loading;
