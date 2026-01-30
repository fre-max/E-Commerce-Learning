"use client";
import { Sidebar, SidebarBody, SidebarLink } from "@/components/ui/sidebar";
import {
  IconArrowLeft,
  IconTableDashed,
  IconUserBolt,
  IconWorldCheck,
} from "@tabler/icons-react";
import { FileText, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

//  const Sidebar_links = [
//     {
//       label: "Dashboard",
//       href: "#",
//       icon:
//         // Airplay
//         <IconBrandTabler className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
//       ,
//     },
//     {
//       label: "Profile",
//       href: "#",
//       icon:
//             // User
//         <IconUserBolt className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
//       ,
//     },
//     {
//       label: "Offres Enregistrés",
//       href: "#",
//       icon:
//         // SaveAllIcon
//         <IconSalt className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
//       ,
//     },
//     {
//       label: "Logout",
//       href: "#",
//       icon:
//         // LogOut
//         <IconArrowLeft className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
//       ,
//     },
//   ];

import auth from "@/lib/Firebase/Firebase.config";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export function SidebarMenu() {
  const router = useRouter();

  const LogOut = async () => {
    try {
      await signOut(auth);
      await fetch("/api/Auth/Deconnection", { method: "POST" });
      toast.success("Vous êtes déconnecté !");
      router.push("/");
    } catch (error) {
      console.error("Erreur lors de la déconnexion :", error);
      toast.error("Erreur lors de la déconnexion.");
    }
  };

  const links = [
    {
      label: "Tableau de Bord",
      href: "/Candidat/Dashboard",
      icon: (
        <IconTableDashed className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Mon Profile",
      href: "/Candidat/Mon_Profile",
      icon: (
        <IconUserBolt className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Mes Documents",
      href: "/Candidat/Mes_Documents",
      icon: (
        <IconUserBolt className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Mon CV",
      href: "/Candidat/Mon_CV",
      icon: (
        <FileText className="w-5 h-5" />
        // <IconSettings className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Ma lettre de Motivation",
      href: "/Candidat/Lettre_Motivation",
      icon: (
        <Mail className="w-5 h-5" />
        // <IconSettings className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Mon Email",
      href: "/Candidat/Mon_Email",
      icon: (
        <Mail className="w-5 h-5" />
        // <IconSettings className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Les Offres",
      href: "/Offres",
      icon: (
        <IconWorldCheck className="w-5 h-5" />
        // <IconSettings className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },

    {
      label: "Se Déconnecté",
      href: "#",
      icon: (
        <IconArrowLeft className="h-5 w-5 shrink-0 text-red-500 dark:text-neutral-200" />
      ),
      onClick: LogOut,
    },
  ];

  const [open, setOpen] = useState(false);
  return (
    <nav className=" absolute  md:sticky md:h-screen md:top-0   ">
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10  ">
          <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
            {/* {open ? <Logo /> : <LogoIcon />} */}
            <div className="mt-8 flex flex-col gap-2">
              {links.map((link, idx) => (
                <SidebarLink key={idx} link={link} />
              ))}
            </div>
          </div>
          <div>
            <SidebarLink
              link={{
                label: "Manu Arora",
                href: "/Candidat/Mon_Profile",
                icon: (
                  <img
                    src="https://assets.aceternity.com/manu.png"
                    className="h-7 w-7 shrink-0 rounded-full"
                    width={50}
                    height={50}
                    alt="Avatar"
                  />
                ),
              }}
            />
          </div>
        </SidebarBody>
      </Sidebar>
      {/* <Dashboard /> */}
    </nav>
  );
}
export const Logo = () => {
  return (
    <a
      href="#"
      className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-black"
    >
      <div className="h-5 w-6 shrink-0 rounded-tl-lg rounded-tr-sm rounded-br-lg rounded-bl-sm bg-black dark:bg-white" />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-medium whitespace-pre text-black dark:text-white"
      >
        Acet Labs
      </motion.span>
    </a>
  );
};
export const LogoIcon = () => {
  return (
    <a
      href="#"
      className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-black"
    >
      <div className="h-5 w-6 shrink-0 rounded-tl-lg rounded-tr-sm rounded-br-lg rounded-bl-sm bg-black dark:bg-white" />
    </a>
  );
};

// // Dummy dashboard component with content
// export const Dashboard = () => {
//   return (
//     <div className="flex flex-1">
//       <div className="flex h-full w-full flex-1 flex-col gap-2 rounded-tl-2xl border border-neutral-200 bg-white p-2 md:p-10 dark:border-neutral-700 dark:bg-neutral-900">
//         <div className="flex gap-2">
//           {[...new Array(4)].map((i, idx) => (
//             <div
//               key={"first-array-demo-1" + idx}
//               className="h-20 w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"
//             ></div>
//           ))}
//         </div>
//         <div className="flex flex-1 gap-2">
//           {[...new Array(2)].map((i, idx) => (
//             <div
//               key={"second-array-demo-1" + idx}
//               className="h-full w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"
//             ></div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };
