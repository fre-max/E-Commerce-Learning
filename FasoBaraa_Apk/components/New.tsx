"use client"

import {
    ColumnDef,
    ColumnFiltersState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    SortingState,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table"
import * as React from "react"

import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import {
//   DropdownMenu,
//   DropdownMenuCheckboxItem,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"

import { Input } from "@/components/ui/input_Aceter"
import { JobTab_Types } from "@/Types/Type in Job Tab"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow
} from "@/components/ui/table"
import { JobTab } from "@/lib/Job Tab"
import JobCard from "./JobCard"

const data: JobTab_Types[] = JobTab;
  

export const columns: ColumnDef<JobTab_Types>[] = [

    {
    accessorKey: "amount",
    header: () => <div className="text-right">Les Offres Disponibles</div>,
    cell: ({ row}) => {    
      return <JobCard className="w-full"  Description={row.getValue("descriptionPoste") } 
      Renumeration={row.getValue("salaireRemuneration") } Type_Contrat={row.getValue("typeContrat")} 
       titre={row.getValue("titrePoste") }/>},
    
  },
    {accessorKey: "typeContrat",enableHiding: true,},
    {accessorKey: "salaireRemuneration",enableHiding: true,},
    {accessorKey: "titrePoste",enableHiding: true,},
    {accessorKey: "descriptionPoste",enableHiding: true,}
]

export function DataTableDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  return (
    <div className="flex flex-col w-full">
      <div className=" items-center py-4 flex flex-col w-full">
        <div className="flex gap-20">

        <Input
          placeholder="Titre Poste ..."
          value={(table.getColumn("titrePoste")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("titrePoste")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <Input
          placeholder="Filter type de Contrat..."
          value={(table.getColumn("typeContrat")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("typeContrat")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        </div>
      <div className=" rounded-md border w-full">
        <Table className="">
          <TableHead className="w-full">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                
                    <TableHead >
                      {headerGroup.headers[0].isPlaceholder
                        ? null
                        : flexRender(
                            headerGroup.headers[0].column.columnDef.header,
                            headerGroup.headers[0].getContext()
                          )}
                    </TableHead>
                            
              </TableRow>
            ))}
          </TableHead>
          <TableBody className="w-full">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow 
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >


                     <TableCell  className="w-full">
                      {flexRender(
                        row.getVisibleCells()[0].column.columnDef.cell,
                        row.getVisibleCells()[0].getContext()
                      )}
                    </TableCell>
                    
                  
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Pas de resultat !!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
</div>
  )
}
