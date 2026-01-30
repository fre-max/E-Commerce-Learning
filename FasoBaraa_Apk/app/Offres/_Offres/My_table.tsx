"use client";


import dynamic from "next/dynamic";
import { Button } from "../../../components/ui/button";
import { JobCard } from "./Job_Card";
import { jobType } from "./Type";

import { Table } from "@tanstack/react-table";

const JobModal = dynamic(
  () => import("../_Offres/Job_Modal").then((mod) => mod.JobModal),
  { ssr: false }
);

// type Col_type =   {
//     accessorKey: string,
//     header: string,
//     enableHiding: boolean,}
//   ;

export default function My_table({ table }: { table: Table<jobType> }) {

  return (
    <div className="relative w-full ">
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-2 w-full h-full">
        {table.getRowModel().rows.map((row) => (
          <div key={row.id}>
            <JobCard
              className="h-full"
              job={row.original}
            />
          </div>
        ))}
      </section>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} a{" "}
          {table.getFilteredRowModel().rows.length} rangé(s) selectionné.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Precedent
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Suivant
          </Button>
        </div>
      </div>

    </div>
  );
}
