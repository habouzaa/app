/* ============================================================
   PREP+ — data.js  v2
   Données : Emploi du temps + Flashcards
   ============================================================ */

/* ===================================================================
   EMPLOI DU TEMPS HEBDOMADAIRE
   Clés : "Lundi" | "Mardi" | "Mercredi" | "Jeudi" | "Vendredi"
          | "Samedi" | "Dimanche"
   =================================================================== */
const SCHEDULE = {
  "Lundi": [
    {"time": "06h15 - 07h00", "task": "Réveil et Préparation"},
    {"time": "07h00 - 07h30", "task": "Trajet (Lecture Newsletter)"},
    {"time": "07h30 - 17h30", "task": "Stage (Commande courses midi / Snacks 10h30-16h30 / 30m Netw.)"},
    {"time": "17h30 - 18h30", "task": "Deep Work Bureau (30m Conseil + 30m Finance)"},
    {"time": "18h30 - 19h00", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "19h00 - 20h00", "task": "Boxe (MMA)"},
    {"time": "20h00 - 20h30", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "20h30 - 21h00", "task": "Douche et Étirements"},
    {"time": "21h00 - 21h20", "task": "Dîner"},
    {"time": "21h20 - 22h00", "task": "Langues (2 x 20 min)"},
    {"time": "22h00 - 22h20", "task": "Lecture"},
    {"time": "22h20",         "task": "Coucher (8h sommeil)"}
  ],
  "Mardi": [
    {"time": "06h15 - 07h00", "task": "Réveil et Préparation"},
    {"time": "07h00 - 07h30", "task": "Trajet (Lecture Newsletter)"},
    {"time": "07h30 - 17h30", "task": "Stage (Snacks 10h30-16h30 / 30m Netw.)"},
    {"time": "17h30 - 18h00", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "18h00 - 19h15", "task": "Salle Push (Inclut échauffement)"},
    {"time": "19h15 - 19h45", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "19h45 - 20h15", "task": "Douche et Étirements"},
    {"time": "20h15 - 20h35", "task": "Dîner"},
    {"time": "20h35 - 21h35", "task": "Deep Work Domicile (30m Conseil + 30m Finance)"},
    {"time": "21h35 - 22h15", "task": "Langues (40 min)"},
    {"time": "22h15 - 22h35", "task": "Lecture"},
    {"time": "22h35",         "task": "Coucher"}
  ],
  "Mercredi": [
    {"time": "06h15 - 07h00", "task": "Réveil et Préparation"},
    {"time": "07h00 - 07h30", "task": "Trajet (Lecture Newsletter)"},
    {"time": "07h30 - 17h30", "task": "Stage (Snacks 10h30-16h30 / 30m Netw.)"},
    {"time": "17h30 - 18h00", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "18h00 - 19h15", "task": "Salle Pull (Inclut échauffement)"},
    {"time": "19h15 - 19h45", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "19h45 - 20h15", "task": "Douche et Étirements"},
    {"time": "20h15 - 20h35", "task": "Dîner"},
    {"time": "20h35 - 21h35", "task": "Deep Work Domicile (30m Conseil + 30m Finance)"},
    {"time": "21h35 - 22h15", "task": "Langues (40 min)"},
    {"time": "22h15 - 22h35", "task": "Lecture"},
    {"time": "22h35",         "task": "Coucher"}
  ],
  "Jeudi": [
    {"time": "06h15 - 07h00", "task": "Réveil et Préparation"},
    {"time": "07h00 - 07h30", "task": "Trajet (Lecture Newsletter)"},
    {"time": "07h30 - 17h30", "task": "Stage (Snacks 10h30-16h30 / 30m Netw.)"},
    {"time": "17h30 - 18h30", "task": "Deep Work Bureau (30m Conseil + 30m Finance)"},
    {"time": "18h30 - 19h00", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "19h00 - 20h00", "task": "Boxe Anglaise"},
    {"time": "20h00 - 20h30", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "20h30 - 21h00", "task": "Douche et Étirements"},
    {"time": "21h00 - 21h20", "task": "Dîner"},
    {"time": "21h20 - 22h00", "task": "Langues (2 x 20 min)"},
    {"time": "22h00 - 22h20", "task": "Lecture"},
    {"time": "22h20",         "task": "Coucher"}
  ],
  "Vendredi": [
    {"time": "06h15 - 07h00", "task": "Réveil et Préparation"},
    {"time": "07h00 - 07h30", "task": "Trajet (Lecture Newsletter)"},
    {"time": "07h30 - 17h30", "task": "Stage (Snacks 10h30-16h30 / 30m Netw.)"},
    {"time": "17h30 - 18h30", "task": "Deep Work Bureau (30m Conseil + 30m Finance)"},
    {"time": "18h30 - 19h00", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "19h00 - 20h00", "task": "Grappling"},
    {"time": "20h00 - 20h30", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "20h30 - 21h15", "task": "Course à Pied (Départ domicile)"},
    {"time": "21h15 - 21h45", "task": "Douche et Étirements"},
    {"time": "21h45 - 22h05", "task": "Dîner"},
    {"time": "22h05 - 22h45", "task": "Langues (40 min)"},
    {"time": "22h45 - 23h05", "task": "Lecture"},
    {"time": "23h05",         "task": "Coucher"}
  ],
  "Samedi": [
    {"time": "07h30 - 08h00", "task": "Réveil et Trajet (Appli Prépa / Newsletter)"},
    {"time": "08h00 - 09h15", "task": "Salle Legs (Inclut échauffement)"},
    {"time": "09h15 - 09h45", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "09h45 - 10h15", "task": "Douche et Étirements"},
    {"time": "10h30 - 10h45", "task": "Snack"},
    {"time": "10h45 - 11h15", "task": "Réception courses"},
    {"time": "11h15 - 12h30", "task": "Meal Prep (Week-end)"},
    {"time": "12h30 - 12h50", "task": "Déjeuner rapide"},
    {"time": "12h50 - 13h20", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "13h20 - 18h30", "task": "Bibliothèque (Travail 4h + Langues 40m + Échecs 30m)"},
    {"time": "16h30 - 16h45", "task": "Snack (Pendant biblio)"},
    {"time": "18h30 - 19h00", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "Soirée",        "task": "Lecture (20 min) + Libre"}
  ],
  "Dimanche": [
    {"time": "07h30 - 08h00", "task": "Réveil et Trajet (Appli Prépa / Newsletter)"},
    {"time": "08h00 - 09h15", "task": "Salle Full Body (Inclut échauffement)"},
    {"time": "09h15 - 09h45", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "09h45 - 10h15", "task": "Douche et Étirements"},
    {"time": "10h15 - 11h45", "task": "Laverie"},
    {"time": "11h45 - 12h00", "task": "Snack"},
    {"time": "12h00 - 14h25", "task": "Meal Prep (Semaine)"},
    {"time": "14h25 - 14h45", "task": "Déjeuner rapide"},
    {"time": "14h45 - 15h15", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "15h15 - 20h25", "task": "Bibliothèque (Travail 4h + Langues 40m + Échecs 30m)"},
    {"time": "16h30 - 16h45", "task": "Snack (Pendant biblio)"},
    {"time": "20h25 - 20h55", "task": "Trajet (Appli Prépa / Newsletter)"},
    {"time": "20h55 - 21h15", "task": "Dîner"},
    {"time": "21h15 - 21h35", "task": "Transition et Rangement"},
    {"time": "21h35 - 21h55", "task": "Lecture"},
    {"time": "21h55 - 22h15", "task": "Détente finale"},
    {"time": "22h15",         "task": "Coucher"}
  ]
};


/* ===================================================================
   FLASHCARDS — CABINETS MBB
   Format : { recto: "…", verso: "…" }
   Pour ajouter des cartes : copiez un objet, modifiez, virgule à la fin.
   =================================================================== */
const FLASHCARDS_CABINETS = [

  // — McKinsey —
  {
    recto: "McKinsey & Company\nAnnée de fondation & fondateur",
    verso: "Fondé en 1926 par James O. McKinsey à Chicago. ~45 000 consultants dans 130+ pays."
  },
  {
    recto: "McKinsey\nConcept clé : l'Obligation to Dissent",
    verso: "Tout consultant est tenu de partager son désaccord ouvertement, quel que soit le rang hiérarchique. Pilier de la culture intellectuelle du cabinet."
  },
  {
    recto: "McKinsey\nPrincipaux secteurs & forces",
    verso: "Généraliste de référence. Forces : stratégie corporate, organisation, digital (McKinsey Digital), public sector. Publie la McKinsey Quarterly & le Global Institute."
  },

  // — BCG —
  {
    recto: "Boston Consulting Group (BCG)\nFondation & innovation stratégique majeure",
    verso: "Fondé en 1963 par Bruce Henderson. Inventeur de la Matrice BCG (1968) et de la courbe d'expérience."
  },
  {
    recto: "BCG\nPhilosophie & positionnement",
    verso: "Pensée intellectuelle, innovation conceptuelle. Culture 'geek du conseil'. Fort en stratégie de transformation et en innovation."
  },
  {
    recto: "BCG\nChiffres clés (2024)",
    verso: "~32 000 collaborateurs, 50+ pays, CA >$12 Md. Siège à Boston. Recrute massivement des profils ingénieurs & PhD."
  },

  // — Bain —
  {
    recto: "Bain & Company\nFondation & culture d'origine",
    verso: "Fondé en 1973 par Bill Bain (ex-BCG). Principe d'un seul client par secteur par pays. Culture 'Bainies' très soudée."
  },
  {
    recto: "Bain\nSpécialité & différenciation",
    verso: "Résultats clients mesurables, relations long-terme. Pionnier du conseil en Private Equity. Fort en Consumer & Retail."
  },
  {
    recto: "Bain\nChiffres clés (2024)",
    verso: "~12 000 collaborateurs, 65+ bureaux. Siège à Boston. CA ~$6 Md. Classé #1 Glassdoor 'Best Place to Work'."
  },

  // — MBB comparaisons —
  {
    recto: "MBB\nDifférence de culture entre les 3 cabinets",
    verso: "McKinsey : rigueur analytique & prestige. BCG : curiosité intellectuelle & innovation. Bain : résultats concrets & esprit d'équipe."
  },
  {
    recto: "MBB\nStructure typique d'une équipe projet",
    verso: "1 Partner + 1 Manager + 2-3 Consultants. Durée projet : 4-12 semaines. Facturation : ~$500k–$2M+/semaine."
  },
  {
    recto: "MBB\nCursus typique d'un consultant junior",
    verso: "Associate/Analyst (0–2 ans) → Consultant → Manager → Principal → Partner. 'Up or Out' après chaque étape."
  },

  // ↓ Ajoutez vos propres cartes ici ↓
];


/* ===================================================================
   FLASHCARDS — CHIFFRES CLÉS
   =================================================================== */
const FLASHCARDS_CHIFFRES = [

  // — Démographie —
  {
    recto: "Population mondiale",
    verso: "≈ 8,2 milliards (2024). Croissance ~0,9 %/an. L'Inde est devenue le pays le plus peuplé en 2023, devant la Chine."
  },
  {
    recto: "Population de la France",
    verso: "≈ 68 millions d'habitants (2024). Densité ~105 hab/km². Île-de-France : ~12 M."
  },
  {
    recto: "Population des États-Unis",
    verso: "≈ 335 millions (2024). 3e pays le plus peuplé. New York : ~8 M. Los Angeles : ~4 M."
  },
  {
    recto: "Population de la Chine",
    verso: "≈ 1,41 milliard (2024, en légère baisse). Politique de l'enfant unique jusqu'en 2015. Pékin : ~22 M."
  },

  // — PIB & économie —
  {
    recto: "PIB mondial",
    verso: "≈ $105 000 Md (2023). USA : 25 %. Chine : 17 %. Zone Euro : 15 %. France : ~2,7 %."
  },
  {
    recto: "PIB de la France",
    verso: "≈ $3 100 Md / €2 800 Md (2023). 7e économie mondiale. PIB/habitant ≈ €42 000. Chômage ≈ 7 %."
  },
  {
    recto: "PIB des États-Unis",
    verso: "≈ $27 400 Md (2023). 1re économie mondiale. PIB/habitant ≈ $80 000. Chômage ≈ 3,7 %."
  },
  {
    recto: "Taille du marché mondial du luxe",
    verso: "≈ €362 Md (2023, Bain-Altagamma). Croissance ~9 %/an sur 10 ans. Asie-Pacifique : 35 % du marché."
  },

  // — Entreprises de référence —
  {
    recto: "Capitalisation boursière d'Apple",
    verso: "≈ $3 000 Md (2024). 1re capitalisation mondiale. CA ≈ $385 Md. Marge nette ~25 %."
  },
  {
    recto: "Chiffre d'affaires de LVMH",
    verso: "≈ €86 Md (2023). 1er groupe mondial de luxe. 75+ maisons. Résultat opérationnel ≈ €21 Md."
  },
  {
    recto: "Marché mondial du conseil en management",
    verso: "≈ $350 Md (2023). MBB : ~15–20 % du segment premium. Croissance annuelle ~8 %."
  },
  {
    recto: "Chiffre d'affaires de TotalEnergies",
    verso: "≈ $237 Md (2023). 1re capitalisation française (~€150 Md). Présent dans 130 pays. ~100 000 employés."
  },

  // — Ratios & benchmarks —
  {
    recto: "Marge EBITDA typique par secteur",
    verso: "SaaS : 25–40 %. Grande distrib. : 4–7 %. Pharma : 30–40 %. Aéro : 12–18 %. Conseil : 25–35 %."
  },
  {
    recto: "Dette publique française",
    verso: "≈ 110 % du PIB (2024). ~€3 200 Md. Charge de la dette : ~€50 Md/an, 2e poste budgétaire."
  },
  {
    recto: "Salaire médian en France",
    verso: "≈ €2 000 net/mois (2023). SMIC net ≈ €1 380/mois. Salaire moyen ≈ €2 400 net/mois."
  },

  // ↓ Ajoutez vos propres cartes ici ↓
];