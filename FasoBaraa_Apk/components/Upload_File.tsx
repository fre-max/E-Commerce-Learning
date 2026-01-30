"use client";
import { StepBack } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { FileUpload } from "./ui/file-upload";

interface props {
  button_title: string
}

export function Upload_File({ button_title }: props) {
  const [files, setFiles] = useState<File[]>([]);
  const [state, setstate] = useState<boolean>(false);

  const handleFileUpload = (file: File) => {
    setFiles([file]);
  };

  async function Sender(files: File[]) {
    const formdata = new FormData();
    formdata.append("file", files[0])

    const result = await fetch("/api/Document", { method: 'POST', headers: { content_type: "App" }, body: formdata })
      .then((res) => { res.ok && res.json() }).catch((error: any) => console.log("Error :", error.message))

  }

  //   return 
  //(
  //     <Dialog>
  //   <DialogTrigger>
  //        {button_title}
  //   </DialogTrigger>

  //   <DialogContent >

  // <DialogTitle hidden/> 
  // <DialogDescription className="w-full max-w-3xl mx-auto min-h-96 border border-dashed bg-background border-neutral-200 dark:border-neutral-800 rounded-lg">  
  //     <FileUpload onChange={handleFileUpload} />
  //       </DialogDescription>
  // {/*   
  //   <div className="w-full max-w-3xl mx-auto min-h-96 border border-dashed bg-background border-neutral-200 dark:border-neutral-800 rounded-lg">
  //   </div> */}
  //   </DialogContent>

  //   </Dialog>)
  return (

    <div>
      <Button onClick={() => setstate(true)}>
        {button_title}
      </Button>
      {
        state &&
        <div className=" absolute z-10 w-1/4 h-1/4 top-40 left-40   " >
          <div className="relative w-full">

            <Button className=" absolute z-20 right-2 top-1" onClick={() => state && setstate(false)} >
              <StepBack />
            </Button>
            <FileUpload className="border-2 rounded-2xl" onChange={handleFileUpload} />
            <Button className=" absolute z-20 right-7 bottom-1" onClick={() => Sender(files)} >
              Envoyer
            </Button>
          </div>
        </div>
      }

    </div>

  )

}
