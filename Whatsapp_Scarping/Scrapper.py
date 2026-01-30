import time
import os
import base64
from datetime import datetime
import requests
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options

# === CONFIGURATION ===
GROUPS = [
    "Vie",
    # "Marché d'Emplois et Opportunités",
 # "ArtiVisio Annonces"
]  # Nom exact des groupes WhatsApp
WEBHOOK_URL = "http://localhost:5678/webhook-test/whatsapp-offres"  # webhook n8n
LOG_DIR = r"C:\whatsapp_logs"
MEDIA_DIR = os.path.join(LOG_DIR, "media")
CHROME_DRIVER_PATH = r"C:\Program Files\Google\Chrome\Application\chromedriver.exe"  # chemin correct de chromedriver
SELENIUM_PROFILE = r"C:\selenium_profile"


def open_group(driver, group_name):
    """
    Ouvre un groupe WhatsApp en utilisant la barre de recherche,
    en cliquant sur le premier résultat visible après recherche.
    """
    try:
        # 1. Focus sur la barre de recherche
        search_box = driver.find_element(By.XPATH, "//div[@contenteditable='true'][@data-tab='3']")
        search_box.clear()
        search_box.send_keys(group_name)
        time.sleep(2)  # laisse WhatsApp filtrer les résultats

        # 2. Chercher le premier résultat visible
        # Cherche le premier élément avec un attribut 'title' visible
        first_result = driver.find_element(By.XPATH, "//*[@title]")

        first_result.click()
        time.sleep(15)
        print(f"Groupe ouvert : {group_name}")
        return True
    except Exception as e:
        print(f"Impossible d’ouvrir le groupe {group_name} :", e)
        return False

# === FONCTIONS UTILITAIRES ===

def setup_driver():
    chrome_options = Options()
    os.makedirs(SELENIUM_PROFILE, exist_ok=True)
    chrome_options.add_argument(f"--user-data-dir={SELENIUM_PROFILE}")
    chrome_options.add_argument("--start-maximized")
    service = Service(CHROME_DRIVER_PATH)
    driver = webdriver.Chrome(service=service, options=chrome_options)
    return driver

def expand_all_messages(driver, max_iterations=10):
    """
    Déplie tous les messages longs jusqu'à ce qu'il n'y ait plus de bouton 'Voir plus / Afficher plus / See more'.
    max_iterations : nombre maximum de passages pour éviter une boucle infinie
    """
    iteration = 0
    while iteration < max_iterations:
        buttons = driver.find_elements(
            By.XPATH,
            "//span[contains(text(),'Afficher plus') or contains(text(),'Voir plus') or contains(text(),'See more')]"
        )
        if not buttons:
            # plus de bouton à cliquer
            break
        for b in buttons:
            try:
                driver.execute_script("arguments[0].click();", b)
                time.sleep(0.15)
            except Exception:
                pass
        iteration += 1
        time.sleep(25)  # petit délai pour que la page recharge le contenu
    print(f"Expansion terminée après {iteration} itérations.")


def save_blob_url_to_file(driver, blob_url, target_path):
    """Récupère un blob URL et l'enregistre en fichier"""
    js = """
    const url = arguments[0];
    const callback = arguments[1];
    fetch(url).then(r => r.blob())
      .then(blob => {
        const reader = new FileReader();
        reader.onloadend = () => callback(reader.result.split(',')[1]);
        reader.readAsDataURL(blob);
      })
      .catch(e => callback(null));
    """
    b64 = driver.execute_async_script(js, blob_url)
    if not b64:
        return False
    with open(target_path, "wb") as f:
        f.write(base64.b64decode(b64))
    return True

def extract_and_save_media_from_chat(driver, group_safe_name):
    os.makedirs(MEDIA_DIR, exist_ok=True)
    # Images
    imgs = driver.find_elements(By.CSS_SELECTOR, "div.copyable-area img")
    count = 0
    for i, img in enumerate(imgs):
        try:
            src = img.get_attribute("src")
            if not src or not src.startswith("blob:"):
                continue
            fname = f"{group_safe_name}_img_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{i}.jpg"
            path = os.path.join(MEDIA_DIR, fname)
            if save_blob_url_to_file(driver, src, path):
                print("Saved image:", path)
                count += 1
        except Exception as e:
            print("Error saving img:", e)
    # Documents
    anchors = driver.find_elements(By.CSS_SELECTOR, "a[href^='blob:']")
    for j, a in enumerate(anchors):
        try:
            href = a.get_attribute("href")
            text = a.text.strip() or f"attachment_{j}"
            safe_name = "".join(c for c in text if c.isalnum() or c in (' ','.','_')).strip()
            ext = ".bin"
            if "." in text:
                ext = "." + text.split(".")[-1]
            fname = f"{group_safe_name}_file_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{j}{ext}"
            path = os.path.join(MEDIA_DIR, fname)
            if save_blob_url_to_file(driver, href, path):
                print("Saved attachment:", path)
                count += 1
        except Exception as e:
            print("Error saving attachment:", e)
    print(f"Saved {count} media files for {group_safe_name}.")

def run_whatsapp_task():
    driver = setup_driver()
    driver.get("https://web.whatsapp.com")
    print("Veuillez scanner le QR code si ce n'est pas déjà fait.")
    time.sleep(10)  # attendre le chargement initial

    os.makedirs(LOG_DIR, exist_ok=True)

    for group_name in GROUPS:
        try:
            safe_name = group_name.replace(" ", "_")
            # Ouvrir le groupe
            open_group(driver,group_name)
            # search_box = driver.find_element(By.XPATH, "//div[@contenteditable='true'][@data-tab='3']")
            # search_box.clear()
            # search_box.send_keys(group_name)
            # time.sleep(2)
            # group_elem = driver.find_element(By.XPATH, f"//span[@title='{group_name}']")
            # group_elem.click()
            # time.sleep(2)

            # expand_all_messages(driver)
            time.sleep(0.5)
            # Récupérer les textes
            Scroll = driver.
            messages = driver.find_elements(By.CSS_SELECTOR, "span.selectable-text")
            text_list = [m.text for m in messages if m.text.strip()]
            # Sauvegarder
            txt_file = os.path.join(LOG_DIR, f"{safe_name}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt")
            with open(txt_file, "w", encoding="utf-8") as f:
                for t in text_list:
                    f.write(t + "\n")
            print(f"Saved messages for {group_name} ({len(text_list)} messages) -> {txt_file}")
            # Sauvegarder médias
            extract_and_save_media_from_chat(driver, safe_name)
            # Envoi à n8n
            if WEBHOOK_URL:
                payload = {"groupe": group_name, "messages": text_list, "date_scraping": datetime.now().isoformat()}
                try:
                    requests.post(WEBHOOK_URL, json=payload)
                    print("Payload envoyé au webhook n8n.")
                except Exception as e:
                    print("Erreur webhook:", e)
        except Exception as e:
            print(f"Erreur sur le groupe {group_name}:", e)
    driver.quit()
    print("Scraping terminé pour tous les groupes.")

# === EXECUTION ===
if __name__ == "__main__":
    print("=== Lancement du scraping WhatsApp multi-groupes ===")
    run_whatsapp_task()
