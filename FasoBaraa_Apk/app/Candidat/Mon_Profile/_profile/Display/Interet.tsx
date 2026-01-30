import { Skeleton } from "@/components/ui/skeleton";
import { Edit2, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useProfileStore } from "../_Core/useProfileStore";

export default function Interet({ setter }: { setter: () => void }) {
  const { UserCentresInteret } = useProfileStore();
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
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
          <Skeleton className="w-10 h-10 rounded-lg" />
        </div>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-8 w-24 rounded-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-pink-50 rounded-lg">
            <Heart className="w-6 h-6 text-pink-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Centres d'intérêt
            </h2>
            <p className="text-sm text-gray-500">Vos passions et hobbies</p>
          </div>
        </div>
        <button
          onClick={setter}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
        >
          <Edit2 className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {UserCentresInteret.length === 0 ? (
          <p className="text-gray-500 text-sm italic">
            Aucun centre d'intérêt ajouté pour le moment.
          </p>
        ) : (
          UserCentresInteret.map((item) => (
            <span
              key={item.id}
              className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-sm font-medium"
            >
              {item.text.value}
            </span>
          ))
        )}
      </div>
    </div>
  );
}
