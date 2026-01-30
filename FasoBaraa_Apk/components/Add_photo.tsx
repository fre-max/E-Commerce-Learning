import { cn } from "@/lib/utils/utils";
import { Camera, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Add_photo({
  onUrlChange,
  initialUrl,
  className,
}: {
  onUrlChange?: (url: string) => void;
  initialUrl?: string; // To show existing photo
  className?: string;
}) {
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Synchronise l'aperçu si l'URL initiale change (ex: chargement depuis le store)
  useEffect(() => {
    // Si on reçoit une nouvelle URL du serveur (commence par http), on efface l'aperçu local
    if (initialUrl && initialUrl.startsWith('http')) {
      setLocalPreview(null);
    }
  }, [initialUrl]);

  const preview = localPreview || initialUrl || null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show local preview immediately
    const objectUrl = URL.createObjectURL(file);
    setLocalPreview(objectUrl);

    // Upload process
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/Document", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();
      console.log("Upload success:", data);

      if (data.url) {
        onUrlChange?.(data.url);
        toast.success("Photo uploadée avec succès !");
      }
    } catch (error) {
      console.error("Error uploading photo:", error);
      toast.error("Erreur lors de l'upload de la photo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn("relative group w-24 h-24", className)}>
      <input
        type="file"
        placeholder=""
        accept="image/*"
        onChange={handleFileChange}
        className="absolute z-30 inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={loading}
      />
      <div className="w-full h-full bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-3xl font-bold border-4 border-white/50 overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-20">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>
        )}

        {preview ? (
          <img
            src={preview}
            alt="Profile Photo"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-white/80 text-sm">Add</span>
        )}
      </div>
      <div
        className={cn(
          "absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition pointer-events-none",
          !preview && "opacity-100"
        )}
      >
        <Camera className="w-6 h-6 text-white" />
      </div>
    </div>
  );
}
