import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/utils";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { MapPin, Search, Star } from "lucide-react";
import { useState } from "react";
import { ReactSVG } from "react-svg";

export function Hero({
  filter_titre,
  filter_Des,
}: {
  filter_titre: (e: string) => void;
  filter_Des: (e: string) => void;
}) {
  const [zone, Setzone] = useState(true);
  return (
    <div className="flex flex-col md:flex-row gap-4 sm:gap-6 justify-between p-4 sm:p-6 lg:p-10 border-2 relative rounded-2xl border-gray-100 bg-linear-to-br from-white to-blue-50/30 shadow-sm">
      <div className="flex flex-col gap-6 justify-between relative w-full">
        <div className="flex flex-col gap-2 justify-center">
          <h1 className="text-blue-600 text-xl sm:text-2xl md:text-4xl font-black">Avec</h1>
          <div className="flex gap-2.5 flex-wrap items-baseline">
            <span className="text-flag text-2xl sm:text-3xl md:text-5xl Telma font-black tracking-tight"> Faso Baraa </span>
            <h1 className="text-blue-600 text-xl sm:text-2xl md:text-4xl font-black">"SSO A Fond"</h1>
          </div>
          <h3 className="text-slate-600 text-base sm:text-lg md:text-xl font-medium mt-1">
            À quelques clics de trouver votre prochain Job
          </h3>
        </div>

        {/* Button & Search Zone */}
        <div className="flex flex-col xl:flex-row w-full gap-4 items-stretch xl:items-center">
          <ButtonGroup className="w-full xl:w-auto shadow-sm">
            <Button
              variant="outline"
              size="lg"
              className={cn(
                "relative flex-1 xl:flex-none flex items-center justify-center gap-2 h-12 sm:h-14 font-bold border-slate-200",
                zone && "bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:text-white"
              )}
              onClick={() => Setzone(true)}
            >
              <Star
                className={cn(
                  "w-5 h-5 stroke-3",
                  zone ? "text-yellow-400 fill-yellow-400" : "text-slate-400"
                )}
              />
              <span className="text-sm">Burkina Faso</span>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => Setzone(false)}
              className={cn(
                "relative flex-1 xl:flex-none flex items-center justify-center gap-2 h-12 sm:h-14 font-bold border-slate-200",
                !zone && "bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:text-white"
              )}
            >
              <span className="text-sm">🌍 International</span>
            </Button>
          </ButtonGroup>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full xl:flex-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                className="w-full h-12 sm:h-14 pl-10 bg-white border-slate-200 shadow-sm focus:ring-blue-500 rounded-xl"
                placeholder="Titre Poste..."
                onChange={(el) => filter_titre(el.target.value)}
              />
            </div>
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                className="w-full h-12 sm:h-14 pl-10 bg-white border-slate-200 shadow-sm focus:ring-blue-500 rounded-xl"
                placeholder="Ville..."
                onChange={(el) => filter_Des(el.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
      {zone ? (
        <ReactSVG
          src="/SVG/StarGradiant.svg"
          className="h-40 w-40 md:h-50 md:top-0 md:-right-2 md:w-50 absolute fill-transparent hidden md:block pointer-events-none"
          preserveAspectRatio="xMidYMid meet"
        />
      ) : (
        <div className="hidden md:block w-90 h-60">
          <DotLottieReact
            src="/lotties/Global Mobile News Network.lottie"
            autoplay
            loop
            speed={1}
          />
        </div>
      )}
    </div>
  );
}
