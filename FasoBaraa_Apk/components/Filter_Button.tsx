"use client";

import { Check, ChevronsUpDown, FilterIcon } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils/utils";

interface props {
  fiterName: string;
  filterTab: { value: string; label: string }[];
  SetChange?: (value: string) => void;
}

export function FilterButton({ fiterName, filterTab, SetChange }: props) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className=" justify-between w-[250px] "
        >
          {value ? (
            filterTab.find((element) => element.value === value)?.label
          ) : (
            <p className="flex gap-3">
              {" "}
              <FilterIcon className="-top-2.5" /> {fiterName}{" "}
            </p>
          )}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder={fiterName} className="h-9" />
          <CommandList>
            <CommandEmpty> `Pas de ${fiterName} trouver` </CommandEmpty>
            <CommandGroup>
              {filterTab.map((element) => (
                <CommandItem
                  key={element.value}
                  value={element.value}
                  onSelect={(currentValue) => {
                    currentValue === ""
                      ? SetChange?.("")
                      : SetChange?.(currentValue);
                    setOpen(false);
                  }}
                >
                  {element.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === element.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
