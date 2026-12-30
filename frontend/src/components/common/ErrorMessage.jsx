import { AlertCircle, RefreshCw } from "lucide-react";

function ErrorMessage({
  message = "Something went wrong. Please try again.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex items-start justify-between gap-4 rounded-lg border border-red-200 bg-red-50 p-4"
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          size={20}
          className="mt-0.5 shrink-0 text-red-700"
        />

        <div>
          <h3 className="text-sm font-semibold text-red-700">
            Unable to load data
          </h3>

          <p className="mt-1 text-sm text-red-600">
            {message}
          </p>
        </div>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="flex shrink-0 items-center gap-2 rounded-md px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
        >
          <RefreshCw size={14} />
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
