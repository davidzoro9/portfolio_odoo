# 📊 Formation Accélérée : Data Analyst Excel (Bilingue FR/EN)
*Ce guide vous prépare à réussir les tests et les questions techniques d'analyse de données avec Excel et SQL.*

---

## 🛠️ PARTIE 1 : Les Formules Excel Indispensables (Essential Formulas)

Dans un test d'analyse, on vous demandera d'expliquer ou d'écrire des formules. Voici les plus importantes :

### 1. RECHERCHEX / XLOOKUP (Recherche moderne)
*   **FR** : Sert à chercher une valeur dans un tableau et à renvoyer une valeur correspondante dans une autre colonne.
*   **EN** : *Used to find a value in a table and return a corresponding value from another column.*
*   **Exemple** : `=XLOOKUP(A2, Products!A:A, Products!B:B)`
    *   *Signification* : Cherche l'ID produit en A2 dans la colonne A de l'onglet "Products", et renvoie le nom du produit situé dans la colonne B.

### 2. SOMME.SI.ENS / SUMIFS (Somme avec critères)
*   **FR** : Additionne les valeurs d'une colonne si plusieurs conditions sont remplies.
*   **EN** : *Adds values in a range that meet multiple criteria.*
*   **Exemple** : `=SUMIFS(Sales!C:C, Sales!A:A, "France", Sales!B:B, "Odoo")`
    *   *Signification* : Additionne le montant des ventes (colonne C) uniquement si le pays (colonne A) est "France" ET le produit (colonne B) est "Odoo".

### 3. SI / IFERROR (Gestion des erreurs)
*   **FR** : Permet d'éviter d'afficher des erreurs comme `#N/A` ou `#DIV/0!` dans vos rapports en affichant un texte à la place (comme "Donnée manquante" ou `0`).
*   **EN** : *Catches and handles errors in formulas by returning a custom value instead of an error code.*
*   **Exemple** : `=IFERROR(B2/C2, 0)`
    *   *Signification* : Divise B2 par C2, mais si cela crée une erreur (ex: division par 0), affiche `0`.

### 4. Nettoyage de texte : TRIM & CLEAN
*   **FR** : `TRIM` supprime les espaces en trop au début, à la fin et entre les mots. `CLEAN` supprime les caractères invisibles ou non imprimables (fréquent après un export de base de données).
*   **EN** : *`TRIM` removes extra spaces from text. `CLEAN` removes non-printable characters (common after database exports).*
*   **Exemple** : `=TRIM(CLEAN(A2))`

---

## 🧹 PARTIE 2 : Le Processus de Nettoyage de Données (Data Cleaning Workflow)

Si on vous donne un fichier Excel "sale" (messy data) à nettoyer, voici les étapes à suivre et à documenter :

### Étape 1 : Supprimer les Doublons (Remove Duplicates)
*   **Action** : Allez dans l'onglet **Données** > **Supprimer les doublons** (Data > Remove Duplicates).
*   **Description en anglais** : *"I selected the dataset and used the 'Remove Duplicates' tool based on the unique ID column to ensure data uniqueness."*

### Étape 2 : Harmoniser les formats (Standardize Formats)
*   **Dates** : Assurez-vous que toutes les dates ont le même format (ex: `YYYY-MM-DD`).
*   **Texte** : Utilisez les formules `UPPER` (MAJUSCULE) ou `PROPER` (Nom Propre) pour harmoniser les noms.
*   **Description en anglais** : *"I standardized date formats to YYYY-MM-DD and corrected text case inconsistencies using logical formulas."*

### Étape 3 : Gérer les valeurs vides / manquantes (Handle Null/Missing Values)
*   **Action** : Ne laissez pas de cellules vides si elles faussent les calculs. Remplissez-les par `0` (pour des chiffres) ou `"N/A"` (pour du texte).
*   **Description en anglais** : *"I identified missing values and replaced blank cells with '0' for numerical data or 'N/A' for categorical columns to avoid calculation errors."*

---

## 🔍 PARTIE 3 : Détection des Anomalies (Finding Anomalies / Inconsistencies)

Un bon analyste doit repérer les erreurs logiques dans les données.

### 💡 Exemples typiques d'anomalies à chercher dans un exercice :
1.  **Erreur de calcul** : `Total Price` n'est pas égal à `Quantity` × `Unit Price`.
    *   *Explication en anglais* : *"I detected mathematical errors where the total cost column did not equal quantity multiplied by unit price."*
2.  **Date incohérente** : La date de fin de contrat ou de retour de mission est *antérieure* (avant) la date de début.
    *   *Explication en anglais* : *"I found chronological inconsistencies where end dates were set before start dates."*
3.  **Valeurs hors normes (Outliers)** : Une quantité commandée de 9999 alors que la moyenne est de 5.
    *   *Explication en anglais* : *"I performed outlier detection and identified extremely high quantities that looked like entry typos."*

---

## 📝 PARTIE 4 : Vocabulaire et Expressions Bilingues pour le Test

Voici les phrases clés à utiliser pour expliquer vos analyses à l'IA :

| Français | Anglais (À écrire/dire) |
| :--- | :--- |
| **J'ai filtré les données par région.** | *I filtered the dataset by region.* |
| **J'ai créé un tableau croisé dynamique pour résumer les ventes.** | *I created a pivot table to summarize total sales.* |
| **Cette formule cherche l'adresse email du client.** | *This formula retrieves the customer's email address.* |
| **J'ai identifié 5 doublons et je les ai supprimés.** | *I identified 5 duplicates and removed them.* |
| **Il y a une incohérence entre ces deux colonnes.** | *There is an inconsistency between these two columns.* |
| **Les données ont été nettoyées et validées.** | *The data has been cleaned and validated.* |
