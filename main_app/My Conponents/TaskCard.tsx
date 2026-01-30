import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { filter } from "@/lib/function";
import { TasksTab } from "@/lib/TasksTab";
import { LucideEraser, LucidePen } from "lucide-react";

function TaskCard({
  task,
  Tab,
  Set_Tab,
}: {
  task: string;
  Tab: string[];
  Set_Tab: Function;
}) {
  return (
    <Card className=" flex-row gap-4 p-2 items-center justify-between w-full ">
      <div className=" flex gap-2 items-center ">
        <Checkbox className="size-4 " />
        {task}
      </div>
      <div className="flex gap-1.5">
        <Button>
          <LucidePen /> Edit
        </Button>
        <Button
          variant={"destructive"}
          onClick={() => {
            Set_Tab(() => filter(Tab, task));
            console.log(filter(TasksTab, task));
          }}
        >
          <LucideEraser /> Delete
        </Button>
      </div>
    </Card>
  );
}

export default TaskCard;
