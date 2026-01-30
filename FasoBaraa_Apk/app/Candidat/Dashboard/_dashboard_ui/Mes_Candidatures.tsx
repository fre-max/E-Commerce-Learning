"use client";
import { motion } from "framer-motion";
import { Calendar, Check, Home, MailCheck, MapPin } from "lucide-react";
import { v4 } from "uuid";
import { Badge } from "../../../../components/ui/badge";

const applications = [
  {
    id: 1,
    PostName: "Développeur Frontend",
    compagny: "Tech Solutions",
    location: "Dakar, Sénégal",
    date: "12 Oct 2023",
    methode: "Email",
  },
  {
    id: 2,
    PostName: "Designer UX/UI",
    compagny: "Creative Minds",
    location: "Abidjan, Côte d'Ivoire",
    date: "15 Oct 2023",
    methode: "whatsapp",
  },
  {
    id: 3,
    PostName: "Data Analyst",
    compagny: "Data Insights",
    location: "Lagos, Nigeria",
    date: "18 Oct 2023",
    methode: "FasoBaraa",
  },
];

export default function Mes_Candidatures() {
  return (
    <div className="grid w-full gap-12">
      {/* Applications Section */}
      <div className="lg:col-span-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <h3>Mes Candidatures</h3>
          <div className="space-y-4">
            {applications.map((app, index) => (
              <motion.div
                key={v4()}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 rounded-lg p-4 hover:border-green-300 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between">
                  {/* Titre Section */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {app.PostName}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">{app.compagny}</p>
                  </div>
                  {/* Infos Sup section */}
                  <div className="flex flex-col gap-2 items-end justify-between">
                    <div className="flex w-full items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {app.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {app.date}
                      </span>
                    </div>

                    <div className="flex justify-end items-end ">
                      <Badge variant={"default"} className="flex gap-2">
                        {app.methode === "Email" && <MailCheck />}
                        {app.methode === "whatsapp" && <Check />}
                        {app.methode === "FasoBaraa" && <Home />}
                        {app.methode}
                      </Badge>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
