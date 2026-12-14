# -*- coding: utf-8 -*-
"""
Contenu pédagogique — SVT 2BAC SM / SVT
Trois chapitres :
  1. Transmission de l'information génétique par la reproduction sexuée (méiose, brassages)
  2. Les lois statistiques de l'hérédité — monohybridisme
  3. La génétique humaine (arbres généalogiques, caryotype, électrophorèse)
"""

LESSONS = [
    {
        "slug": "meiose",
        "num": "01",
        "template": "meiose.html",
        "title": "Transmission de l'information génétique",
        "subtitle": "Méiose · Brassage · Fécondation",
        "short": "Méiose & brassage",
        "color": "blue",
        "icon": "🧬",
        "video": "https://www.youtube.com/watch?v=MHVZb45eLRs",
        "video_title": "Cours complet : transmission de l'information génétique par la reproduction sexuée",
        "description": "Comment une cellule diploïde fabrique-t-elle des gamètes tous différents ? "
                       "Les deux brassages, les étapes de la méiose et les anomalies chromosomiques.",
        "sections": [
            ("cycles", "Reproduction sexuée & cycles"),
            ("definition", "La méiose en bref"),
            ("etapes", "Les étapes, une par une"),
            ("inter", "Brassage interchromosomique"),
            ("intra", "Brassage intrachromosomique"),
            ("fecondation", "Fécondation & diversité"),
            ("gametogenese", "Gamétogenèse"),
            ("anomalies", "Anomalies de la méiose"),
            ("bilan", "Bilan express"),
            ("quiz", "QCM interactif"),
        ],
    },
    {
        "slug": "monohybridisme",
        "num": "02",
        "template": "monohybridisme.html",
        "title": "Les lois statistiques de l'hérédité",
        "subtitle": "Monohybridisme · Dominance · Codominance",
        "short": "Monohybridisme",
        "color": "red",
        "icon": "🅰️",
        "video": "https://www.youtube.com/watch?v=TmJrEWcviT8",
        "video_title": "Cours complet : les lois statistiques de l'hérédité — monohybridisme",
        "description": "Un seul caractère, deux allèles, des proportions qui tombent juste : "
                       "3/4 – 1/4, l'échiquier de croisement et le test-cross.",
        "sections": [
            ("vocabulaire", "Le vocabulaire à maîtriser"),
            ("dominance", "Dominance totale : les 2 croisements"),
            ("interpretation", "Interprétation chromosomique"),
            ("echiquier", "L'échiquier de croisement"),
            ("testcross", "Le test-cross"),
            ("codominance", "La codominance"),
            ("gene-letal", "Le gène létal (ratio 2:1)"),
            ("gene-gonosomal", "Gène porté sur un gonosome"),
            ("methode", "Méthode BAC pas à pas"),
            ("pieges", "Pièges & erreurs"),
            ("bilan", "Bilan express"),
            ("quiz", "QCM interactif"),
        ],
    },
    {
        "slug": "genetique-humaine",
        "num": "03",
        "template": "genetique_humaine.html",
        "title": "La génétique humaine",
        "subtitle": "Arbres généalogiques · Caryotype · Électrophorèse",
        "short": "Génétique humaine",
        "color": "green",
        "icon": "🌳",
        "video": "https://www.youtube.com/watch?v=Ax9v65dWw-o",
        "video_title": "Cours complet : la génétique humaine — arbres généalogiques, anomalies chromosomiques, électrophorèse",
        "description": "Lire un arbre généalogique, reconnaître un mode de transmission, "
                       "décoder un caryotype et un gel d'électrophorèse : la génétique humaine pas à pas.",
        "sections": [
            ("outils", "Les outils de la génétique humaine"),
            ("pedigree", "Lire un arbre généalogique"),
            ("methode", "La méthode du BAC"),
            ("autosomique", "Maladies autosomiques"),
            ("gonosomique", "Maladies liées au sexe"),
            ("caryotype", "Le caryotype humain"),
            ("anomalies", "Anomalies chromosomiques"),
            ("electrophorese", "L'électrophorèse"),
            ("diagnostic", "Diagnostic prénatal"),
            ("bilan", "Bilan & cadre de référence"),
            ("quiz", "QCM interactif"),
        ],
    },
]

# ---------------------------------------------------------------------------
# Glossaire (sert aussi à la recherche du site)
# ---------------------------------------------------------------------------
GLOSSARY = [
    ("ADN", "Acide désoxyribonucléique : molécule support de l'information génétique, formée de deux brins en double hélice."),
    ("Allèle", "Version d'un gène. Un individu diploïde possède deux allèles pour chaque gène, un sur chaque chromosome homologue."),
    ("Amniocentèse", "Prélèvement de liquide amniotique (vers la 15ᵉ semaine) pour analyser les cellules du fœtus et établir son caryotype."),
    ("Anaphase I", "Étape où les chromosomes homologues se séparent et migrent vers les deux pôles : c'est la réduction chromosomique."),
    ("Aneuploïdie", "Anomalie du nombre de chromosomes : un chromosome en plus (trisomie) ou en moins (monosomie) par rapport à la formule normale."),
    ("Arbre généalogique", "Représentation d'une famille sur plusieurs générations, avec des symboles conventionnels, pour suivre la transmission d'un caractère ou d'une maladie."),
    ("Autosome", "Chromosome non sexuel. Chez l'Homme, il y a 22 paires d'autosomes, notées A, plus la paire de chromosomes sexuels."),

    ("Brassage interchromosomique", "Répartition aléatoire des chromosomes homologues en anaphase I : 2^n combinaisons de gamètes possibles."),
    ("Brassage intrachromosomique", "Recombinaison par crossing-over en prophase I : crée de nouvelles combinaisons d'allèles sur un même chromosome."),
    ("Caryotype", "Photographie classée des chromosomes d'une cellule, par paires et par taille."),
    ("Cellule diploïde", "Cellule à 2n chromosomes, c'est-à-dire deux exemplaires de chaque chromosome (paires d'homologues)."),
    ("Cellule haploïde", "Cellule à n chromosomes, un seul exemplaire de chaque chromosome (gamètes)."),
    ("Choriocentèse", "Prélèvement de villosités choriales (vers la 9ᵉ–12ᵉ semaine) pour analyser l'ADN ou les chromosomes de l'embryon."),
    ("Chromatide", "Chacun des deux filaments identiques d'un chromosome répliqué, reliés par le centromère."),
    ("Codominance", "Les deux allèles s'expriment simultanément chez l'hétérozygote : F1 présente les deux phénotypes parentaux."),
    ("Consanguinité", "Union entre parents proches. Elle augmente le risque de maladies récessives, car les deux conjoints peuvent porter le même allèle rare."),
    ("Cordocentèse", "Prélèvement de sang du cordon ombilical (vers la 17ᵉ–20ᵉ semaine) pour analyser le sang ou les chromosomes du fœtus."),
    ("Cri du chat", "Syndrome dû à une délétion du bras court du chromosome 5 (5p−) : cri aigu, microcéphalie et retard intellectuel."),
    ("Crossing-over", "Échange de segments entre chromatides homologues en prophase I : base du brassage intrachromosomique."),
    ("Délétion", "Anomalie structurale : perte d'un fragment de chromosome, donc de plusieurs gènes."),
    ("Diagnostic prénatal", "Ensemble des examens réalisés pendant la grossesse pour détecter une anomalie chromosomique ou génique chez l'embryon ou le fœtus."),
    ("Drépanocytose", "Maladie autosomique récessive de l'hémoglobine (HbS) : les globules rouges prennent une forme de faucille. Les hétérozygotes A/S sont porteurs sains."),
    ("Électrophorèse", "Technique qui sépare des fragments d'ADN (ou des protéines) dans un gel sous l'effet d'un champ électrique : les plus petits migrent le plus loin."),

    ("F1", "Première génération issue du croisement de deux parents de lignées pures."),
    ("F2", "Deuxième génération, obtenue par autofécondation ou croisement des individus F1 entre eux."),
    ("Fécondation", "Union d'un gamète mâle et d'un gamète femelle : rétablit la diploïdie (2n) chez le zygote."),
    ("Gamète", "Cellule reproductrice haploïde (n), obtenue par méiose : spermatozoïde, ovule, grain de pollen…"),
    ("Gène", "Séquence d'ADN codant un caractère, située à un locus précis d'un chromosome."),
    ("Génotype", "Composition allélique d'un individu pour un ou plusieurs gènes (ex. Aa, AA, aa)."),
    ("Gonosome", "Chromosome sexuel : X ou Y chez l'Homme. La paire XX donne une femme, la paire XY un homme."),
    ("Hémizygote", "Se dit d'un garçon pour un gène porté par l'X : il n'en possède qu'un seul exemplaire, donc l'allèle s'exprime toujours."),
    ("Hémophilie", "Maladie récessive liée à l'X : défaut de coagulation. Les garçons atteints saignent longtemps ; les filles peuvent être porteuses saines."),
    ("Hétérozygote", "Individu possédant deux allèles différents pour un gène (A/a)."),
    ("Homozygote", "Individu possédant deux allèles identiques pour un gène (A/A ou a/a). On dit aussi lignée pure."),
    ("Klinefelter (syndrome de)", "Anomalie numérique des gonosomes : 47,XXY. Homme stérile, souvent grand, avec un développement mammaire et une pilosité réduite."),
    ("Lignée pure", "Individu homozygote qui, autofécondé, donne une descendance identique à lui-même."),
    ("Maladie autosomique", "Maladie dont le gène est porté par un autosome (ni X ni Y). Elle touche les deux sexes avec les mêmes probabilités."),
    ("Maladie gonosomique", "Maladie dont le gène est porté par un chromosome sexuel (le plus souvent l'X). Sa transmission dépend du sexe."),
    ("Méiose", "Suite de deux divisions cellulaires qui, à partir d'une cellule diploïde, produit 4 cellules haploïdes."),
    ("Monohybridisme", "Étude de la transmission d'un seul caractère (un seul couple d'allèles)."),
    ("Monosomie", "Absence d'un chromosome d'une paire (2n−1). Exemple : syndrome de Turner, 45,X."),
    ("Myopathie de Duchenne", "Maladie récessive liée à l'X : le gène de la dystrophine est muté, les muscles se dégradent progressivement chez les garçons."),
    ("Neurofibromatose", "Maladie autosomique dominante (gène NF1) : taches café-au-lait et tumeurs bénignes des nerfs, à expressivité variable."),
    ("Non-disjonction", "Défaut de séparation des chromosomes homologues (méiose I) ou des chromatides (méiose II) : elle produit des gamètes n+1 et n−1."),
    ("Pedigree", "Nom savant de l'arbre généalogique : représentation d'une famille avec les symboles conventionnels (carré, cercle, plein, point central)."),
    ("Phénotype", "Caractère observable d'un individu (couleur, forme, groupe sanguin…), noté entre crochets : [A], [a]."),
    ("Porteur sain", "Hétérozygote A/a qui ne présente pas la maladie récessive mais peut transmettre l'allèle a à sa descendance."),
    ("Prophase I", "Condensation des chromosomes, appariement des homologues en tétrades et crossing-over."),
    ("Rachitisme vitaminorésistant", "Maladie dominante liée à l'X : les os restent mous malgré la vitamine D. Un père atteint transmet l'allèle à toutes ses filles."),
    ("Test-cross", "Croisement d'un individu de génotype inconnu avec un homozygote récessif pour révéler son génotype."),
    ("Tétrade", "Association de deux chromosomes homologues répliqués (4 chromatides) en prophase I."),
    ("Translocation", "Anomalie structurale : échange de fragments entre chromosomes non homologues. Une translocation équilibrée peut être sans conséquence."),
    ("Trisomie", "Présence d'un chromosome surnuméraire (3 exemplaires au lieu de 2), due à une non-disjonction."),
    ("Turner (syndrome de)", "Anomalie numérique des gonosomes : 45,X. Femme de petite taille, stérile, sans caractères sexuels secondaires développés."),
    ("Zygote", "Cellule-œuf diploïde issue de la fécondation."),
]

# ---------------------------------------------------------------------------
# QCM
# ---------------------------------------------------------------------------
QUIZZES = {
    "meiose": [
        {
            "q": "La méiose se caractérise par…",
            "options": [
                "deux divisions précédées d'une seule réplication de l'ADN",
                "une division précédée de deux réplications de l'ADN",
                "deux divisions et deux réplications de l'ADN",
            ],
            "answer": 0,
            "why": "L'ADN est répliqué une seule fois (interphase), puis deux divisions successives : réductionnelle puis équationnelle.",
        },
        {
            "q": "La réduction du nombre de chromosomes a lieu pendant…",
            "options": ["l'anaphase I", "l'anaphase II", "la télophase II"],
            "answer": 0,
            "why": "En anaphase I, les chromosomes homologues se séparent : chaque cellule fille ne reçoit qu'un chromosome de chaque paire.",
        },
        {
            "q": "Le brassage interchromosomique résulte de…",
            "options": [
                "la répartition aléatoire des homologues en anaphase I",
                "un échange de segments entre chromatides homologues",
                "la rencontre aléatoire des gamètes",
            ],
            "answer": 0,
            "why": "Chaque paire se répartit indépendamment des autres : 2^n combinaisons possibles.",
        },
        {
            "q": "Le brassage intrachromosomique est dû…",
            "options": ["au crossing-over en prophase I", "à la fécondation", "à l'anaphase II"],
            "answer": 0,
            "why": "Les crossing-over entre chromatides homologues échangent des segments et créent de nouvelles combinaisons d'allèles.",
        },
        {
            "q": "Chez l'Homme (n = 23), le brassage interchromosomique offre…",
            "options": ["2²³ ≈ 8,4 millions de combinaisons", "23² combinaisons", "2 × 23 combinaisons"],
            "answer": 0,
            "why": "Chaque paire a deux orientations possibles en anaphase I, soit 2^23 combinaisons de gamètes.",
        },
        {
            "q": "À la fin de la méiose, une cellule diploïde donne…",
            "options": ["4 cellules haploïdes", "2 cellules diploïdes", "4 cellules diploïdes"],
            "answer": 0,
            "why": "Deux divisions successives à partir d'une cellule 2n → quatre cellules n, génétiquement différentes.",
        },
        {
            "q": "L'ovogenèse produit…",
            "options": ["1 ovule et 3 globules polaires", "4 ovules", "2 ovules et 2 globules polaires"],
            "answer": 0,
            "why": "Le cytoplasme est concentré dans une seule cellule : l'ovule. Les trois autres deviennent des globules polaires.",
        },
        {
            "q": "La fécondation rétablit…",
            "options": ["la diploïdie (2n)", "l'haploïdie (n)", "la polyploïdie"],
            "answer": 0,
            "why": "La fusion de deux gamètes haploïdes donne un zygote diploïde : 2n.",
        },
    ],
    "monohybridisme": [
        {
            "q": "Le monohybridisme étudie la transmission de…",
            "options": ["un seul caractère", "deux caractères", "tous les caractères d'un individu"],
            "answer": 0,
            "why": "Mono = un. On suit un seul couple d'allèles, donc un seul caractère.",
        },
        {
            "q": "En dominance totale, le croisement de deux lignées pures donne une F1…",
            "options": ["homogène, 100 % de phénotype dominant", "hétérogène 50/50", "100 % récessive"],
            "answer": 0,
            "why": "Tous les individus F1 sont hétérozygotes A/a et expriment l'allèle dominant : F1 est homogène.",
        },
        {
            "q": "En dominance totale, F2 (F1 × F1) donne…",
            "options": ["3/4 [A] et 1/4 [a]", "1/2 [A] et 1/2 [a]", "1/4 [A] et 3/4 [a]"],
            "answer": 0,
            "why": "L'échiquier donne 1/4 AA + 1/2 Aa (soit 3/4 [A]) et 1/4 aa ([a]).",
        },
        {
            "q": "En codominance, F2 donne…",
            "options": ["1/4 [A], 1/2 [A et B], 1/4 [B]", "3/4 [A], 1/4 [B]", "100 % [A et B]"],
            "answer": 0,
            "why": "Les hétérozygotes expriment les deux allèles : la proportion phénotypique devient 1 : 2 : 1.",
        },
        {
            "q": "Un individu de phénotype récessif [a] est obligatoirement…",
            "options": ["homozygote récessif (a/a)", "hétérozygote (A/a)", "homozygote dominant (A/A)"],
            "answer": 0,
            "why": "L'allèle récessif ne s'exprime que s'il est présent en double exemplaire.",
        },
        {
            "q": "Le test-cross croise l'individu à tester avec…",
            "options": ["un homozygote récessif", "un homozygote dominant", "un hétérozygote"],
            "answer": 0,
            "why": "Le parent récessif ne fournit que des allèles a : la descendance révèle directement les gamètes de l'individu testé.",
        },
        {
            "q": "L'échiquier de croisement modélise…",
            "options": [
                "la fécondation aléatoire des gamètes",
                "la méiose",
                "la réplication de l'ADN",
            ],
            "answer": 0,
            "why": "Chaque case est la rencontre d'un gamète mâle et d'un gamète femelle, donc un génotype possible du zygote.",
        },
        {
            "q": "Dans F2 issu de F1 × F1 (dominance totale), la proportion d'hétérozygotes est…",
            "options": ["1/2", "1/4", "3/4"],
            "answer": 0,
            "why": "L'échiquier donne 1/4 AA, 1/2 Aa et 1/4 aa : la moitié des individus sont hétérozygotes.",
        },
        {
            "q": "Chez la souris, l'allèle Aᵧ (jaune) à l'état homozygote Aᵧ/Aᵧ est létal. Le croisement Aᵧ/a × Aᵧ/a donne, parmi les naissants…",
            "options": [
                "2/3 jaunes (Aᵧ/a) et 1/3 agoutis (a/a), soit 2 : 1",
                "3/4 jaunes et 1/4 agoutis, soit 3 : 1",
                "1/2 jaunes et 1/2 agoutis",
            ],
            "answer": 0,
            "why": "Théoriquement : 1/4 Aᵧ/Aᵧ (létal, ne naît pas), 2/4 Aᵧ/a jaunes, 1/4 a/a agoutis. En enlevant les morts, il reste 2/3 jaunes et 1/3 agoutis : ratio 2:1.",
        },
        {
            "q": "Drosophile, gène porté sur un gonosome (yeux rouges/yeux blancs) : ♀ œil rouge (lignée pure) × ♂ œil blanc. La F1 est…",
            "options": [
                "100 % œil rouge chez les filles et chez les garçons",
                "100 % œil rouge chez les filles et 100 % œil blanc chez les garçons",
                "50 % œil rouge et 50 % œil blanc",
            ],
            "answer": 0,
            "why": "Le gène est sur le chromosome X. La mère (XᴿXᴿ) donne Xᴿ à tous ses enfants : les filles sont XᴿXʷ [rouge], les garçons sont XᴿY [rouge]. Tous les F1 ont les yeux rouges.",
        },
        {
            "q": "Daltonisme (X<sup>D</sup> normal, X<sup>d</sup> daltonien, récessif lié à l'X) : un père daltonien X<sup>d</sup>Y et une mère saine X<sup>D</sup>X<sup>D</sup> auront…",
            "options": [
                "toutes les filles porteuses saines, aucun garçon daltonien",
                "tous les garçons daltoniens, toutes les filles saines",
                "la moitié des enfants daltoniens, garçons et filles",
            ],
            "answer": 0,
            "why": "Le père transmet son X<sup>d</sup> à toutes ses filles (elles deviennent X<sup>D</sup>X<sup>d</sup>, porteuses saines) et son Y à ses fils (X<sup>D</sup>Y, sains).",
        },
    ],
    "genetique-humaine": [
        {
            "q": "Deux parents sains ont un enfant atteint d'une maladie héréditaire. L'allèle responsable est…",
            "options": [
                "récessif : les deux parents sont porteurs sains",
                "dominant : au moins un parent devrait être atteint",
                "forcément porté par le chromosome Y",
            ],
            "answer": 0,
            "why": "Les parents sains sont hétérozygotes A/a : ils portent l'allèle sans l'exprimer. L'enfant atteint est a/a, il a reçu un a de chaque parent.",
        },
        {
            "q": "Maladie autosomique dominante : un parent A/a est croisé avec un parent sain a/a. Le risque d'avoir un enfant atteint est…",
            "options": ["1/2", "1/4", "0"],
            "answer": 0,
            "why": "L'échiquier A/a × a/a donne 1/2 A/a [A] et 1/2 a/a [a] : un enfant sur deux est atteint en moyenne.",
        },
        {
            "q": "Hémophilie (récessive liée à l'X) : une mère porteuse X^A X^a et un père sain X^A Y peuvent avoir…",
            "options": [
                "un garçon atteint avec une probabilité de 1/4",
                "une fille atteinte avec une probabilité de 1/4",
                "un garçon atteint dans tous les cas",
            ],
            "answer": 0,
            "why": "Les garçons reçoivent l'X de la mère : 1/2 reçoit X^a et est atteint, soit 1/4 des enfants. Les filles reçoivent X^A du père, donc elles ne sont pas atteintes.",
        },
        {
            "q": "Un homme atteint d'une maladie dominante liée à l'X transmet la maladie…",
            "options": [
                "à toutes ses filles et à aucun de ses fils",
                "à tous ses fils et à aucune de ses filles",
                "à la moitié de ses enfants, garçons et filles",
            ],
            "answer": 0,
            "why": "Le père donne son X malade à toutes ses filles et son Y à ses fils : les filles sont atteintes, les garçons sont indemnes.",
        },
        {
            "q": "Le caryotype d'une personne atteinte de trisomie 21 s'écrit…",
            "options": ["47,XX,+21 ou 47,XY,+21", "45,X", "47,XXY"],
            "answer": 0,
            "why": "Il y a trois chromosomes 21 au lieu de deux : 47 chromosomes au total. 45,X correspond à Turner, 47,XXY à Klinefelter.",
        },
        {
            "q": "Le syndrome de Turner correspond à…",
            "options": [
                "une monosomie du chromosome X (45,X)",
                "une trisomie du chromosome 21",
                "une délétion du chromosome 5",
            ],
            "answer": 0,
            "why": "Turner : une seule X (45,X) chez une femme. La délétion du chromosome 5 correspond au syndrome du cri du chat.",
        },
        {
            "q": "Lors d'une électrophorèse, les fragments d'ADN les plus petits…",
            "options": [
                "migrent plus vite et vont plus loin dans le gel",
                "migrent plus lentement et restent près du dépôt",
                "ne migrent pas du tout",
            ],
            "answer": 0,
            "why": "Le gel freine les grands fragments. Les petits traversent plus facilement les mailles et migrent donc plus loin vers l'anode.",
        },
        {
            "q": "Sur un gel d'électrophorèse, deux bandes pour un même gène indiquent…",
            "options": [
                "un individu hétérozygote",
                "un individu homozygote",
                "une trisomie 21",
            ],
            "answer": 0,
            "why": "Deux bandes de tailles différentes correspondent aux deux allèles : le génotype est hétérozygote (par exemple A/S).",
        },
    ],
}
