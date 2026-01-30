// import Link from "next/link";
// import { Button } from "./ui/button";

// export default function Navbar() {
//   return (
//     <div className="flex z-50 absolute top-5 left-1/2 shadow-black border-0 shadow-md  -translate-x-1/2 bg-gray-600 text-xl text-white justify-between py-2.5 px-3 items-center border-b-2 rounded-3xl w-7xl  ">
//       {/* Temporaire */}
//       <div>
//         <Link href={"/"}>Espace Logo</Link>
//       </div>
//       <div className=" flex  translate-x-1/2 justify-between gap-4  ">
//         <Link href={"/Offres"}>Les Offres</Link>
//         <Link href={"/Prix"}>Les Prix</Link>
//         <Link href={"/Propos"}>A propos</Link>
//       </div>

//       <div className=" flex justify-between gap-4">
//         <Button variant={"outline"}>S'inscrire</Button>
//         <Button variant={"link"}>Se Connecter</Button>
//       </div>
//     </div>
//   );
// }

"use client";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  Navbar,
  NavbarButton,
  NavbarLogo,
  NavBody,
  NavItems,
} from "@/components/resizable";
import { TokenBalance } from "@/components/Tokens/TokenBalance";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import auth from "@/lib/Firebase/Firebase.config";
import { useGlobalStore } from "@/lib/zustand/GlobalStore/GlobalStore";
// import { useCVBuildStore, useProfileStore, useTokenStore } from "@/lib/zustand/StoreContext";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import {
  Briefcase,
  FileSignature,
  FileText,
  LayoutDashboard,
  LogOut,
  Mail,
  User as UserIcon,
  Users
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ReactSVG } from "react-svg";

export default function NavbarDemo() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Hooks pour réinitialiser les stores
  const resetProfile = useGlobalStore().useProfileStore.reset;
  const resetCVBuild = useGlobalStore().useCVBuildStore.reset;
  const resetToken = useGlobalStore().useTokenStore.reset;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      // 1. Réinitialiser manuellement tous les stores
      resetProfile();
      resetCVBuild();
      resetToken();

      await signOut(auth);
      // Forcer un rafraîchissement pour que le Layout (Serveur) relise les cookies
      // et que le StoreProvider reçoive le nouvel userId (undefined)
      window.location.href = "/Connexion";
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    }
  };

  const navItems = [
    {
      name: "Les Offres",
      link: "/Offres",
      icon: <Briefcase className="w-6 h-6 lg:w-4 lg:h-4" />,
    },
    {
      name: "Mon Profile",
      link: "/Candidat/Mon_Profile",
      icon: <UserIcon className="w-6 h-6 lg:w-4 lg:h-4" />,
    },
    {
      name: "Mes Documents",
      link: "/Candidat/Mes_Documents",
      icon: <FileText className="w-6 h-6 lg:w-4 lg:h-4" />,
    },
    {
      name: "Mon CV",
      link: "/Candidat/Mon_CV",
      icon: <FileSignature className="w-6 h-6 lg:w-4 lg:h-4" />,
    },
    {
      name: "Mon Email",
      link: "/Candidat/Mon_Email",
      icon: <Mail className="w-6 h-6 lg:w-4 lg:h-4" />,
    },
    {
      name: "Ma Demande",
      link: "/Candidat/Lettre_Motivation",
      icon: <FileText className="w-6 h-6 lg:w-4 lg:h-4" />,
    },
    {
      name: "Parrainage",
      link: "/Candidat/Parrainage",
      icon: <Users className="w-6 h-6 lg:w-4 lg:h-4 text-purple-600" />,
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo
            link="/"
            icon={
              <ReactSVG
                src="/SVG/TourGradiant.svg"
                className=" fill-transparent  stroke-1  "
                fill=""
                width={4}
                height={4}
              />
            }

            name="Faso Baraa"
          />
          <NavItems items={navItems} showIcon showText />
          <div className="flex items-center gap-4">
            {loading ? null : user ? (
              <>
                <TokenBalance className="hidden lg:flex" showPurchaseButton={false} />
                <DropdownMenu>
                  <DropdownMenuTrigger className="focus:outline-none">
                    <Avatar className="cursor-pointer transition-transform hover:scale-105">
                      <AvatarImage src={user.photoURL || ""} alt="User Avatar" />
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                        {user.displayName
                          ? user.displayName.slice(0, 2).toUpperCase()
                          : "FB"}
                      </AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/Candidat/Dashboard" className="cursor-pointer flex items-center gap-2">
                        <LayoutDashboard className="w-4 h-4" />
                        <span>Tableau de Bord</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/Candidat/Mon_Profile" className="cursor-pointer flex items-center gap-2">
                        <UserIcon className="w-4 h-4" />
                        <span>Mon Profil</span>
                      </Link>
                    </DropdownMenuItem>
                    {/* <DropdownMenuItem asChild>
                      <Link href="/Parametres" className="cursor-pointer flex items-center gap-2">
                        <Settings className="w-4 h-4" />
                        <span>Paramètres</span>
                      </Link>
                    </DropdownMenuItem> */}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 focus:text-red-700 focus:bg-red-50 flex items-center gap-2">
                      <LogOut className="w-4 h-4" />
                      <span>Se déconnecter</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <NavbarButton href="/Inscription" variant="secondary">
                  Inscription
                </NavbarButton>
                <NavbarButton href="/Connexion" variant="primary">
                  Se Connecter
                </NavbarButton>
              </>
            )}
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo
              link="/"
              icon={
                <ReactSVG
                  src="/SVG/TourGradiant.svg"
                  className="w-4 h-4 fill-transparent  stroke-1 "
                />
              }
              name="Faso baraa"
            />
            <div className="flex-1 overflow-x-auto scrollbar-hide mx-2">
              <NavItems items={navItems} showIcon showText={false} className="gap-3 sm:gap-4 md:gap-6 lg:gap-2 flex-nowrap" />
            </div>
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <Link
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative flex items-center gap-3 text-neutral-600 dark:text-neutral-300 py-2 w-full border-b border-neutral-100 dark:border-neutral-800 last:border-0"
              >
                <span className="p-2 rounded-md bg-neutral-50 dark:bg-neutral-900">
                  {item.icon}
                </span>
                <span className="block font-medium">{item.name}</span>
              </Link>
            ))}
            <div className="flex w-full flex-col gap-4">
              {loading ? null : user ? (
                <>
                  <div className="flex justify-center w-full mb-2">
                    <TokenBalance />
                  </div>
                  <NavbarButton
                    onClick={() => setIsMobileMenuOpen(false)}
                    href="/Candidat/Dashboard"
                    variant="primary"
                    className="w-full"
                  >
                    Tableau de Bord
                  </NavbarButton>
                  <NavbarButton
                    onClick={() => setIsMobileMenuOpen(false)}
                    href="/Candidat/Mes_Documents"
                    variant="primary"
                    className="w-full"
                  >
                    Mes Documents
                  </NavbarButton>
                  <NavbarButton
                    onClick={() => setIsMobileMenuOpen(false)}
                    href="/Candidat/Mon_CV"
                    variant="primary"
                    className="w-full"
                  >
                    Mon CV
                  </NavbarButton>
                  <NavbarButton
                    onClick={() => setIsMobileMenuOpen(false)}
                    href="/Candidat/Mon_Profile"
                    variant="primary"
                    className="w-full"
                  >
                    Mon Profile
                  </NavbarButton>
                  <NavbarButton
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    variant="secondary"
                    className="w-full text-red-600 bg-red-50 hover:bg-red-100 border-red-200"
                  >
                    Se déconnecter
                  </NavbarButton>
                </>
              ) : (
                <>
                  <Link
                    href="/Inscription"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="relative flex items-center gap-3 text-neutral-600 dark:text-neutral-300 py-2 w-full border-b border-neutral-100 dark:border-neutral-800 last:border-0"
                  >
                    <NavbarButton
                      onClick={() => setIsMobileMenuOpen(false)}
                      variant="primary"
                      className="w-full"
                    >
                      Inscription
                    </NavbarButton>
                  </Link>

                  <Link
                    href="/Connexion"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="relative flex items-center gap-3 text-neutral-600 dark:text-neutral-300 py-2 w-full border-b border-neutral-100 dark:border-neutral-800 last:border-0"
                  >
                    <NavbarButton
                      onClick={() => setIsMobileMenuOpen(false)}
                      variant="primary"
                      className="w-full"
                    >
                      Se Connecter
                    </NavbarButton>
                  </Link>
                </>
              )}
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>

      {/* Navbar */}
    </div>
  );
}
