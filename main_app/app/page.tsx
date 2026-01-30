"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { TasksTab } from "@/lib/TasksTab";
import { LucideCheck } from "lucide-react";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";

type FormValues = { entréé: string };

export default function Home() {
  const { register, handleSubmit, reset } = useForm<FormValues>();

  const Submit: SubmitHandler<FormValues> = (data) => {
    const Entr = data.entréé;
    TasksTab.push(Entr);
    reset();
  };

  return (
    <div className=" m-auto flex flex-col items-center gap-10 justify-center w-full h-full">
      <div className=" flex w-full justify-center gap-7 pt-14">
        <h1 className="text-gray-700 text-center p-auto">
          Welcome to the ToDo Maker
        </h1>
        <Button className="  " variant={"destructive"}>
          <Link href={"/Tasks"} className="variant">
            Yours Tasks Dashboard
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>Add in your Todo</CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(Submit)}
            className=" flex gap-6 p-3 justify-center items-center"
          >
            <Input {...register("entréé")} placeholder="Add your Task here" />
            <div className="flex gap-2 p-3">
              {/* <Button type="submit" variant={"destructive"}>
                <LucideDelete className=" size-5" />
              </Button> */}
              <Button type="submit" variant={"default"}>
                <LucideCheck className=" size-5" /> Valide
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
