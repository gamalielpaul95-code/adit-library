import { Suspense } from "react";
import LibraryContent from "./LibraryContent";
import { Loader2 } from "lucide-react";

export default function LibraryPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-parchment">
          <Loader2 className="animate-spin text-ink-soft" size={28} />
        </div>
      }
    >
      <LibraryContent />
    </Suspense>
  );
}
