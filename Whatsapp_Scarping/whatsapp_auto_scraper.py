
import os
import time
import json
from datetime import datetime
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
import requests

# 🔹 Liste des groupes à récupérer
GROUPS = [
    "Marché d'Emplois et Opportunités",
    # "",
    # "ArtiVisio Annonces"
]

# 🔹 URL de ton webhook n8n
WEBHOOK_URL = "http://localhost:5678/webhook-test/whatsapp-offres"

# 🔹 Dossier pour stocker les logs et derniers messages
LOG_DIR = "C:\\whatsapp_logs"
os.makedirs(LOG_DIR, exist_ok=True)

def load_last_messages(group_name):
    path = os.path.join(LOG_DIR, f"{group_name}_last.json")
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

def save_last_messages(group_name, messages):
    path = os.path.join(LOG_DIR, f"{group_name}_last.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(messages, f, ensure_ascii=False, indent=2)

def run_whatsapp_task():
    print("=== Lancement du scraping WhatsApp multi-groupes ===")

    # Configuration du navigateur
    chrome_options = Options()
    chrome_options.add_argument(r"--user-data-dir=C:\selenium_profile")
    chrome_options.add_argument("--profile-directory=Default")
    chrome_options.add_argument("--start-maximized")
    # chrome_options.add_argument("--headless=new") # décommente si tu veux en arrière-plan

    service = Service("C:\\Program Files\\Google\\Chrome\\Application\\chromedriver.exe")
    driver = webdriver.Chrome(service=service, options=chrome_options)

    try:
        driver.get("https://web.whatsapp.com")
        print("Ouverture de WhatsApp Web...")
        time.sleep(45)  # attendre l'initialisation

        for group_name in GROUPS:
            print(f"\n🔹 Traitement du groupe : {group_name}")

            # Recherche du groupe
            search_box = driver.find_element(By.CSS_SELECTOR, "div[contenteditable='true'][data-tab='3']")
            search_box.clear()
            search_box.click()
            time.sleep(1)
            search_box.send_keys(group_name)
            time.sleep(2)
            search_box.send_keys(Keys.ENTER)
            time.sleep(5)  # attendre que le chat s'affiche

            # Récupère tous les messages visibles
            messages = driver.find_elements(By.CSS_SELECTOR, "div._akbu span.selectable-text")
            text_list = [msg.text for msg in messages if msg.text.strip() != ""]

            # Charger les derniers messages sauvegardés pour éviter les doublons
            old_messages = load_last_messages(group_name)
            new_messages = [msg for msg in text_list if msg not in old_messages]

            if not new_messages:
                print(f"✅ Aucun nouveau message pour '{group_name}'")
            else:
                print(f"🆕 {len(new_messages)} nouveaux messages trouvés pour '{group_name}'")

                # Enregistrer la liste complète pour la prochaine exécution
                save_last_messages(group_name, text_list)

                # Envoyer à n8n
                payload = {
                    "groupe": group_name,
                    "nouveaux_messages": new_messages,
                    "date_scraping": datetime.now().isoformat()
                }
                try:
                    response = requests.post(WEBHOOK_URL, json=payload)
                    if response.status_code == 200:
                        print(f"📤 Messages envoyés à n8n avec succès pour '{group_name}'")
                    else:
                        print(f"⚠️ Échec envoi à n8n, status: {response.status_code}")
                except Exception as e:
                    print(f"❌ Erreur envoi à n8n : {e}")

        print("\n🎉 Scraping terminé pour tous les groupes !")

    except Exception as e:
        print(f"❌ Erreur générale : {e}")

    finally:
        driver.quit()
        print("Fermeture du navigateur.")

if __name__ == "__main__":
    run_whatsapp_task()
