"use client";

import { cn } from "@/lib/utils/utils";
import { X } from "lucide-react";
import {
  Dispatch,
  KeyboardEvent,
  SetStateAction,
  useRef,
  useState,
} from "react";

interface Tag {
  id: string;
  text: string;
  rate?: number;
}

export default function TagInput({
  Add_Rate,
  Tag_tab,
  RateTab,
  setRate_tab,
  label,
  placeholder,
}: {
  Add_Rate: boolean;
  RateTab?: Tag[];
  setRate_tab?: Dispatch<SetStateAction<Tag[]>>;
  Tag_tab?: string[];
  label?: string;
  placeholder: string;
}) {
  //   const [tags, setTags] = useState<Tag[]>([]);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const addTag = (text: string) => {
    if (!text.trim()) return;
    setRate_tab?.((e) => [
      ...e,
      { id: Date.now().toString(), text: text.trim() },
    ]);
    setInputValue("");
  };

  const removeTag = (id: string) => {
    setRate_tab?.((e) => e.filter((tag) => tag.id !== id));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === "Backspace" && inputValue === "" && RateTab?.length) {
      e.preventDefault();
      setRate_tab?.((e) => e.slice(0, -1));
    }
  };

  return (
    //   <div className=" w-full">
    //   <Controller
    //     control={control}
    //     name={name}
    //     render={({ field }) => (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 px-2 py-2 border rounded-lg focus-within:ring-2 focus-within:ring-black/30 dark:focus-within:ring-white/30",
        "border-gray-200 dark:border-gray-800 bg-transparent"
      )}
    >
      {Add_Rate &&
        RateTab?.map((tag) => (
          <div
            key={tag.id}
            className="flex items-center gap-1 bg-transparent border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-1 text-sm text-black dark:text-white transition-colors hover:bg-black/10 dark:hover:bg-white/10"
          >
            {tag.text}
            <button
              onClick={() => removeTag(tag.id)}
              className="text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white rounded-full p-0.5 transition-colors focus:outline-none"
              type="button"
            >
              <X className="w-3 h-3 ml-1" />
            </button>
          </div>
        ))}

      <input
        ref={inputRef}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex-1 w-full  bg-transparent outline-none text-black dark:text-white text-sm "
      />
    </div>
    //     )} />
    //   </div>
  );
}
