"use client";
import { motion } from "framer-motion";
import { Bell, Bookmark, Briefcase, Plus, TrendingUp } from "lucide-react";
import React from "react";
import { Card } from "../../../../components/ui/card";

type Card = {
  nom: string;
  Nombre_total: number;
  Nombre_heb: number;
  icon: React.ReactNode;
  Child: (children?: string) => React.ReactNode;
};

const elements: Card[] = [
  {
    nom: "Candidatures",
    Nombre_total: 8,
    Nombre_heb: 8,
    icon: <Briefcase className="w-6 h-6 text-green-600" />,
    Child: (children) => (
      <div className="mt-4 flex items-center text-sm text-green-600">
        <TrendingUp className="w-4 h-4 mr-1" />+ {children}
      </div>
    ),
  },
  {
    nom: "Offres sauvegardées",
    Nombre_total: 8,
    Nombre_heb: 8,
    icon: <Bookmark className="w-6 h-6 text-orange-600" />,
    //  icon:<Briefcase className="w-6 h-6 text-green-600" />,
    Child: (children) => (
      <div className="mt-4 flex items-center text-sm text-orange-600">
        <Plus className="w-4 h-4 mr-1" />
        {children}
      </div>
    ),
  },
  {
    nom: "Notifications",
    Nombre_total: 5,
    Nombre_heb: 8,
    icon: <Bell className="w-6 h-6 text-blue-600" />,
    Child: (children) => (
      <div className="mt-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{ width: "85%" }}
            ></div>
          </div>
          <span className="text-sm font-medium text-gray-700">85%</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">Profil complété</p>
      </div>
    ),
  },
];

interface props {
  stat_card?: Card[];
  className?: string;
}

export default function Stats_Card({ stat_card = elements, className }: props) {
  return stat_card.map((stat) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`bg-white rounded-xl p-6  shadow-sm border border-gray-100 hover:shadow-md transition ${className} `}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm mb-1">{stat.nom}</p>
          <p className="text-2xl font-bold text-gray-900">
            {stat.Nombre_total}
          </p>
        </div>
        <div className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center">
          {stat.icon}
        </div>
      </div>
      {stat.Child("5 elements en plus")}
    </motion.div>
  ));
}
