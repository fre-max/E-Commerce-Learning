import { cn } from "@/lib/utils/utils";
import { ScrollText, Wallet } from "lucide-react";
import { AnimatedGradientText } from "./ui/AnimeText";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface props {
  Img?: string;
  titre: string;
  Description: string;
  Type_Contrat: "CDI" | "CDD" | string;
  Renumeration: Number | string;
  className?: string;
}

export default function JobCard({
  Img,
  titre,
  Description,
  Type_Contrat,
  Renumeration,
  className,
}: props) {
  return (
    <Card className={cn("flex flex-row w-10/12", className)}>
      <Card className="text-6xl">{titre.slice(0, 3)}</Card>
      <CardHeader className="flex flex-col">
        <CardTitle className=" w-full">
          {" "}
          <AnimatedGradientText> {titre} </AnimatedGradientText>{" "}
        </CardTitle>
        <CardDescription>
          {Description}
          {/* <CardAction>Card Action</CardAction> */}

          <Badge variant={"secondary"} className="flex gap-3">
            {" "}
            <ScrollText /> {Type_Contrat}
          </Badge>

          <Badge variant={"secondary"} className="flex gap-3">
            <Wallet /> {Renumeration as string}
          </Badge>
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex flex-col gap-4">
        <Button>Postuler</Button>
        <Button variant={"outline"}>voir Plus</Button>
      </CardFooter>
    </Card>
  );
}
