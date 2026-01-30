import { Star } from "lucide-react";

export default function FasoBaraaLogo({ index }: { index: number }) {
  const colors = ["#fb2c36", "#fdc700", "#05df72"];

  return (
    <div className="w-12 h-12 relative overflow-hidden text-ye p-1 border border-gray-300 bg-blend-color  rounded-lg flex items-center justify-center text-white font-bold">
      <Star fill={`${colors[index % 3]} `} className="w-full h-full" />
      {/* <ReactSVG
        src="/SVG/StarGradiant.svg"
        className="absolute  h-full w-full  fill-transparent stroke-15
        "
      /> */}
    </div>
  );
}
