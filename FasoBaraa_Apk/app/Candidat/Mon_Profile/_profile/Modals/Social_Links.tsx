"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  Facebook,
  Github,
  Globe,
  Globe2,
  Instagram,
  Link2,
  Linkedin,
  Plus,
  Save,
  Share2,
  Trash2,
  Twitter,
  Youtube
} from "lucide-react";
import { useState } from "react";

// Types
export type SocialLink = {
  id: string;
  platform: string;
  url: string;
  icon: string;
};

// Map des icônes
const iconMap: Record<string, any> = {
  linkedin: Linkedin,
  github: Github,
  portfolio: Globe,
  twitter: Twitter,
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  website: Globe2,
};

// Suggestions de plateformes
const platformSuggestions = [
  { name: "LinkedIn", icon: "linkedin", placeholder: "linkedin.com/in/profil" },
  { name: "GitHub", icon: "github", placeholder: "github.com/username" },
  { name: "Portfolio", icon: "portfolio", placeholder: "monsite.com" },
  { name: "Twitter", icon: "twitter", placeholder: "twitter.com/username" },
  { name: "Facebook", icon: "facebook", placeholder: "facebook.com/profil" },
  { name: "Instagram", icon: "instagram", placeholder: "instagram.com/username" },
  { name: "YouTube", icon: "youtube", placeholder: "youtube.com/@chaine" },
  { name: "Site Web", icon: "website", placeholder: "exemple.bf" },
];

// Animation des conteneurs
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

// Animation des éléments
const itemVariants = {
  hidden: { scale: 0.95, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: "spring" as const, stiffness: 400, damping: 25 } }
};

interface SocialLinksProps {
  onClose?: () => void;
}

export default function Social_Links({ onClose }: SocialLinksProps) {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([
    {
      id: "1",
      platform: "LinkedIn",
      url: "linkedin.com/in/professionnel",
      icon: "linkedin",
    },
    {
      id: "2",
      platform: "GitHub",
      url: "github.com/developer-bf",
      icon: "github",
    },
  ]);

  const [newLink, setNewLink] = useState({
    platform: "",
    url: "",
    icon: "website",
  });

  const addSocialLink = () => {
    if (!newLink.platform || !newLink.url) return;

    const link: SocialLink = {
      id: Date.now().toString(),
      platform: newLink.platform,
      url: newLink.url,
      icon: newLink.icon,
    };

    setSocialLinks([...socialLinks, link]);
    setNewLink({ platform: "", url: "", icon: "website" });
  };

  const removeSocialLink = (id: string) => {
    setSocialLinks(socialLinks.filter((link) => link.id !== id));
  };

  const moveSocialLink = (fromIndex: number, toIndex: number) => {
    const updated = [...socialLinks];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    setSocialLinks(updated);
  };

  const selectPlatform = (platform: { name: string; icon: string; placeholder: string }) => {
    setNewLink({
      platform: platform.name,
      url: "",
      icon: platform.icon,
    });
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full flex flex-col gap-6 py-2"
    >
      {/* En-tête de section */}
      <div className="flex flex-col gap-1 px-1">
        <h2 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Réseaux & Liens
        </h2>
        <p className="text-gray-500 font-medium text-sm">
          Partagez vos profils en ligne pour renforcer votre visibilité.
        </p>
      </div>

      <Separator />

      {/* Liens existants */}
      <div className="flex flex-col gap-3 min-h-[120px]">
        <AnimatePresence mode="popLayout">
          {socialLinks.map((link, index) => {
            const Icon = iconMap[link.icon] || Globe2;
            return (
              <motion.div
                key={link.id}
                variants={itemVariants}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, x: -20 }}
                layout
              >
                <Card className="border-none shadow-sm bg-slate-50/50 hover:bg-white hover:shadow-md transition-all group overflow-hidden">
                  <CardContent className="p-3 flex items-center gap-4">
                    <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center text-slate-600 shadow-xs group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-800 text-sm leading-none mb-1">{link.platform}</p>
                      <p className="text-xs text-slate-500 truncate font-medium">{link.url}</p>
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex bg-slate-100 rounded-lg p-0.5">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 hover:bg-white"
                          disabled={index === socialLinks.length - 1}
                          onClick={() => moveSocialLink(index, index + 1)}
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 hover:bg-white"
                          disabled={index === 0}
                          onClick={() => moveSocialLink(index, index - 1)}
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </Button>
                      </div>

                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-slate-400 hover:text-red-500 hover:bg-red-50"
                        onClick={() => removeSocialLink(link.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {socialLinks.length === 0 && (
          <div className="text-center py-10 text-slate-400 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-100">
            <Share2 className="w-10 h-10 mx-auto mb-3 opacity-20" />
            <p className="text-xs font-medium italic">Aucun lien social ajouté</p>
          </div>
        )}
      </div>

      <Separator />

      {/* Ajout d'un lien */}
      <div className="flex flex-col gap-6">
        <div className="space-y-4">
          <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
            <Link2 className="w-4 h-4 text-blue-500" /> Choisir une plateforme
          </Label>
          <div className="grid grid-cols-2 xs:grid-cols-4 gap-2">
            {platformSuggestions.map((platform) => {
              const Icon = iconMap[platform.icon];
              const isSelected = newLink.platform === platform.name;
              return (
                <button
                  key={platform.name}
                  type="button"
                  onClick={() => selectPlatform(platform)}
                  className={`flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border-2 transition-all duration-300 ${isSelected
                      ? "border-blue-500 bg-blue-50 text-blue-700 shadow-sm scale-105"
                      : "border-slate-50 bg-white text-slate-500 hover:border-slate-200 hover:shadow-xs"
                    }`}
                >
                  <Icon className={`w-5 h-5 ${isSelected ? "text-blue-600" : "text-slate-400"}`} />
                  <span className="text-[10px] font-bold uppercase tracking-tighter">{platform.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {newLink.platform && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4 overflow-hidden"
            >
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-4 shadow-inner">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-400 ml-1">Url de votre profil {newLink.platform}</Label>
                  <Input
                    value={newLink.url}
                    onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                    className="bg-white border-none h-11 px-4 shadow-xs rounded-xl"
                    placeholder={
                      platformSuggestions.find((p) => p.name === newLink.platform)
                        ?.placeholder || "https://..."
                    }
                  />
                </div>

                <Button
                  onClick={addSocialLink}
                  size="sm"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-10 font-bold flex gap-2 shadow-md transition-all active:scale-95"
                  disabled={!newLink.platform || !newLink.url}
                >
                  <Plus className="w-4 h-4" />
                  Ajouter à ma liste
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Separator />

      <div className="pt-2 pb-2">
        <Button
          className="w-full h-12 text-lg font-bold bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-100 rounded-xl gap-2 group"
          onClick={() => onClose?.()}
        >
          <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
          Enregistrer les liens
        </Button>
      </div>
    </motion.div>
  );
}
