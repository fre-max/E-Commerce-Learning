// "use client";

// import { ChevronDownIcon } from "lucide-react";
// // import * as React from "react";
// import { Dispatch, SetStateAction, useState } from "react";

// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";

// export function Calendar22({
//   date,
//   setDate,
// }: {
//   date: Date | undefined;
//   setDate: Dispatch<SetStateAction<Date | undefined>>;
// }) {
//   const [open, setOpen] = useState(false);
//   const [Show_Date, SetShow_Date] = useState<Date | undefined>(undefined);
//   return (
//     <div className="w-full">
//       <Popover open={open} onOpenChange={setOpen}>
//         <PopoverTrigger asChild>
//           <Button
//             variant="ghost"
//             id="date"
//             className=" w-full justify-end font-normal "
//           >
//             {Show_Date && Show_Date.toLocaleDateString()}
//             <ChevronDownIcon className="" />
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="w-auto overflow-hidden p-0" align="start">
//           <Calendar
//             mode="single"
//             selected={date}
//             captionLayout="dropdown"
//             onSelect={(date) => {
//               SetShow_Date(date);
//               setDate(date);
//               setOpen(false);
//             }}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { CalendarIcon, ChevronDown } from "lucide-react";
import { Controller } from "react-hook-form";

export function Calandar({ control, name }: { control: any; name: string }) {
  const formatDate = (date: Date) => {
    if (!date) return "";
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className=" w-full">
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={`w-full  justify-between text-left font-normal ${
                  !field.value && "text-gray-500"
                } `}
              >
                {!field.value && (
                  <div className="w-full flex  justify-between text-left font-normal">
                    <CalendarIcon className=" mr-2 h-4 w-4" />
                    <ChevronDown />
                  </div>
                )}

                {typeof field.value === typeof ""
                  ? field.value
                  : formatDate(field.value)}
              </Button>
            </PopoverTrigger>
            <PopoverContent className=" w-full p-0" align="start">
              <Calendar
                mode="single"
                captionLayout="dropdown"
                selected={
                  typeof field.value === "string"
                    ? new Date(field.value) // si RHF stocke une string
                    : field.value
                }
                onSelect={(date) => {
                  if (date) {
                    const formatted = date.toLocaleDateString("fr-FR", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    });
                    field.onChange(formatted); // <-- on passe la version formatée à RHF
                  }
                }}
              />
            </PopoverContent>
          </Popover>
        )}
      />
    </div>
  );
}
