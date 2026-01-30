"use client";

import { Label } from "@/components/ui/label_Aceter";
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
  index?: number;
  id: string;
  text: string;
  rate?: number;
}

export default function TagInput({
  label,
  placeholder,
  tags,
  setTags,
  readOnly,
}: {
  label?: string;
  placeholder: string;
  tags: Tag[];
  setTags: Dispatch<SetStateAction<Tag[]>>;
  readOnly?: boolean;
}) {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const addTag = (text: string) => {
    if (readOnly || !text.trim()) return;
    setTags([...tags, { id: Date.now().toString(), text: text.trim() }]);
    setInputValue("");
  };

  const removeTag = (id: string) => {
    if (readOnly) return;
    setTags(tags.filter((tag) => tag.id !== id));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (readOnly) return;
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === "Backspace" && inputValue === "" && tags.length) {
      e.preventDefault();
      setTags(tags.slice(0, -1));
    }
  };

  return (
    <div className="w-full flex-col max-w-md mx-auto space-y-2">
      <Label className="text-sm font-normal text-black dark:text-white">
        {label}
      </Label>

      <div
        className={cn(
          "flex flex-wrap items-center gap-2 px-2 py-2 border rounded-lg focus-within:ring-2 focus-within:ring-black/30 dark:focus-within:ring-white/30",
          "border-gray-200 dark:border-gray-800 bg-transparent"
        )}
      >
        {tags.map((tag) => (
          <div
            key={tag.id}
            className="flex items-center gap-1 bg-transparent border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-1 text-sm text-black dark:text-white transition-colors hover:bg-black/10 dark:hover:bg-white/10"
          >
            {tag.text}
            {!readOnly && (
              <button
                onClick={() => removeTag(tag.id)}
                className="text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white rounded-full p-0.5 transition-colors focus:outline-none"
                type="button"
              >
                <X className="w-3 h-3 ml-1" />
              </button>
            )}
          </div>
        ))}

        {!readOnly && (
          <input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 w-full h-8 bg-transparent outline-none text-black dark:text-white text-sm px-2"
          />
        )}
      </div>
    </div>
  );
}
