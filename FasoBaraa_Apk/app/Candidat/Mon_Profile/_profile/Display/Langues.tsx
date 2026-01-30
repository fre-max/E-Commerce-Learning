import { RateStar } from "@/components/ui/RateStar";
import { Skeleton } from "@/components/ui/skeleton";
import { Edit2, Globe } from "lucide-react";
import { useEffect, useState } from "react";
import { useProfileStore } from "../_Core/useProfileStore";

export default function Langues({ setter }: { setter: () => void }) {
  const { UserLangues } = useProfileStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <Skeleton className="w-10 h-10 rounded-lg" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <Skeleton className="w-10 h-10 rounded-lg" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <Skeleton className="h-5 w-24" />
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((j) => (
                  <Skeleton key={j} className="w-5 h-5 rounded" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Globe className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Langues</h2>
            <p className="text-sm text-gray-500">Langues maîtrisées</p>
          </div>
        </div>
        <button
          onClick={setter}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
        >
          <Edit2 className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        {UserLangues.length === 0 ? (
          <p className="text-gray-500 text-sm italic">
            Aucune langue ajoutée pour le moment.
          </p>
        ) : (
          UserLangues.map((lang) => (
            <div
              key={lang.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <span className="font-medium text-gray-900">
                {lang.text.value}
              </span>
              <RateStar value={lang.rate} className="pointer-events-none" />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
