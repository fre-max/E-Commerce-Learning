// app/lib/session.ts
import { jwtVerify, SignJWT, type JWTPayload } from "jose";

/**
 * 🔒 Crée et chiffre un token
* Fonction Async
* @param payload Données à stocker dans le token
* @param Secret_Coder La string qui permet de codé
*/
export async function encrypt(payload: JWTPayload, expiration: string | number | Date = "1h", Secret_Coder: string) {
    const secret = new TextEncoder().encode(Secret_Coder);

    const token = await new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime(expiration)
        .sign(secret);

    return token;
}

/**
 * 🔓 Déchiffre et vérifie un token
 * Fonction Async
 * @param token Le token JWT à déchiffrer
 * @param Secret_Coder La string qui permet de codé
*/

export async function Verify(token: string, Secret_Coder: string) {
    const secret = new TextEncoder().encode(Secret_Coder);
    try {
        const { payload } = await jwtVerify(token, secret);
        return payload;
    } catch (err) {
        console.error("❌ Erreur lors de la vérification du token :", err);
        return null;
    }
}

