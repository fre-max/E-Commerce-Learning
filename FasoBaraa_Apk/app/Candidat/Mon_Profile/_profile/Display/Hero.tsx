import { DEFAULT_LABELS } from "@/app/Candidat/Mon_Profile/_profile/_Core/Constant_Profile";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import Add_photo from "@/components/Add_photo";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Edit2, Mail, MapPin, Phone, Star } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero({
  set_open,
}: {
  set_open: () => void;
}) {
  const { UserPersonal_Info, UserchangePersoInfo } = useProfileStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="border-2 border-gray-200 h-fit rounded-xl shadow-lg p-4 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-start gap-6">
            <Skeleton className="w-24 h-24 rounded-full" />
            <div className="flex-1 space-y-4">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-6 w-48" />
              <div className="flex flex-wrap gap-4">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-36" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-2 border-gray-200 h-fit rounded-xl shadow-lg p-4 text-white relative overflow-hidden"
    >
      <div className="relative z-10">
        <div className="flex items-start gap-6">
          <Add_photo
            initialUrl={typeof UserPersonal_Info?.photoProfil?.value === 'string' ? UserPersonal_Info.photoProfil.value : undefined}
            onUrlChange={(url) => {
              UserchangePersoInfo({
                ...UserPersonal_Info,
                photoProfil: {
                  ...UserPersonal_Info.photoProfil,
                  value: url,
                },
              });
            }}
          />

          <div className="flex-1">
            <div className="flex items-center text-black/45 gap-2 mb-2">
              <h2 className="text-2xl font-bold text-black/45">
                {UserPersonal_Info.nom?.value || DEFAULT_LABELS.nom}
              </h2>
              <h2 className="text-2xl font-bold text-black/45">
                {UserPersonal_Info.prenom?.value || DEFAULT_LABELS.prenom}
              </h2>
            </div>
            <p className=" text-lg mb-4 text-black/45">
              {UserPersonal_Info.profession?.value || DEFAULT_LABELS.profession}
            </p>

            <div className="flex flex-wrap gap-4 text-black/45 text-sm">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {UserPersonal_Info.nationalité?.value || DEFAULT_LABELS.nationalite}
              </span>
              <span className="flex items-center text-black/45 gap-1">
                <Mail className="w-4 h-4" />
                {UserPersonal_Info.email?.value || DEFAULT_LABELS.email}
              </span>
              <span className="flex items-center text-black/45 gap-1">
                <Phone className="w-4 h-4" />
                {UserPersonal_Info.telephone?.value || DEFAULT_LABELS.telephone}
              </span>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={set_open}
        className="flex float-right  items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
      >
        <Edit2 className="w-4 h-4" />
        Modifier
      </button>

      {/* Decorative elements */}
      <Star
        color=" oklch(70.4% 0.191 22.216)"
        className="absolute top-0 right-0 w-64 h-64    -translate-y-1/2 translate-x-1/2"
      ></Star>
      <Star
        color="#7bf1a8"
        className="absolute bottom-0 left-0 w-48 h-48 drop-shadow-2xl  translate-y-1/2 -translate-x-1/2"
      ></Star>
    </motion.div>
  );
}
