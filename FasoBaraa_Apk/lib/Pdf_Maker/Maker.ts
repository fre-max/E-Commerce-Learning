// @/lib/pdf.ts
import chromium from "@sparticuz/chromium-min";
import puppeteer from "puppeteer";
import puppeteerCore from "puppeteer-core";

async function getBrowser() {
    // const REMOTE_PATH = process.env.CHROMIUM_REMOTE_EXEC_PATH;
    const LOCAL_PATH = process.env.MODE;
    if (!LOCAL_PATH) {
        throw new Error("Missing a path for chromium executable");
    }

    if (LOCAL_PATH !== "production") {
        return await puppeteerCore.launch({
            args: chromium.args,
            executablePath: await chromium.executablePath(
                process.env.CHROMIUM_REMOTE_EXEC_PATH,
            ),
            defaultViewport: null,
            headless: true,
        });
    }
    return await puppeteer.launch({
        headless: true,
    }).catch((er) => console.log('Erreur : ', er));
    // return await puppeteerCore.launch({
    //     executablePath: LOCAL_PATH,
    //     defaultViewport: null,
    //     headless: true,
    // });
}

export const makePDFFromDomain = async (url: string): Promise<Buffer> => {
    try {
        const browser = await getBrowser();
        const page = await browser?.newPage();

        page?.on("pageerror", (err: any) => {
            throw err;
        });
        page?.on("error", (err: any) => {
            throw err;
        });

        await page?.goto(url);
        await page?.setViewport({ width: 1080, height: 1024 });

        const pdf = await page?.pdf({
            format: "A4",
            printBackground: true,
            margin: { top: "0", right: "0", bottom: "0", left: "0" },
            preferCSSPageSize: true,
            displayHeaderFooter: false,
            scale: 1.0,
        });

        return Buffer.from(pdf as any);
    } catch (error) {
        throw error;
    }
};
