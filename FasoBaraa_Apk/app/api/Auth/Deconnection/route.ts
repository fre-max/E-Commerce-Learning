export async function POST(req: Request) {
    return new Response(
        JSON.stringify({ message: "Déconnecté" }),
        {
            status: 200,
            headers: {
                "Set-Cookie": `Auth=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`,
            },
        }
    );
}
