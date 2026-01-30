"use client"
import { Candidature_Methode, Pays } from "@/lib/Filter Tab";
import { JobTab } from "@/lib/Job Tab";
import { useState } from "react";

import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { FilterButton } from "./Filter_Button";
import Selecter from "./Select";

const column = [ {acssesorKey: 'name',header:'Nom'}];

export default function Offre_Tab() {
  const [Data , Setdata]= useState (JobTab);
  const [filter,setFilter]= useState("");

    // const Table = useReactTable({data:JobTab,state:{},getPaginationRowModel:getPaginationRowModel() })

    const table = useReactTable({data:JobTab,columns:column,state:{globalFilter:filter},onGlobalFilterChange:setFilter ,getCoreRowModel:getCoreRowModel()});


  return <div className="flex flex-col gap-5 justify-center ">
    <div>
    <FilterButton fiterName="Pays" filterTab ={Pays} SetChange={setFilter}/>
    <FilterButton fiterName="Candidature Methode" filterTab ={Candidature_Methode} />
    <Selecter/>
    </div>
    {
    table.getFilteredRowModel().rows.length === 0 && <p className="text-center text-lg text-gray-500">Aucune offre d'emploi trouvée</p>
} 
    {/* table.getCoreRowModel().rows.map((row)=> )
     
    JobTab.map((Job)=><JobCard key={v4()} titre={Job.titrePoste} Description={Job.descriptionPoste} 
     Renumeration={Job.salaireRemuneration} Type_Contrat={Job.typeContrat}/>) */}
    
   
  </div>;
}
