"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Plus,
  Trash2,
} from "lucide-react";
import Social_Links from "../Modals/Social_Links";

const socials = [
  {
    platform: "LinkedIn",
    url: "linkedin.com/in/abdoul-ouedraogo",
    icon: Linkedin,
  },
  { platform: "GitHub", url: "github.com/abdoul-dev", icon: Github },
  { platform: "Portfolio", url: "abdoul-dev.com", icon: Globe },
];

export default function SocialCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">
          Réseaux sociaux & Liens
        </h3>
        <Dialog>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition">
              <Plus className="w-4 h-4" />
              Ajouter
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Gérer vos réseaux sociaux</DialogTitle>
            </DialogHeader>
            <Social_Links />
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-3">
        {socials.map((social, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-br from-green-500 to-orange-500 rounded-lg flex items-center justify-center text-white">
                <social.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{social.platform}</p>
                <p className="text-sm text-gray-600">{social.url}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`https://${social.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-600 hover:text-green-600 hover:bg-white rounded transition"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-white rounded transition">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
