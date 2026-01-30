import { NextRequest, NextResponse } from 'next/server';
import { Verify } from './lib/jose/Jose_function';

/**
 * Middleware de protection des routes authentifiées
 * Vérifie la présence et la validité du token JWT dans les cookies
 * Redirige vers /Connexion si l'authentification échoue
 */
export async function middleware(req: NextRequest) {
    const cookie = req.cookies.get("Auth");
    const url = req.nextUrl.pathname;

    // Créer l'URL de redirection dynamique basée sur l'URL actuelle
    // ✅ Fonctionne en local, staging ET production
    const loginUrl = new URL('/Connexion', req.url);

    // Stocker l'URL d'origine pour rediriger après connexion
    loginUrl.searchParams.set('redirect', url);

    // Vérifier la présence du cookie d'authentification
    if (!cookie) {
        console.log(`🔒 [AUTH] Pas de cookie - Redirection vers /Connexion depuis ${url}`);
        return NextResponse.redirect(loginUrl);
    }

    // Vérifier la validité du token avec gestion d'erreur
    try {
        const decoded_token = await Verify(
            cookie.value,
            process.env.JWT_SECRET_KEY as string
        );

        if (decoded_token) {
            // Token valide - Autoriser l'accès
            console.log(`✅ [AUTH] Token valide pour ${url}`);
            return NextResponse.next();
        } else {
            // Token invalide - Rediriger vers connexion
            console.log(`❌ [AUTH] Token invalide - Redirection vers /Connexion`);
            return NextResponse.redirect(loginUrl);
        }
    } catch (error) {
        // Erreur lors de la vérification du token
        console.error('❌ [AUTH] Erreur de vérification du token:', error);
        return NextResponse.redirect(loginUrl);
    }
}

export const config = {
    matcher: [
        "/Candidat/:path*",              // Toutes les pages candidat
        "/Offres/:path*/Email/:path*",   // Candidature par email
        "/Offres/:path*/Whatsapp/:path*" // Candidature par WhatsApp
    ]
    // ["/((?!Connexion|Inscription|Offres).*)"]
};
