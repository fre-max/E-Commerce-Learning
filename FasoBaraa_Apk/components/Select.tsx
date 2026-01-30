"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";

export function Selecter({
  show,
  setCvShow,
  setFormShow,
}: {
  show?: boolean;
  setFormShow?: () => void;
  setCvShow?: () => void;
}) {
  function handleDeux() {
    setstate(!state);
    setCvShow;
    setFormShow;
  }
  function handleForm() {
    setstate(!state);
    setFormShow;
  }

  const [state, setstate] = useState(false);
  return (
    <Select>
      <SelectTrigger className="w-fit p-1 ">
        {state ? <Eye /> : <EyeClosed />}
      </SelectTrigger>

      <SelectContent>
        <SelectItem onClick={() => handleForm} value=" Afficher/Masquer">
          Afficher/Masquer
        </SelectItem>
        <SelectItem
          onClick={() => setCvShow}
          value="Afficher/Masquer dans le CV"
        >
          Afficher/Masquer dans le CV
        </SelectItem>
        <SelectItem
          // onSelect={() => (setstate(!state), setCvShow, setFormShow)}
          onClick={() => handleDeux}
          value="Les Deux"
        >
          Les Deux
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

export default Selecter;
