"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <ErrorState
        title="Algo saiu do esperado nesta página"
        description="Tente recarregar esta seção. Se o problema continuar, volte ao início."
        onRetry={reset}
        detail={process.env.NODE_ENV === "development" ? error.message : error.digest}
      />
    </div>
  );
}
