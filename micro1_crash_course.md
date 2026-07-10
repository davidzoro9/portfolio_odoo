# 🎓 Cours Accéléré & Astuces Pratiques pour l'Entretien micro1
*Ce guide vous donne des cours et exercices pratiques pour réussir chacun des 6 modules de l'entretien.*

---

## 🌐 COURS 1 : Web Browsing & Online Research (Navigation & Recherche)

Dans ce module, vous devez trouver des informations précises sur le web de manière rapide et structurée.

### 💡 Astuces :
*   **Utilisez le raccourci `Ctrl + F` (Rechercher dans la page)** : Dès que vous arrivez sur une page longue avec beaucoup de texte, appuyez sur `Ctrl + F` et tapez le mot-clé recherché (ex: "Contact", "CEO", "Price", "Address") pour le localiser en 1 seconde.
*   **Analysez l'URL** : Regardez toujours la barre d'adresse pour vérifier que vous êtes au bon endroit (ex: si on vous demande d'aller sur la page de tarification, l'URL doit se terminer par `/pricing` ou `/tarifs`).
*   **Regardez en bas de page (Footer)** : Les liens vers les mentions légales, la page contact, les conditions d'utilisation, ou l'équipe ("About us") se trouvent presque toujours tout en bas de la page.

---

## 📸 COURS 2 : Screenshot Capture & Tooling (Maîtrise des Captures d'Écran)

On vous demandera de prendre des captures d'écran ciblées (*cropped screenshots*) pour prouver vos actions ou montrer un élément précis.

### 💡 Astuces :
*   **Raccourci Windows indispensable** : Appuyez simultanément sur `Touche Windows + Maj (Shift) + S`. Votre écran va s'assombrir, et vous pourrez glisser votre souris pour sélectionner **uniquement** la zone à capturer.
*   **Que faut-il capturer ?**
    *   Si on vous demande de capturer un bouton : Capturez le bouton **avec un peu de contexte autour** (pour qu'on comprenne où il se trouve sur la page).
    *   Si on vous demande de capturer une erreur : Capturez le message d'erreur ET, si possible, la barre d'adresse URL en haut pour prouver sur quel lien l'erreur s'est produite.
*   **Ce qu'il faut éviter** : Ne prenez jamais de capture de tout votre écran (avec vos dossiers personnels ou l'heure de votre barre des tâches en bas) sauf si c'est explicitement demandé par le test.

---

## 🏷️ COURS 3 : Data Annotation & QA (Détection d'Anomalies / Edge Cases)

Ce module consiste à identifier des éléments web et à repérer des bugs ou cas limites (*edge cases*).

### 💡 Cours sur les éléments Web à connaître :
*   **Input Field (Champ de saisie)** : Zone où l'utilisateur écrit du texte (ex : champ Email, mot de passe).
*   **Dropdown / Select Menu (Menu déroulant)** : Liste d'options qui s'ouvre au clic (ex : choix du pays).
*   **Call to Action (CTA) / Button** : Bouton sur lequel on clique pour valider (ex : "Submit", "Register").
*   **Hyperlink (Lien)** : Texte cliquable (souvent bleu ou souligné) qui redirige vers une autre page.

### 💡 Qu'est-ce qu'un "Edge Case" (Cas Limite) ou une anomalie ?
C'est quand un site web ne fonctionne pas dans certaines conditions particulières :
1.  **Text Overlap (Superposition de texte)** : Deux blocs de texte s'écrivent l'un sur l'autre, rendant la lecture impossible.
2.  **Broken Link (Lien cassé)** : Cliquer sur un lien affiche une page vide ou une erreur `404 Not Found`.
3.  **Non-responsive Button** : Vous cliquez sur un bouton de validation, mais rien ne se passe (pas de chargement, pas de message d'erreur).
4.  **Form Validation Fail** : Le formulaire vous laisse valider alors que vous n'avez pas rempli les champs obligatoires, ou inversement, refuse une adresse email valide.

---

## 📋 COURS 4 : Instruction-Following (Respect Strict des Directives)

L'IA va évaluer votre capacité à obéir à des consignes très détaillées sans faire d'erreurs d'inattention.

### 💡 Astuces :
*   **Lisez la consigne deux fois** avant de faire la moindre action.
*   **Repérez les mots de restriction** :
    *   *Only* (Uniquement) : *"Click ONLY on the green button"* -> Ne cliquez sur aucun autre élément vert qui n'est pas un bouton.
    *   *Exactly* (Exactement) : *"Enter exactly 5 digits"* -> N'entrez pas 4 ou 6 chiffres.
    *   *Do not* (Ne pas) : *"Do not hover over the menu"* -> Évitez de passer votre souris sur la zone du menu.
*   **Exemple d'exercice d'instruction-following** :
    *   *Consigne* : "Allez sur Google.com, tapez 'Odoo CRM', cliquez sur le premier lien non-publicitaire, puis prenez une capture d'écran du bouton d'essai gratuit."
    *   *Piège* : Cliquer sur le premier lien de la page qui est une annonce publicitaire (marqué "Ad" ou "Sponsorisé"). Vous devez sauter les annonces et cliquer sur le premier résultat organique.

---

## ✍️ COURS 5 : Documentation (Rédiger vos rapports en Anglais)

Après avoir effectué les tâches, vous devez écrire ce que vous avez fait. Voici la structure idéale pour rédiger en anglais de manière professionnelle.

### 💡 Modèle de rapport à réutiliser :

```text
Task: [Indiquez l'objectif de la tâche]
Steps executed:
1. Navigated to [URL du site].
2. Searched for "[Mot clé recherché]".
3. Clicked on the link "[Nom du lien]".
4. Took a screenshot of [Élément capturé].

Expected Result: [Ce qui aurait dû se passer]
Actual Result: [Ce qui s'est réellement passé]

Anomalies / Observations: [Si vous avez vu un bug] (ex: "The search bar did not return any results" ou "The page took more than 5 seconds to load").
```

---

## 🇺🇸 COURS 6 : Language Assessment (Vocabulaire Anglais pour l'Évaluation)

Voici des phrases types que l'IA peut utiliser et ce qu'elles veulent dire :

*   **"Ensure the input is valid"** : Assurez-vous que la saisie est correcte.
*   **"Locate the pricing page and verify the billing options"** : Localisez la page des tarifs et vérifiez les options de facturation.
*   **"Identify any visual defects on the landing page"** : Identifiez les défauts visuels sur la page d'accueil.
*   **"Submit the form after filling in all mandatory fields"** : Soumettez le formulaire après avoir rempli tous les champs obligatoires.
