import { Link } from "react-router-dom";
import { ArrowLeft, ShieldAlert } from "lucide-react";

function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <ShieldAlert size={42} className="text-cyan-400" />
      </div>

      <h1 className="text-6xl font-bold tracking-tight text-white">
        404
      </h1>

      <h2 className="mt-3 text-xl font-semibold text-slate-200">
        Page not found
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
        The page you are looking for does not exist or may have
        been moved.
      </p>

      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-500"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>
    </div>
  );
}

export default NotFound;
