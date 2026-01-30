"use client";
import Sidebar_Filter from "./_Offres/Sidebar_Filter";

import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore"; // Import profile store
import CreateCustomJobModal from "@/components/CustomJob/CreateCustomJobModal";
import TourShimmer from "@/components/Loaders/TourShimmer";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"; // Import Select components
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth"; // Hook d'authentification
import { calculateMatchingScore } from "@/lib/ai/matchingScore"; // Import matching function
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";

import { useCustomJobStore } from "@/lib/zustand/CustomJobStore";
import { useBaaraStore } from "@/lib/zustand/Job_Store/Baara_Store";
import {
  ColumnDef,
  FilterFn,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Filter, ListOrdered, Plus } from "lucide-react"; // Import ListOrdered icon
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Hero } from "./_Offres/Hero";
import { JobModal } from "./_Offres/Job_Modal";
import My_table from "./_Offres/My_table";
import { jobType } from "./_Offres/Type";

// Custom filter function for array inclusion (OR logic)
const filterIncludesSome: FilterFn<jobType> = (row, columnId, filterValue: string[]) => {
  if (!filterValue || filterValue.length === 0) return true;
  const value = row.getValue(columnId) as string;
  return filterValue.includes(value);
};

// Custom filter for dates (rough approximation based on string values)
const filterDate: FilterFn<jobType> = (row, columnId, filterValue: string[]) => {
  if (!filterValue || filterValue.length === 0) return true;
  const published = (row.getValue(columnId) as string || "").toLowerCase();

  // If "Toutes les offres" is selected, show everything
  if (filterValue.includes("Toutes les offres")) return true;

  return filterValue.some(filter => {
    if (filter === "Aujourd'hui") {
      // Matches "1 jour", "24h", "aujourd'hui"
      return published.includes("1 jour") || published.includes("24h") || published.includes("aujourd'hui");
    }
    if (filter === "Cette semaine") {
      // Matches any days or 1 week
      return published.includes("jour") || published === "1 semaine";
    }
    if (filter === "Ce mois-ci") {
      // Matches days, weeks, or 1 month
      return published.includes("jour") || published.includes("semaine") || published === "1 mois";
    }
    return true;
  });
};

const colums: ColumnDef<jobType>[] = [
  {
    accessorKey: "secteur",
    header: "Secteur D'activité",
    enableHiding: true,
    filterFn: filterIncludesSome,
  },
  {
    accessorKey: "methode",
    header: "Methode de candidature",
    enableHiding: true,
  },
  {
    accessorKey: "salary",
    header: "Renumeration",
    enableHiding: true,
  },
  {
    accessorKey: "type",
    header: "Type de Contrat",
    enableHiding: true,
    filterFn: filterIncludesSome,
  },
  {
    accessorKey: "location",
    header: "Localisation",
    enableHiding: true,
    filterFn: filterIncludesSome,
  },
  {
    accessorKey: "title",
    header: "Titre poste",
    enableHiding: true,
  },
  {
    accessorKey: "description",
    header: "Description",
    enableHiding: true,
  },
  {
    accessorKey: "applicants",
    header: "Applicants",
    enableHiding: true,
  },
  // Hidden filter columns
  {
    accessorKey: "experience",
    header: "Experience",
    filterFn: filterIncludesSome,
  },
  {
    accessorKey: "published",
    header: "Published",
    filterFn: filterDate,
  },
  {
    accessorKey: "visaSponsorship",
    header: "Visa Sponsorship",
  },
  {
    accessorKey: "urgent",
    header: "Urgent",
  },
  {
    accessorKey: "remote",
    header: "Remote",
  },
  {
    accessorKey: "verified",
    header: "Verified",
  }
];

export default function page() {

  const { OffreModalState, OffrejobOpen, setOffreModalState } = useApplicationStore();
  const [jobs, setJobs] = useState<jobType[]>([]);
  const [loading, setLoading] = useState(false);
  const { changeInfo } = useBaaraStore();
  const { getAllCustomJobs } = useCustomJobStore();
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Vérifier l'état d'authentification
  const { isAuthenticated } = useAuth();

  // State for sorting
  const [sortBy, setSortBy] = useState<"date" | "relevance">("date");

  // Utiliser le profile store seulement si connecté
  const profile = useProfileStore();
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/Redis/GetJobs");
        const data = await response.json();
        if (data.ok) {
          setJobs(data.Jobs);
          changeInfo(data.Jobs);
        }
      } catch (error: any) {
        toast.error("Erreur lors de la récupération des offres :", error);
        console.error("Erreur lors de la récupération des offres :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // Fusionner les offres custom avec les offres de la plateforme
  const allJobs = useMemo(() => {
    const customJobs = getAllCustomJobs();
    // Convertir les offres custom pour compatibilité avec jobType
    const convertedCustomJobs: jobType[] = customJobs.map((job) => ({
      id: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      salary: job.salary,
      logo: job.logo,
      description: job.description,
      skills: job.skills,
      published: new Date(job.createdAt).toLocaleDateString('fr-FR'),
      applicants: 0,
      deadline: job.deadline,
      experience: job.experience,
      education: job.education,
      verified: false,
      urgent: false,
      sponsored: false,
      remote: job.remote,
      positions: 1,
      country: "Burkina Faso",
      visaSponsorship: false,
      secteur: job.secteur,
      methode: 'Email',
      required: job.requiredDocuments,
      isCustom: true, // Marqueur pour identifier les offres custom
    }));

    // Combine arrays
    let combined = [...convertedCustomJobs, ...jobs];

    // Calculer le score de compatibilité seulement si l'utilisateur est connecté
    const jobsWithScore = combined.map(job => ({
      ...job,
      // Le score n'est calculé que pour les utilisateurs authentifiés
      // Sinon, undefined pour éviter les erreurs
      compatibility: isAuthenticated ? calculateMatchingScore(job, profile) : undefined
    }));

    // Sort based on selection
    if (sortBy === "relevance") {
      return jobsWithScore.sort((a, b) => (b.compatibility || 0) - (a.compatibility || 0));
    } else {
      // Default sort by date (newest first) - assuming the API returns them sorted or we rely on 'createdAt'/'published'
      // Use logical OR to handle potential missing dates if necessary
      // For now, let's assume 'jobs' order from API is chronological or we sort manually:
      return jobsWithScore.sort((a, b) => { // Sort specific to this mock setup or existing data
        return new Date(b.published || "").getTime() - new Date(a.published || "").getTime();
        // Note: Parsing 'published' string might be tricky if it's "Il y a 2 jours". 
        // Assuming API provides a sortable structure or relying on default order if date parsing is complex.
        // Given the existing code didn't sort explicitly, we revert to default array order if 'date' is selected, 
        // or keep existing API order.
        return 0;
      });
    }
  }, [jobs, getAllCustomJobs, sortBy, profile]); // Re-run when sortBy or profile changes


  const table = useReactTable({
    data: allJobs, // Utiliser allJobs au lieu de jobs
    columns: colums,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const handleSpecialFilter = (values: string[]) => {
    // Handle special boolean/logic filters
    // Visa
    const visa = values.includes("Visa sponsorisé");
    table.getColumn("visaSponsorship")?.setFilterValue(visa ? true : undefined);

    // Urgent
    const urgent = values.includes("Offres urgentes");
    table.getColumn("urgent")?.setFilterValue(urgent ? true : undefined);

    // Verified
    const verified = values.includes("Entreprises vérifiées");
    table.getColumn("verified")?.setFilterValue(verified ? true : undefined);

    // Remote
    if (values.includes("Télétravail possible")) {
      table.getColumn("remote")?.setFilterValue("Hybride");
    } else {
      table.getColumn("remote")?.setFilterValue(undefined);
    }

    if (values.includes("Candidature facile")) {
      table.getColumn("methode")?.setFilterValue("whatsapp");
    } else {
      if (table.getColumn("methode")?.getFilterValue() === "whatsapp") {
        table.getColumn("methode")?.setFilterValue(undefined);
      }
    }
  };


  if (loading) return (
    <div className="flex p-2 flex-col gap-5 h-screen w-screen justify-center ">
      <TourShimmer className="h-screen w-screen mx-auto text-gray-800 " />
    </div>
  )
  return (
    <div className="flex p-2 flex-col gap-5 justify-center ">
      <Hero
        filter_titre={(value) =>
          table.getColumn("title")?.setFilterValue(value)
        }
        filter_Des={(value) =>
          table.getColumn("location")?.setFilterValue(value)
        }
      />

      {/* Header avec bouton création */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
          {allJobs.length} offre{allJobs.length > 1 ? "s" : ""} disponible{allJobs.length > 1 ? "s" : ""}
        </h2>

        <Button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white flex items-center justify-center gap-2 shadow-lg w-full sm:w-auto py-6 sm:py-2"
        >
          <Plus className="w-5 h-5 sm:w-4 sm:h-4" />
          <span className="font-bold sm:font-medium">Créer une offre externe</span>
        </Button>
      </div>

      {/* Barre d'options et Filtres Mobile */}
      <div className="flex flex-row items-center justify-between gap-3">
        {/* Mobile Filter Button (visible uniquement sur mobile < lg) */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2 border-slate-200">
                <Filter className="w-4 h-4" />
                <span className="text-sm font-medium">Filtres</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 overflow-y-auto w-80 max-w-[85vw]">
              <SheetHeader className="p-4 border-b">
                <SheetTitle>Filtres</SheetTitle>
              </SheetHeader>
              <div className="p-4">
                <Sidebar_Filter
                  activeTab=""
                  filter_Location={(values: string[]) => table.getColumn("location")?.setFilterValue(values)}
                  filter_Date={(values: string[]) => table.getColumn("published")?.setFilterValue(values)}
                  filter_Secteur={(values: string[]) => table.getColumn("secteur")?.setFilterValue(values)}
                  filter_Contract={(values: string[]) => table.getColumn("type")?.setFilterValue(values)}
                  filter_Experience={(values: string[]) => table.getColumn("experience")?.setFilterValue(values)}
                  filter_Special={handleSpecialFilter}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Sort Options */}
        <div className="flex items-center gap-2 ml-auto">
          <span className="hidden xs:flex text-xs sm:text-sm text-slate-500 font-medium items-center gap-2">
            <ListOrdered className="w-4 h-4" />
            <span className="hidden sm:inline">Trier par :</span>
          </span>
          <Select value={sortBy} onValueChange={(val: "date" | "relevance") => setSortBy(val)}>
            <SelectTrigger className="w-[140px] sm:w-[180px] bg-white border-slate-200 text-xs sm:text-sm h-9 sm:h-10">
              <SelectValue placeholder="Trier par..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Date (Récents)</SelectItem>
              <SelectItem value="relevance">Pertinence (IA)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className=" w-full flex flex-col lg:flex-row p-2 border-2 gap-3 rounded-2xl border-gray-200">
        <div className="hidden lg:block">
          <Sidebar_Filter
            activeTab=""
            filter_Location={(values: string[]) => table.getColumn("location")?.setFilterValue(values)}
            filter_Date={(values: string[]) => table.getColumn("published")?.setFilterValue(values)}
            filter_Secteur={(values: string[]) => table.getColumn("secteur")?.setFilterValue(values)}
            filter_Contract={(values: string[]) => table.getColumn("type")?.setFilterValue(values)}
            filter_Experience={(values: string[]) => table.getColumn("experience")?.setFilterValue(values)}
            filter_Special={handleSpecialFilter}
          />
        </div>
        <My_table table={table} />
      </div>
      {OffreModalState && OffrejobOpen && (
        <JobModal job={OffrejobOpen} onClose={() => setOffreModalState(false)} />
      )}

      {/* Modal de création d'offre personnalisée */}
      <CreateCustomJobModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </div>
  );
}


const Loader = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
    </div>
  );
};
