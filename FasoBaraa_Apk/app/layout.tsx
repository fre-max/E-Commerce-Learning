import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import ClientLayout from "./ClientLayout";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Faso Baraa",
  description: "",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 1. Récupérer le cookie
  const token = await cookies().then((cookies) => cookies.get("Auth")?.value);

  // 2. Vérifier le token et extraire l'ID
  let userId: string | undefined = undefined;

  userId = token;
  console.log("userId", userId);
  // if (token) {
  //   const payload = await Verify(token, process.env.JWT_SECRET_KEY as string);
  //   if (payload?.UserId) {
  //     userId = payload.UserId as string;
  //   }
  // }

  return (
    <html lang="fr">
      <body className="w-full h-full">
        <ClientLayout initialUserId={userId}>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}

