// app/api/pdf/route.ts
import puppeteer from "puppeteer";

export async function POST(req: Request) {

    try {

        const fullHtml = await req.json().then((e) => e.cv);

        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();

        // Set a longer timeout for page operations
        page.setDefaultTimeout(60000); // 60 seconds

        // ✅ Charge le HTML depuis une string
        // Use 'domcontentloaded' instead of 'networkidle0' for better reliability with external resources
        await page.setContent(fullHtml, {
            waitUntil: "domcontentloaded",
            timeout: 60000
        });

        // Wait for any external resources (fonts, images) to load
        await new Promise(resolve => setTimeout(resolve, 2000));

        // 4️⃣ Générer le PDF
        const pdf = await page.pdf({
            format: "A4",
            printBackground: true,
            // preferCSSPageSize: true,

            margin: { top: "0mm", bottom: "0mm", left: "0mm", right: "0mm" },
        });

        await browser.close();
        // const pdf = await makePDFFromDomain("http://localhost:3000/Candidat/Mon_CV/Test");

        return new Response(pdf as any, {
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": 'attachment; filename="test.pdf"',
            },
        });

    } catch (error) {
        console.error("PDF Generation Error:", error);

        return new Response(
            JSON.stringify({
                error: "Failed to generate PDF",
                details: error instanceof Error ? error.message : "Unknown error"
            }),
            {
                status: 500,
                headers: { "Content-Type": "application/json" }
            }
        );
    }

}