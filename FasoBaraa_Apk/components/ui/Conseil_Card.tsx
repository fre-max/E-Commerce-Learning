import { motion, animate } from "framer-motion";
import { Lightbulb, Zap } from "lucide-react";
import React from "react";

{
  /* AI Suggestions Card */
}
export default function Conseil_Card() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-linear-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
          <Lightbulb className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-3">Suggestions intelligentes</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span className="text-sm">
                Ajoutez "Docker" à vos compétences pour matcher 15% plus
                d'offres
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span className="text-sm">
                Complétez votre section Projets pour augmenter vos chances de
                40%
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span className="text-sm">
                3 nouvelles offres correspondent à 90%+ à votre profil
              </span>
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
