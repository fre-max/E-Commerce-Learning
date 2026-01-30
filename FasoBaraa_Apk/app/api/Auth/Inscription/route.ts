import admin from "@/lib/Firebase/fire-admin";
import { processReferralTransaction } from "@/lib/Firebase/referralTransaction";
import { createTokenAccount } from "@/lib/Firebase/tokenFirestore";
import { encrypt } from "@/lib/jose/Jose_function";
import { NextResponse } from "next/server";

export async function POST(request: Request) {

  const { idToken, referredBy } = await request.json();

  if (!idToken) {
    return NextResponse.json(
      { success: false, error: "Token manquant" },
      { status: 400 }
    );
  }

  try {

    // ✅ Étape 2 : créer un token
    // Validation du token avec Firebase Admin
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const { uid, email } = decodedToken;

    const token = await encrypt(
      {
        UserId: uid,
        UserEmail: email,
        // role: "paid", // ou "free"
      },
      "6h",
      process.env.JWT_SECRET_KEY as string,
    );

    await createTokenAccount(uid);

    // ✅ Étape 3 : Traitement du Parrainage (si code fourni)
    if (referredBy && referredBy !== uid) {
      await processReferralTransaction(uid, referredBy);
    }

    // Déterminer si on est en production
    const isProduction = process.env.NODE_ENV === 'production' ||
      process.env.Dev_DEPLOYD === 'Prod';

    // Logs de débogage pour identifier les problèmes de cookie
    console.log('🍪 [INSCRIPTION] Configuration cookie:', {
      isProduction,
      NODE_ENV: process.env.NODE_ENV,
      Dev_DEPLOYD: process.env.Dev_DEPLOYD,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      domain: process.env.COOKIE_DOMAIN || 'auto'
    });

    const res = NextResponse.json(
      // success: true, message: "Compte créé avec sucess !!"
      { success: true, user_cred: decodedToken },
      { status: 201 });

    res.cookies.set({
      name: "Auth",
      value: token,
      httpOnly: true,
      // Toujours secure en production (HTTPS requis)
      secure: isProduction,
      // sameSite 'none' en prod pour OAuth, 'lax' en dev
      sameSite: isProduction ? 'none' : 'lax',
      path: "/",
      // Domaine optionnel pour sous-domaines
      ...(isProduction && process.env.COOKIE_DOMAIN && {
        domain: process.env.COOKIE_DOMAIN
      }),
      maxAge: 60 * 60 * 6  // 6 heures
    });

    console.log('✅ [INSCRIPTION] Cookie "Auth" créé avec succès');

    return res;

  } catch (err: any) {
    console.error("Erreur de vérification du token:", err);
    return NextResponse.json(
      // { success: false, message: "Cet Email existe déja !!" },
      { success: false, error: "Token invalide ou expiré" },
      { status: 401 }
    )
  };

}
