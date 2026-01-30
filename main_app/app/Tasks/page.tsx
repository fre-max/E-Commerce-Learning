"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { TasksTab } from "@/lib/TasksTab";
import TaskCard from "@/My Conponents/TaskCard";
import { LucideHome } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function page() {
  const [Local_Tab, Set_Tab] = useState(TasksTab);
  const [Edit_page, Set_edit] = useState();

  return (
    <div className=" flex flex-col gap-10 p-10">
      <div className=" flex gap-4 items-center">
        <Button>
          <Link href={"/"} className="flex gap-2 items-center">
            <LucideHome />
            Home Page
          </Link>
        </Button>
        <h1>Your Dashboard</h1>
      </div>

      <Card className=" w-4xl m-auto p-4">
        <CardTitle> Edit and Delete yours tasks here easely</CardTitle>

        {Local_Tab.length > 0 && (
          <CardContent className=" flex flex-col items-center justify-center gap-3">
            {Local_Tab.map((e) => (
              <TaskCard key={e} task={e} Set_Tab={Set_Tab} Tab={Local_Tab} />
            ))}
          </CardContent>
        )}
      </Card>
    </div>
  );
}

function Edit() {
  return (
    <div className="flex justify-center items-center max-w-3xl h-2/5 m-auto border-2">
      Edit your Task
    </div>
  );
}
