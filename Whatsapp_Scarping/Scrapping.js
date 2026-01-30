import puppeteer from "puppeteer";
import fs from "fs";
import fetch from "node-fetch";

const WEBHOOK_URL = "http://localhost:5678/webhook-test/whatsapp-offres"; // ton webhook n8n
const GROUP_NAME = "Nom de ton groupe WhatsApp"; // 🔁 Remplace ici

export const scrapeWhatsapp = async () => {
  const browser = await puppeteer.launch({
    headless: false, // false = tu vois le navigateur
    userDataDir: "./session", // garde la session connectée
    defaultViewport: null,
  });

  const page = await browser.newPage();
  await page.goto("https://web.whatsapp.com");

  console.log("🔄 Attente du chargement de WhatsApp...");
  await page.waitForSelector("._ak8l"); // container principal

  // Ouvrir ton groupe WhatsApp
  console.log(`📂 Ouverture du groupe "${GROUP_NAME}"...`);
  await page.type("div[contenteditable='true']", GROUP_NAME);
  await page.waitForTimeout(2000);
  await page.keyboard.press("Enter");

  // Attendre le chargement des messages
  await page.waitForSelector("div.message-in, div.message-out");

  // Lire les messages
  const messages = await page.evaluate(() => {
    const elements = document.querySelectorAll(
      "div.message-in, div.message-out"
    );
    return Array.from(elements).map((el) => el.innerText);
  });

  // Lire les anciens messages pour éviter les doublons
  let oldMessages = [];
  if (fs.existsSync("messages.json")) {
    oldMessages = JSON.parse(fs.readFileSync("messages.json"));
  }

  // Garder uniquement les nouveaux
  const newMessages = messages.filter((msg) => !oldMessages.includes(msg));

  if (newMessages.length === 0) {
    console.log("✅ Aucun nouveau message trouvé.");
  } else {
    console.log(`🆕 ${newMessages.length} nouveaux messages trouvés !`);

    // Enregistrer la liste complète
    fs.writeFileSync("messages.json", JSON.stringify(messages, null, 2));

    // Envoyer à n8n
    const payload = {
      groupe: GROUP_NAME,
      nouveaux_messages: newMessages,
      date_scraping: new Date().toISOString(),
    };

    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    console.log("📤 Messages envoyés à n8n !");
  }

  await browser.close();
};

scrapeWhatsapp().catch(console.error);
