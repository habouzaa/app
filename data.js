/* ============================================================
   PREP+ — data.js
   Contenu des Flashcards

   Format de chaque carte :
   { recto: "Question ou thème affiché au recto",
     verso: "Réponse concise affichée au verso" }

   ➜ Pour ajouter vos propres cartes :
       1. Copiez une ligne existante
       2. Modifiez recto & verso
       3. Ajoutez une virgule après chaque objet sauf le dernier
   ============================================================ */


/* ===== CABINETS MBB ===== */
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
    verso: "Fondé en 1963 par Bruce Henderson. Inventeur de la Matrice BCG (1968) — Vaches à lait, Stars, Dilemmes, Poids morts — et de la courbe d'expérience."
  },
  {
    recto: "BCG\nPhilosophie & positionnement",
    verso: "Pensée intellectuelle, innovation conceptuelle. Culture 'geek du conseil'. Fort en stratégie de transformation et en innovation. Publie BCG Henderson Institute."
  },
  {
    recto: "BCG\nChiffres clés (2024)",
    verso: "~32 000 collaborateurs, présent dans 50+ pays, CA estimé >$12 Md. Siège à Boston. Recrute massivement des profils ingénieurs & PhD."
  },

  // — Bain —
  {
    recto: "Bain & Company\nFondation & culture d'origine",
    verso: "Fondé en 1973 par Bill Bain (ex-BCG). Parti du principe d'un seul client par secteur par pays pour éviter les conflits d'intérêts. Culture 'Bainies' très soudée."
  },
  {
    recto: "Bain\nSpécialité & différenciation",
    verso: "Connu pour ses résultats clients mesurables et ses relations long-terme. Pionnier du conseil en Private Equity (PE). Fort en Consumer & Retail."
  },
  {
    recto: "Bain\nChiffres clés (2024)",
    verso: "~12 000 collaborateurs, 65+ bureaux mondiaux. Siège à Boston. CA estimé ~$6 Md. Régulièrement classé #1 Glassdoor 'Best Place to Work'."
  },

  // — MBB comparaisons —
  {
    recto: "MBB\nDifférence de culture entre les 3 cabinets",
    verso: "McKinsey : rigueur analytique & prestige institutionnel. BCG : curiosité intellectuelle & innovation. Bain : résultats concrets & esprit d'équipe."
  },
  {
    recto: "MBB\nStructure typique d'une équipe projet",
    verso: "1 Partner / Associate Partner + 1 Manager + 2-3 Consultants/Associates. Durée projet : 4-12 semaines. Facturations : ~$500k–$2M+/semaine."
  },
  {
    recto: "MBB\nCursus typique d'un consultant junior",
    verso: "Associate/Analyst (0–2 ans) → Consultant (2–4 ans) → Manager (4–6 ans) → Principal/Associate Partner → Partner. 'Up or Out' après chaque étape."
  },

  // ↓ Ajoutez vos propres cartes ici ↓
];


/* ===== CHIFFRES CLÉS ===== */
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
    verso: "≈ 335 millions (2024). 3ème pays le plus peuplé. New York : ~8 M. Los Angeles : ~4 M."
  },
  {
    recto: "Population de la Chine",
    verso: "≈ 1,41 milliard (2024, en légère baisse). Politique de l'enfant unique jusqu'en 2015. Pékin : ~22 M."
  },

  // — PIB & économie —
  {
    recto: "PIB mondial",
    verso: "≈ $105 000 milliards (2023). USA : 25 % du PIB mondial. Chine : 17 %. Zone Euro : 15 %. France : ~2,7 %."
  },
  {
    recto: "PIB de la France",
    verso: "≈ $3 100 milliards / €2 800 Md (2023). 7ème économie mondiale. PIB/habitant ≈ €42 000. Taux de chômage ≈ 7 %."
  },
  {
    recto: "PIB des États-Unis",
    verso: "≈ $27 400 milliards (2023). 1ère économie mondiale. PIB/habitant ≈ $80 000. Taux de chômage ≈ 3,7 %."
  },
  {
    recto: "Taille du marché mondial du luxe",
    verso: "≈ €362 milliards (2023, Bain-Altagamma). Croissance annuelle ~9 % sur 10 ans. LVMH : ~€86 Md de CA. Asie-Pacifique : 35 % du marché."
  },

  // — Entreprises de référence —
  {
    recto: "Capitalisation boursière d'Apple",
    verso: "≈ $3 000 milliards (2024). 1ère capitalisation mondiale. CA ≈ $385 Md. Marge nette ~25 %."
  },
  {
    recto: "Chiffre d'affaires de LVMH",
    verso: "≈ €86 milliards (2023). 1er groupe mondial de luxe. 75+ maisons. Résultat opérationnel ≈ €21 Md. ~196 000 employés."
  },
  {
    recto: "Marché mondial du conseil en management",
    verso: "≈ $350 milliards (2023). MBB représentent ~15–20 % du segment premium. Croissance annuelle ~8 %."
  },
  {
    recto: "Chiffre d'affaires de TotalEnergies",
    verso: "≈ $237 milliards (2023). 1ère capitalisation française (~€150 Md). Présent dans 130 pays. ~100 000 employés."
  },

  // — Ratios & benchmarks utiles —
  {
    recto: "Marge EBITDA typique par secteur",
    verso: "Logiciels/SaaS : 25–40 %. Grande distribution : 4–7 %. Pharmaceutique : 30–40 %. Aéronautique : 12–18 %. Conseil : 25–35 %."
  },
  {
    recto: "Dette publique française",
    verso: "≈ 110 % du PIB (2024). ~€3 200 milliards. Charge de la dette : ~€50 Md/an, 2ème poste budgétaire."
  },
  {
    recto: "Salaire médian en France",
    verso: "≈ €2 000 net/mois (2023). SMIC net ≈ €1 380/mois. Salaire moyen ≈ €2 400 net/mois."
  },

  // ↓ Ajoutez vos propres cartes ici ↓
];