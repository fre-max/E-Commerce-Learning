import { Separator } from "@radix-ui/react-separator";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

// const stat = [
//   {
//     label: "Candidatures",
//     value: 60,
//     icon: Briefcase,
//     color: "green",
//   },
//   //   {
//   //     label: "Taux de réponse",
//   //     value: `${45}%`,
//   //     icon: TrendingUp,
//   //     color: "orange",
//   //   },
//   {
//     label: "Vues du profil",
//     value: 5,
//     icon: Eye,
//     color: "blue",
//   },
//   {
//     label: "Sauvegardé par",
//     value: 8,
//     icon: Star,
//     color: "purple",
//   },
// ];

export default function Statcard({
  stat,
}: {
  stat: {
    label: string;
    value: number;
    icon: typeof Briefcase;
    color: string;
  }[];
}) {
  return (
    <div className="flex justify-between w-full p-2.5 rounded-2xl border-2 border-gray-200 items-center gap-4">
      {stat.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="  w-full flex gap-4 items-center justify-center shadow-2xl border border-gray-300 rounded-2xl p-4  "
        >
          <div
            className={`w-15 h-15 rounded-lg mb-3 flex items-center justify-center bg-${stat.color}-100`}
          >
            <stat.icon className={`w-15 h-10 text-${stat.color}-600`} />
          </div>

          {/* <Separator orientation={"vertical"} decorative={true} className="" /> */}
          <div className="flex flex-col gap-1 w-full justify-center">
            <p className="text-xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className="text-sm text-gray-600 ">{stat.label}</p>
          </div>
          <Separator orientation={"vertical"} decorative={true} className="" />
        </motion.div>
      ))}
    </div>
  );
}
