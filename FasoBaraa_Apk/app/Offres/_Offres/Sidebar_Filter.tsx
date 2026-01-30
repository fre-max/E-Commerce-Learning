"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/utils";
import { Eye, EyeClosed, Filter } from "lucide-react";
import { useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { v4 } from "uuid";
import AlertAddCard from "./AlertAddCard";

const filter_section = [
  {
    id: "location",
    Name: "📍Localité",
    tableau: [
      "Ouagadougou",
      "Bobo-Dioulasso",
      "Koudougou",
      "Banfora",
      "Autres villes",
    ],
  },
  {
    id: "date",
    Name: "⏰ Date Publication",
    tableau: [
      "Aujourd'hui",
      "Cette semaine",
      "Ce mois-ci",
      "Toutes les offres",
    ],
  },
  {
    id: "secteur",
    Name: "🏢 Secteur D'activités",
    tableau: [
      "Informatique/Tech",
      "Banque/Finance",
      "Santé",
      "Éducation",
      "ONG/Humanitaire",
      "Commerce",
    ],
  },
  {
    id: "contract",
    Name: "💼 Contract",
    tableau: ["CDI", "CDD", "Stage", "Mission", "Freelance"],
  },
  {
    id: "experience",
    Name: "📊 Experience",
    tableau: [
      "Débutant (0-2 ans)",
      "Intermédiaire (2-5 ans)",
      "Confirmé (5-10 ans)",
      "Expert (10+ ans)",
    ],
  },
  {
    id: "special",
    Name: "⭐ Filtres spéciaux",
    tableau: [
      "Visa sponsorisé",
      "Offres urgentes",
      "Télétravail possible",
      "Candidature facile",
      "Entreprises vérifiées",
    ],
  },
];

type SidebarFilterProps = {
  activeTab?: string;
  filter_Location?: (values: string[]) => void;
  filter_Date?: (values: string[]) => void;
  filter_Secteur?: (values: string[]) => void;
  filter_Contract?: (values: string[]) => void;
  filter_Experience?: (values: string[]) => void;
  filter_Special?: (values: string[]) => void;
  className?: string;
};

export default function Sidebar_Filter({
  activeTab,
  filter_Location,
  filter_Date,
  filter_Secteur,
  filter_Contract,
  filter_Experience,
  filter_Special,
  className,
}: SidebarFilterProps) {
  const [ShowFilters, SetShowFilters] = useState(true);
  const [selectedFilters, setSelectedFilters] = useState<{
    [key: string]: string[];
  }>({});

  const handleCheckboxChange = (sectionId: string, value: string) => {
    setSelectedFilters((prev) => {
      const currentSection = prev[sectionId] || [];
      const newSection = currentSection.includes(value)
        ? currentSection.filter((item) => item !== value)
        : [...currentSection, value];

      const newState = { ...prev, [sectionId]: newSection };

      // Call the appropriate filter function
      switch (sectionId) {
        case "location":
          filter_Location?.(newSection);
          break;
        case "date":
          filter_Date?.(newSection);
          break;
        case "secteur":
          filter_Secteur?.(newSection);
          break;
        case "contract":
          filter_Contract?.(newSection);
          break;
        case "experience":
          filter_Experience?.(newSection);
          break;
        case "special":
          filter_Special?.(newSection);
          break;
      }

      return newState;
    });
  };

  return (
    <div className={cn("w-80 shrink-0 transition-all", className)}>
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filtres
          </h3>
          <button
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
            onClick={() => {
              setSelectedFilters({});
              filter_Location?.([]);
              filter_Date?.([]);
              filter_Secteur?.([]);
              filter_Contract?.([]);
              filter_Experience?.([]);
              filter_Special?.([]);
            }}
          >
            Réinitialiser
          </button>
          <Button
            className=""
            size={"icon"}
            variant={"outline"}
            onClick={() => SetShowFilters(!ShowFilters)}
          >
            {ShowFilters ? <Eye /> : <EyeClosed />}
          </Button>
        </div>

        {/* Filter */}
        {ShowFilters &&
          filter_section.map((el) => (
            <div key={v4()} className="mb-1 pb-1 border-b border-slate-200">
              <div className="space-y-2">
                <Accordion type="single" collapsible defaultValue={el.id === "location" ? "item-1" : undefined}>
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="text-md hover:text-blue-400 hover:no-underline">
                      {el.Name}
                    </AccordionTrigger>
                    {el.tableau.map((loc) => (
                      <AccordionContent key={loc}>
                        <label
                          className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-2 rounded"
                        >
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-blue-600 rounded"
                            checked={selectedFilters[el.id]?.includes(loc) || false}
                            onChange={() => handleCheckboxChange(el.id, loc)}
                          />
                          <span className="text-sm text-slate-700">{loc}</span>
                        </label>
                      </AccordionContent>
                    ))}
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          ))}

        {/* Alert CTA */}
        <AlertAddCard />
      </div>
    </div>
  );
}
