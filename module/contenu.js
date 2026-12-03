/* Contenu du module 2 — « Introduction à la Gestion Mentale ».
   Source : PowerPoint « Asynchrone_Module Décembre 2026 Learning IF Paris » (titres, textes des diapositives et notes).
   Une scène = une diapositive avec du contenu. `v` = vidéo (media/v*.mp4), `a` = son seul.
   Synchronisation des concepts avec la vidéo : `at` (secondes) ou `k` (mots à retrouver dans les sous-titres). */
window.MODULE = {
  titre: "Introduction à la Gestion Mentale",
  lieux: [
    { nom: "Le hublot d’accueil", court: "Accueil", titre: "Bienvenue" },
    { nom: "La boîte noire", court: "Séquence 1", titre: "Qu’est-ce que la Gestion Mentale ?" },
    { nom: "L’atelier du dialogue", court: "Séquence 2", titre: "Les outils de la Gestion Mentale" },
    { nom: "Le phare du fondateur", court: "Séquence 3", titre: "Antoine de La Garanderie, fondateur de la Gestion Mentale" },
    { nom: "La bibliothèque", court: "Séquence 4", titre: "Bibliographie" },
    { nom: "La place des quatre concepts", court: "Séquence 5", titre: "Les 4 concepts fondamentaux de la Gestion Mentale" },
    { nom: "L’embarcadère", court: "Séquence 6", titre: "Réactivation et mise en projet" }
  ],

  bienvenue: [
    "Bonjour, bienvenue dans votre premier module en autonomie pour découvrir la Gestion Mentale.",
    "Je suis Isabelle Grouffal, formatrice en Gestion Mentale depuis plus de 20 ans et présidente de l’association de Gestion Mentale de Paris Île-de-France. J’ai découvert la Gestion Mentale en 1995 pour accompagner mon fils dans sa scolarité. Cette expérience m’a fait entrer dans le monde de l’accompagnement cognitif et j’ai accompagné différents publics, en commençant par les jeunes présentant des personnalités cognitives diverses.",
    "La rencontre de la diversité m’a interpellée. J’ai accompagné aussi bien des personnes présentant des troubles Dys que des personnes à haut potentiel ou avec des troubles du spectre autistique, mais aussi tous les jeunes souhaitant comprendre et améliorer leurs stratégies d’apprentissage.",
    "Depuis 2010, j’ai eu l’opportunité de travailler en entreprise et d’accompagner des collaborateurs sur leur poste de travail, des équipes dans leur dynamique, et des personnes en reprise d’études. Je me suis beaucoup investie également dans des ateliers mémoire pour les séniors.",
    "J’ai fondé l’association IFParis en 2006, qui forme aujourd’hui des praticiens en Gestion Mentale qui œuvrent dans le monde de l’enseignement, de l’entreprise, du soin et dans tous les domaines où la pensée est en action !",
    "Vous allez, comme moi, découvrir la Gestion Mentale, démarche créée par le pédagogue et philosophe Antoine de La Garanderie, et en acquérir les fondements lors de ce module !",
    "Avec une alternance de séquences théoriques et de mises en pratique, ainsi que votre travail personnel, vous aurez les bases pour définir et commencer à pratiquer la Gestion Mentale.",
    "Je vous souhaite un très bon parcours. Bien sûr, n’hésitez pas à nous contacter pour toute demande."
  ],

  dialogue: {
    mots: ["Gestion Mentale", "Démarche", "Dialogue pédagogique", "Stratégies mentales", "Réussite", "5 gestes mentaux"],
    tours: [
      ["K", "En fait, la Gestion Mentale, ce serait pour mieux gérer son cerveau ?"],
      ["I", "Oui, en quelque sorte, c’est bien cela. C’est connaître les clés pour optimiser le fonctionnement de son propre cerveau.", 0],
      ["K", "Ah d’accord, donc c’est une méthode pour découvrir notre manière de réfléchir ?"],
      ["I", "C’est plus qu’une méthode : c’est une vraie démarche d’accompagnement personnalisé pour mieux connaître notre manière de penser. C’est différent de la méthode, qui est valable pour tout le monde.", 1],
      ["K", "Je ne saisis pas bien la différence. Que veux-tu dire par démarche ?"],
      ["I", "Chacun est différent dans sa manière de penser. Nous possédons nos propres stratégies mentales lorsque nous apprenons quelque chose. La Gestion Mentale propose un accompagnement qui permet à la personne de découvrir ses habitudes mentales à l’aide d’un dialogue pédagogique.", 2],
      ["K", "Je comprends. Le praticien en Gestion Mentale va me faire découvrir comment je pense. Ce dialogue, en quoi est-il spécifique ?"],
      ["I", "Il nous permet d’accompagner la personne pour qu’elle découvre ses stratégies mentales, en commençant par l’analyse, par elle-même, d’une situation de réussite.", 3],
      ["K", "Ah bon, c’est curieux. Je croyais qu’on apprenait plutôt de ses erreurs…"],
      ["I", "Certes, l’analyse de nos erreurs a son intérêt. Mais c’est l’observation et la connaissance de ce que nous avons mis en place pour réussir, nos stratégies mentales personnelles de réussite, qui sera transférable et permettra de réussir dans d’autres situations. Cette connaissance s’appuie sur l’exploration des structures des gestes mentaux que nous agissons.", 4],
      ["K", "Des gestes mentaux ?"],
      ["I", "Absolument. La dénomination « Gestion Mentale » est issue du concept de geste mental. Tout comme nous réalisons des gestes physiques avec notre corps, nous agissons des gestes mentaux dans notre tête. Antoine de La Garanderie en a identifié cinq : l’attention, la mémorisation, la compréhension, la réflexion et l’imagination créatrice.", 5],
      ["K", "Si je comprends bien, la Gestion Mentale nous permet de connaître nos stratégies d’apprentissage et de les optimiser. Elle nous fait découvrir les gestes que nous réalisons dans notre tête, toujours en s’appuyant sur l’analyse de nos réussites."],
      ["I", "C’est tout à fait ça. C’est même bien plus : c’est aussi un outil de communication, qui nous fait prendre conscience que nous sommes tous différents et nous permet de mieux nous comprendre, de comprendre l’autre et de nous respecter."]
    ]
  },

  scenes: [
    /* ───────────── Accueil ───────────── */
    { id: "bienvenue", lieu: 0, nom: "Bienvenue", sur: "Module 2", titre: "Bienvenue <em>à l’intérieur</em>", v: "v1", art: "bienvenue",
      blocs: [
        { t: "p", x: "Isabelle Grouffal, formatrice en Gestion Mentale depuis plus de 20 ans, vous guide. Ce module a deux objectifs :" },
        { t: "items", big: 1, list: [
          { h: "Définir la Gestion Mentale dans le monde de l’accompagnement", at: 5.5 },
          { h: "Présenter ses fondements", at: 12.2 }] },
        { t: "mot", label: "Lire le mot d’accueil d’Isabelle" }
      ] },
    { id: "carte", lieu: 0, nom: "La carte du voyage", sur: "Le plan du module", titre: "Six lieux <em>à traverser</em>", v: "v2", art: "carte",
      blocs: [{ t: "route", ks: ["Nous aborderons", "les outils", "le fondateur", "bibliographie", "concepts fondamentaux", "réactivation"] }] },

    /* ───────────── 1. La boîte noire ───────────── */
    { id: "s1", lieu: 1, nom: "Ouverture", sur: "Séquence 1", titre: "Qu’est-ce que la <em>Gestion Mentale</em> ?", v: "v3", art: "boite",
      blocs: [
        { t: "lead", x: "On dit du cerveau que c’est une boîte noire. Ouvrons-la." },
        { t: "p", x: "Vous allez découvrir ce qu’est la Gestion Mentale, à qui elle s’adresse, ce qui la distingue d’une méthode et où elle s’applique." }] },
    { id: "pour-qui", lieu: 1, nom: "Pour qui ?", sur: "La Gestion Mentale : pour qui ?", titre: "Nous apprenons <em>toute notre vie</em>", v: "v4", art: "ages",
      blocs: [
        { t: "items", list: [
          { h: "Dès 7 mois", d: "Le bébé a conscience d’une « présence absente » : le jouet qu’on lui retire existe encore dans sa tête.", k: "7 mois" },
          { h: "Toute la vie", d: "Nous fabriquons des connexions neuronales qui nous permettent d’agir dans notre tête. Il n’y a pas d’âge pour cela.", k: "connexions neuronales" },
          { h: "Chez les séniors", d: "L’activité de mémoriser améliore les performances de la mémoire.", k: "séniors" }] }] },
    { id: "se-vit", lieu: 1, nom: "Une démarche qui se vit", sur: "Une démarche qui se vit", titre: "Activons <em>notre pensée</em> !", v: "v5", art: "sevit",
      blocs: [
        { t: "items", list: [
          { h: "Elle se vit en soi", d: "Nous sommes nous-mêmes en activité mentale.", k: "activité mentale" },
          { h: "Elle se vit en observant", d: "Ce qui nous entoure, la personne accompagnée : ses paroles, ses gestes, ses postures.", k: "observation" },
          { h: "C’est une langue vivante", d: "Pour commencer à la pratiquer : un exercice.", k: "langue vivante" }] }] },
    { id: "exercice", lieu: 1, nom: "À vous : 3 minutes", sur: "Exercice", titre: "C’est quoi, pour vous, la <em>Gestion Mentale</em> ?", v: "v6", art: "exercice",
      blocs: [
        { t: "p", x: "Prenez un temps pour le penser, puis notez ce qui surgit : sur une feuille, ou ici." },
        { t: "timer", s: 180 }] },
    { id: "dialogue", lieu: 1, nom: "Le dialogue Karine – Isabelle", sur: "La Gestion Mentale, en dialogue", titre: "« Ce serait pour mieux <em>gérer son cerveau</em> ? »", art: "dialogue",
      blocs: [{ t: "chat" }] },
    { id: "geste", lieu: 1, nom: "Geste physique, geste mental", sur: "Geste physique et geste mental", titre: "Un geste mental a une <em>structure</em>", a: "a7", fin: 219.8, art: "tennis",
      blocs: [
        { t: "p", x: "Comme le coup droit d’un joueur de tennis, un geste mental a une technicité. Il est donc :" },
        { t: "items", cols: 2, big: 1, list: [
          { h: "Descriptible", at: 201 }, { h: "Améliorable", at: 204.9 }, { h: "Enseignable", at: 207 }, { h: "Reproductible", at: 208.8 }] },
        { t: "lien", href: "https://youtu.be/-Ymf3BMDfcY?t=65", label: "Voir le coup droit de Djokovic (YouTube, de 1:05 à 1:55)" }] },
    { id: "cinq-gestes", lieu: 1, nom: "Les 5 gestes et leur projet", sur: "Cinq gestes, cinq projets", titre: "Chaque geste mental a <em>son projet</em>", v: "v8", large: 1,
      blocs: [
        { t: "gestes", list: [
          { who: "att", h: "Attention", d: "Faire exister mentalement l’objet perçu, le plus fidèlement possible.", ex: "attention", at: 25.6 },
          { who: "mem", h: "Mémorisation", d: "Installer dans sa tête, avec le projet de retrouver dans le futur.", ex: "rememoration", at: 129.7 },
          { who: "com", h: "Compréhension", d: "Trouver du sens pour soi, en mettant en lien avec sa bibliothèque mentale.", ex: "declic", at: 221.3 },
          { who: "ref", h: "Réflexion", d: "Prendre une décision dans sa tête pour trouver une solution.", ex: "reflexion", at: 175.5 },
          { who: "ima", h: "Imagination créatrice", d: "Fabriquer du nouveau.", ex: "imagination", at: 256 }] },
        { t: "note", x: "Cinq mots en « -tion » : des actions de la pensée, où la personne est pleinement agissante.", at: 279.5 }] },
    { id: "iceberg", lieu: 1, nom: "La métaphore de l’iceberg", sur: "Métaphore de l’iceberg", titre: "Stratégies de méthode, <em>stratégies de pensée</em>", v: "v9", art: "iceberg",
      blocs: [
        { t: "duo", a: { tag: "Ce qui se voit", h: "Stratégies de méthode", list: ["Des conseils extérieurs", "Les mêmes pour tous", "Bâtir une dissertation, concevoir un PowerPoint"], at: 41.7 },
          b: { tag: "Ce qui ne se voit pas", h: "Stratégies de pensée", list: ["Propres à la personne", "Appuyées sur ses habitudes cognitives", "Découvertes en analysant une tâche réussie"], at: 72.6 } }] },
    { id: "cheminement", lieu: 1, nom: "Un cheminement", sur: "Un cheminement", titre: "Pas une méthode : <em>une démarche</em>", v: "v10", art: "chemin",
      blocs: [
        { t: "items", list: [
          { h: "Démarche", d: "Une manière de conduire un raisonnement, de progresser vers un but par le cheminement de la pensée.", at: 29.9 },
          { h: "Processus mental", d: "La Gestion Mentale l’accompagne et permet de conscientiser notre propre cheminement de pensée.", at: 10.9 }] }] },
    { id: "je-pense", lieu: 1, nom: "« Je pense : oui, mais comment ? »", sur: "En quelques mots", titre: "« Je pense : oui, mais <em>comment</em> ? »", v: "v11", art: "jepense",
      blocs: [
        { t: "p", x: "La Gestion Mentale permet l’observation et la conscientisation de nos stratégies de pensée. Pour quoi faire ?" },
        { t: "items", num: 1, list: [
          { h: "Mobiliser nos ressources de réussite", k: "premièrement" },
          { h: "Préserver notre liberté de penser", k: "deuxièmement" },
          { h: "Accueillir les différentes manières de penser", k: "troisièmement" }] }] },
    { id: "trois-p", lieu: 1, nom: "Les 3 P", sur: "Dans le monde de l’accompagnement", titre: "« Les <em>3 P</em> » de la Gestion Mentale", v: "v12", art: "troisp",
      blocs: [
        { t: "items", big: 1, list: [
          { h: "<i>P</i>édagogie", d: "Accompagner : renseigner l’autre sur ses ressources mentales, d’égal à égal.", at: 39.9 },
          { h: "<i>P</i>ositive", d: "Partir des réussites de l’accompagné.", at: 126.2 },
          { h: "<i>P</i>ropositionnelle", d: "Proposer, et non conseiller.", at: 166 }] }] },
    { id: "reussite", lieu: 1, nom: "La réussite", sur: "Une notion fondamentale", titre: "La <em>réussite</em>", v: "v13", art: "reussite",
      blocs: [
        { t: "items", list: [
          { h: "Partir d’une réussite récente", d: "« Y a-t-il un livre que vous avez lu récemment et dont vous pouvez citer l’auteur ? »", at: 51.5 },
          { h: "Prendre conscience du processus mental de réussite", d: "Pour le réutiliser dans d’autres situations.", at: 80 },
          { h: "Renforcer l’estime de soi", d: "Les neurosciences le confirment : confiance, dopamine, motivation.", at: 95.8 }] }] },
    { id: "masson", lieu: 1, nom: "L’éclairage des neurosciences", sur: "Lecture · Steve Masson", titre: "L’état d’esprit <em>dynamique</em> selon les neurosciences", v: "v14", art: "masson",
      blocs: [
        { t: "p", x: "Steve Masson, professeur à l’UQAM, codirige le laboratoire de recherche en neuroéducation. Il intervient à IFParis depuis 2016." },
        { t: "projet", x: "Lisez « Pourquoi cultiver un état d’esprit dynamique ? » avec le projet de comprendre comment les neurosciences confirment l’importance de la pensée positive. Notez ce qui fait sens pour vous." },
        { t: "doc", label: "Le texte de Steve Masson" }] },
    { id: "lecture", lieu: 1, nom: "Lecture : Réussir, ça s’apprend", sur: "Lecture · Antoine de La Garanderie", titre: "« <em>Réussir</em>, ça s’apprend »", v: "v15", art: "livre",
      blocs: [
        { t: "projet", x: "Lisez l’avant-propos avec le projet de retrouver les concepts essentiels que vous venez de découvrir. Un quiz suivra." },
        { t: "doc", label: "L’extrait de « Réussir, ça s’apprend »", suite: "Le quiz sur l’avant-propos sera ajouté avec le texte." }] },
    { id: "domaines", lieu: 1, nom: "Les domaines d’application", sur: "Quel public accompagnons-nous ?", titre: "Les <em>domaines d’application</em>", v: "v16", art: "panneaux",
      blocs: [
        { t: "p", x: "Le plaisir d’apprendre, la motivation, la réussite, le sens : ces fondements valent partout où la pensée est en action." },
        { t: "items", cols: 3, big: 1, list: [{ h: "L’enseignement" }, { h: "Le monde du travail" }, { h: "Le domaine personnel" }] }] },
    { id: "enseignement", lieu: 1, nom: "Dans l’enseignement", sur: "Domaine d’application", titre: "Dans le domaine de <em>l’enseignement</em>", v: "v17", art: "classe",
      blocs: [
        { t: "duo", a: { tag: "Élèves", list: ["Connaître sa manière de penser et d’apprendre", "Être efficace dans son travail", "Renforcer sa motivation"], k: "aux élèves" },
          b: { tag: "Enseignants", list: ["Comprendre et accompagner la diversité des pensées", "Dynamiser la pédagogie en groupe classe", "Comprendre la neuroatypie (Dys, TDAH, HPI…)"], k: "les enseignants" } }] },
    { id: "travail", lieu: 1, nom: "Dans le monde du travail", sur: "Domaine d’application", titre: "Dans le <em>monde du travail</em>", v: "v18", art: "puzzle",
      blocs: [
        { t: "duo", a: { tag: "Retrouver du sens au travail", list: ["Retrouver le sens et la motivation", "Apprendre et développer des compétences", "Transmettre des savoirs"], k: "retrouver le sens" },
          b: { tag: "Acquérir des compétences transverses", list: ["Métiers du soin : orthophonistes, ergothérapeutes, psychomotriciens…", "Handicap et spécificités cognitives", "Entreprise : RH, formateurs, accompagnants"], k: "métiers du soin" } }] },
    { id: "personnel", lieu: 1, nom: "Dans le domaine personnel", sur: "Domaine d’application", titre: "Dans le <em>domaine personnel</em>", v: "v19", art: "maisonnee",
      blocs: [
        { t: "duo", a: { tag: "Pour soi", list: ["Connaître sa manière de penser", "Être efficace au quotidien", "Réfléchir ses choix de vie"], k: "chacun de nous" },
          b: { tag: "Avec les autres", list: ["Accompagner ses enfants dans leur développement", "Comprendre les diversités de pensée", "Mieux communiquer et interagir"], k: "avec les autres" } }] },

    /* ───────────── 2. L'atelier du dialogue ───────────── */
    { id: "s2", lieu: 2, nom: "Ouverture", sur: "Séquence 2", titre: "Les <em>outils</em> de la Gestion Mentale", v: "v20", art: "atelier",
      blocs: [
        { t: "p", x: "Quels sont les outils du praticien en Gestion Mentale ? Il y en a deux principaux." },
        { t: "items", cols: 2, big: 1, list: [{ h: "Le dialogue pédagogique", k: "dialogue pédagogique" }, { h: "L’introspection", k: "introspection" }] }] },
    { id: "dp-intro", lieu: 2, nom: "Dialogue et introspection", sur: "Le dialogue pédagogique et l’introspection", titre: "Une parole <em>raisonnée et agissante</em>", v: "v21", art: "chaises",
      blocs: [
        { t: "items", list: [
          { h: "Dia · logos", d: "« À travers » la « parole, la raison » : ni discussion ni débat, une conversation de discernement.", k: "dialogos" },
          { h: "Pédagogique", d: "Du grec paidagogía : accompagner, guider, bien au-delà du simple enseignement.", k: "est dit" }] },
        { t: "lead", x: "Un dialogueur permet à un dialogué d’entrer en introspection.", k: "entrer en introspection" }] },
    { id: "dp", lieu: 2, nom: "Le dialogue pédagogique", sur: "Premier outil", titre: "Le <em>dialogue pédagogique</em>", v: "v22", art: "troispas",
      blocs: [
        { t: "p", x: "Un entretien propre à la Gestion Mentale, qui suit la réalisation d’une tâche : un exercice, une leçon, une recette, un geste sportif…" },
        { t: "items", num: 1, list: [
          { h: "Conscientiser ses processus mentaux", d: "À partir d’une réussite ou d’une nouvelle tâche.", k: "prendre conscience" },
          { h: "Les identifier et les nommer", d: "Pour les conceptualiser.", k: "identifier" },
          { h: "Les réutiliser", d: "Dans d’autres situations.", k: "dans d’autres situations" }] }] },
    { id: "fondements", lieu: 2, nom: "Les fondements du dialogue", sur: "L’écoute active de Carl Rogers", titre: "Les <em>fondements</em> du dialogue pédagogique", v: "v23", art: "rogers",
      blocs: [
        { t: "p", x: "L’Approche Centrée sur la Personne : chacun possède en lui les ressources pour se comprendre, évoluer et se réaliser." },
        { t: "items", list: [
          { h: "Empathie", d: "Comprendre le vécu de l’autre, sans juger.", k: "l’empathie" },
          { h: "Congruence", d: "Être vrai : cohérent entre ce que l’on ressent, pense et exprime.", k: "la congruence" },
          { h: "Considération positive inconditionnelle", d: "Accepter l’autre tel qu’il est.", k: "considération positive" }] }] },
    { id: "posture", lieu: 2, nom: "La posture", sur: "Approche Centrée sur la Personne", titre: "La <em>posture</em> du dialogue pédagogique", v: "v24", art: "posture",
      blocs: [
        { t: "lead", x: "L’écoute est active en ce qu’elle fait naître la parole de l’autre.", k: "fait naître" },
        { t: "items", cols: 3, big: 1, list: [
          { h: "Bienveillance", k: "bienveillance" }, { h: "Confiance dans les capacités de l’accompagné", k: "confiance" }, { h: "Respect de sa pensée", k: "respect" }] }] },
    { id: "introspection", lieu: 2, nom: "L’introspection", sur: "Second outil", titre: "L’<em>introspection</em>", v: "v25", art: "introspection",
      blocs: [
        { t: "items", list: [
          { h: "Intro · spectare", d: "« À l’intérieur » · « regarder, observer » : le regard attentif sur soi-même.", k: "à l’intérieur" },
          { h: "Rencontre et observation de sa pensée", d: "Une « enquête introspective », méthodique et rigoureuse.", k: "enquête" },
          { h: "Elle a besoin d’un dialogue", d: "Avec un accompagnant qui pratique l’écoute active.", k: "nécessite" }] }] },
    { id: "metacognition", lieu: 2, nom: "Introspection ou métacognition ?", sur: "Une différence essentielle", titre: "<em>Introspection</em> ou métacognition ?", v: "v26", art: "nathaliepaul",
      blocs: [
        { t: "duo", a: { tag: "Nathalie décrit sa méthode", h: "Métacognition", list: ["« Je l’ai relue, découpée en trois parties, récitée le soir. »", "Ce que la personne pense savoir d’elle-même"], at: 33 },
          b: { tag: "Paul décrit ce qu’il a vécu", h: "Introspection", list: ["« J’ai vu le film se dérouler dans ma tête. »", "Accéder consciemment à ses opérations mentales"], at: 93.9 } }] },
    { id: "abeilles", lieu: 2, nom: "Un exemple de dialogue", sur: "Lecture", titre: "Un exemple de <em>dialogue pédagogique</em>", v: "v27", art: "abeilles",
      blocs: [
        { t: "projet", x: "Lisez ce dialogue retranscrit avec le projet de repérer de quelle manière le dialogué se connecte à lui-même." },
        { t: "doc", label: "Lire le dialogue" }] },
    { id: "dp-eleve", lieu: 2, nom: "Le dialogue pédagogique avec l’élève", sur: "Lecture · Antoine de La Garanderie", titre: "« Le dialogue pédagogique <em>avec l’élève</em> »", v: "v28", art: "livredp",
      blocs: [
        { t: "projet", x: "Découvrez comment Antoine de La Garanderie définit la spécificité du dialogue pédagogique. Prenez un temps de lecture, puis répondez au quiz." },
        { t: "doc", label: "Le texte cité" }] },
    { id: "quiz-dp", lieu: 2, nom: "Quiz : vrai ou faux ?", sur: "Quiz · Le dialogue pédagogique avec l’élève", titre: "Vrai ou <em>faux</em> ?", art: "quiz",
      blocs: [{ t: "quiz", mode: "vf", list: [
        ["Le dialogue pédagogique s’intéresse aux moyens à mettre en œuvre pour réaliser différentes tâches scolaires.", 1],
        ["Le dialogue pédagogique ne doit porter que sur des activités scolaires.", 0],
        ["Le dialogue pédagogique recherche les causes psychiques des difficultés de l’accompagné.", 0],
        ["Le dialogueur se renseigne d’abord sur les procédures utilisées par l’élève pour s’approprier le savoir.", 1],
        ["Le dialogue pédagogique nécessite de faire preuve de rigueur.", 1]] }] },

    /* ───────────── 3. Le phare du fondateur ───────────── */
    { id: "s3", lieu: 3, nom: "Ouverture", sur: "Séquence 3", titre: "Antoine de <em>La Garanderie</em>, fondateur de la Gestion Mentale", v: "v29", art: "phare",
      blocs: [{ t: "lead", x: "1920 – 2010. Un pédagogue et philosophe dont l’histoire éclaire toute la démarche." }] },
    { id: "periodes", lieu: 3, nom: "Trois périodes d’une vie", sur: "Fondateur de la Gestion Mentale", titre: "Trois périodes <em>d’une vie</em>", v: "v30", art: "portrait",
      blocs: [{ t: "items", num: 1, big: 1, list: [
        { h: "L’enfant", d: "Une enfance qui jouera un rôle dans sa pensée future.", k: "enfance" },
        { h: "L’enseignant", d: "Le début des recherches.", k: "enseignant" },
        { h: "Le pédagogue", d: "Les écrits, pour une nouvelle pédagogie.", k: "écrits" }] }] },
    { id: "enfant", lieu: 3, nom: "L’enfant Antoine", sur: "Antoine de La Garanderie · 1920 – 2010", titre: "L’<em>enfant</em> Antoine", v: "v31", art: "enfant",
      blocs: [{ t: "items", fil: 1, list: [
        { h: "Un bon élève, en Mayenne", d: "Violon, football et tennis à haut niveau.", k: "violon" },
        { h: "En 4e, les difficultés", d: "Il redouble sa 3e.", k: "difficultés" },
        { h: "En 1re, on comprend", d: "Une otospongiose lui a fait perdre une grande partie de son audition.", k: "audition" },
        { h: "Des cours par écrit", d: "Son professeur de français lui donne ses supports : les notes remontent. Bac en 1939, puis la philosophie.", k: "supports" }] },
        { t: "lead", x: "Comment fait-on, dans sa tête, pour apprendre ?", k: "dans sa tête pour apprendre" }] },
    { id: "pedagogue", lieu: 3, nom: "L’enseignant, le pédagogue", sur: "Antoine de La Garanderie · 1920 – 2010", titre: "L’<em>enseignant</em>, le pédagogue", v: "v32", art: "copies",
      blocs: [{ t: "items", fil: 1, list: [
        { h: "Professeur de philosophie", d: "La diversité des écrits de ses élèves l’interpelle.", k: "diversité" },
        { h: "20 ans de terrain", d: "Il observe les stratégies de pensée par le dialogue pédagogique. 1974 : « Une pédagogie de l’entraide ».", k: "20 ans" },
        { h: "1980 : « Les profils pédagogiques »", d: "Les concepts d’évocation et de projet, puis les cinq gestes mentaux.", k: "profils pédagogiques" },
        { h: "La phénoménologie", d: "Husserl, Heidegger, Merleau-Ponty, Levinas : repenser le sens dans les apprentissages, et l’introspection.", k: "Husserl" }] }] },
    { id: "evolution", lieu: 3, nom: "L’évolution de sa pensée", sur: "Quatre périodes de travaux", titre: "L’évolution de <em>sa pensée</em>", v: "v33", art: "bornes",
      blocs: [{ t: "items", cols: 2, list: [
        { h: "1947 – 1980", d: "Expérimentation auprès des élèves, des enseignants, de son entourage.", k: "1947" },
        { h: "1980 – 1990", d: "Évocation, projet mental, gestes mentaux.", k: "1990" },
        { h: "1990 – 2002", d: "Le sens dans les apprentissages et dans la motivation.", k: "2002" },
        { h: "2002 – 2010", d: "Retour à la philosophie.", k: "revient" }] }] },
    { id: "approche", lieu: 3, nom: "Une approche humaniste", sur: "Une approche…", titre: "<em>Humaniste</em> et phénoménologique", v: "v34", art: "humaniste",
      blocs: [
        { t: "items", cols: 2, list: [
          { h: "Humaniste", d: "Partir de la personne, convaincu de ses talents, pour qu’elle prenne conscience de ses ressources.", k: "humaniste" },
          { h: "Phénoménologique", d: "S’appuyer sur l’analyse de l’expérience vécue : c’est la personne qui témoigne.", k: "phénoménologique" }] },
        { t: "cite", x: "Tu n’as pas le droit de t’ignorer toi-même, de mettre en friche tes potentialités.", de: "Antoine de La Garanderie, « Comprendre et imaginer »" },
        { t: "doc", label: "Texte : les chemins de pensée d’Antoine de La Garanderie" }] },

    /* ───────────── 4. La bibliothèque ───────────── */
    { id: "s4", lieu: 4, nom: "Deux recueils", sur: "Séquence 4 · Bibliographie", titre: "La <em>bibliographie</em> d’Antoine de La Garanderie", v: "v35", art: "biblio",
      blocs: [
        { t: "livres", list: [
          { img: "reussir.jpg", h: "Réussir, ça s’apprend", e: "Bayard, 2013", d: "6 livres fondamentaux : Les profils pédagogiques, Pédagogie des moyens d’apprendre, Le dialogue pédagogique avec l’élève, Comprendre et imaginer, Tous les enfants peuvent réussir, Réussir ça s’apprend." },
          { img: "intelligence.jpg", h: "Pour une pédagogie de l’intelligence", e: "Bayard, 2019", d: "7 ouvrages complémentaires, dont Défense et illustration de l’introspection, La motivation, L’intuition, Critique de la raison pédagogique." }] },
        { t: "note", x: "Ces deux recueils ne sont pas réédités : on les trouve d’occasion, comme chaque titre dans l’ancienne collection bleue de Bayard." }] },
    { id: "ouvrages", lieu: 4, nom: "Trois décennies d’ouvrages", sur: "Évolution de la pensée, livre après livre", titre: "Trois décennies <em>d’ouvrages</em>", large: 1,
      blocs: [{ t: "rayons", list: [
        { p: "1980 – 1990", h: "Description des gestes mentaux", mots: ["Évocation", "Gestes mentaux"], livres: [["1980", "Les profils pédagogiques"], ["1982", "Pédagogie des moyens d’apprendre"], ["1983", "Le dialogue pédagogique avec l’élève"], ["1987", "Comprendre et imaginer"]] },
        { p: "1990 – 2002", h: "Le sens dans les apprentissages", mots: ["Structures de sens"], livres: [["1992", "La motivation"], ["1995", "L’intuition"], ["2001", "Les grands projets de nos petits"], ["2002", "Comprendre les chemins de la connaissance"]] },
        { p: "2002 – 2010", h: "Retour à la philosophie", mots: ["Structures de sens"], livres: [["2004", "Plaisir de connaître, bonheur d’être"], ["2005", "Le sens de Dieu chez Spinoza et Teilhard de Chardin"], ["2006", "Renforcer l’éveil au sens"], ["2007", "Le sens de l’évolution chez Jaurès et Teilhard de Chardin"]] }] }] },

    /* ───────────── 5. La place des quatre concepts ───────────── */
    { id: "s5", lieu: 5, nom: "Ouverture", sur: "Séquence 5", titre: "Les <em>4 concepts</em> fondamentaux", v: "v36", art: "place",
      blocs: [{ t: "lead", x: "Quatre concepts décrivent la pensée en action. Ils sont à l’œuvre dans toute la pratique de la Gestion Mentale." }] },
    { id: "piliers", lieu: 5, nom: "Les piliers de la pensée", sur: "La maison de la pensée", titre: "Les <em>piliers</em> de la pensée", v: "v37", art: "maison",
      blocs: [
        { t: "items", list: [
          { h: "L’évocation", d: "L’activité mentale par laquelle nous rendons présent le monde en nous : un objet mental, bien à nous.", at: 13.5 },
          { h: "Le projet", d: "Une intention, du latin « jeter devant » : il donne un avenir et une direction à cette présence mentale.", at: 39.6 }] },
        { t: "lead", x: "Deux concepts qui fonctionnent en binôme, indispensables pour être en activité mentale.", at: 109.2 }] },
    { id: "articulation", lieu: 5, nom: "Comment s’articule la Gestion Mentale", sur: "Quatre concepts à l’œuvre", titre: "Comment <em>s’articule</em> la Gestion Mentale", v: "v38", art: "articulation",
      blocs: [{ t: "items", cols: 2, list: [
        { h: "Le projet", d: "Ce que je vise.", at: 22.5 },
        { h: "L’évocation", d: "Mon matériau mental.", at: 26.5 },
        { h: "Les gestes mentaux", d: "Des actions de la pensée : leur projet dirige la constitution de l’évocation.", at: 31.9 },
        { h: "Les structures de sens", d: "Nos inclinations, nos « colorations » de sens, présentes depuis notre plus jeune âge.", at: 74.5 }] }] },
    { id: "gestes-projets", lieu: 5, nom: "Les 5 gestes mentaux", sur: "Agir un geste, c’est savoir ce que l’on vise", titre: "Les <em>5 gestes</em> mentaux", v: "v39", large: 1,
      blocs: [
        { t: "gestes", list: [
          { who: "att", h: "Attention", d: "Faire exister mentalement, le plus fidèlement possible.", e: "Une consigne lue ou entendue", ex: "concentration", at: 28.2 },
          { who: "mem", h: "Mémorisation", d: "Retrouver plus tard.", e: "Un numéro de téléphone", ex: "evocation", at: 58 },
          { who: "com", h: "Compréhension", d: "Trouver du sens pour soi, en réalisant des liens.", e: "Un texte", ex: "curiosite", at: 86.5 },
          { who: "ref", h: "Réflexion", d: "Prendre une décision pour trouver une solution.", e: "Un problème de mathématiques", ex: "doute", at: 120.2 },
          { who: "ima", h: "Imagination créatrice", d: "Fabriquer du nouveau.", e: "Une nouvelle recette de cuisine", ex: "emerveillement", at: 152 }] },
        { t: "note", x: "Il n’y a pas d’ordre entre ces gestes : le choix dépend de la tâche à réaliser.", at: 172.3 }] },
    { id: "sens", lieu: 5, nom: "Les structures de sens", sur: "Le sens dirige notre pensée", titre: "Les <em>structures de sens</em>", v: "v40", art: "funambule",
      blocs: [
        { t: "p", x: "Ce funambule : quel sens cela peut-il avoir pour lui ?" },
        { t: "items", cols: 2, list: [
          { h: "Battre son propre record ?", k: "record" }, { h: "Réaliser un exploit inédit ?", k: "exploit" },
          { h: "Créer une œuvre esthétique ?", k: "esthétique" }, { h: "Tester du matériel ?", k: "matériel" }] },
        { t: "lead", x: "Toute activité mentale est porteuse de sens : le révéler, c’est découvrir les moteurs de sa motivation.", k: "porteuse de sens" }] },

    /* ───────────── 6. L'embarcadère ───────────── */
    { id: "s6", lieu: 6, nom: "La réactivation", sur: "Séquence 6", titre: "Un temps de <em>réactivation</em>", v: "v41", art: "carnet",
      blocs: [
        { t: "items", num: 1, list: [
          { h: "Fermez votre cours", d: "Allez chercher dans votre tête les connaissances apprises.", k: "aller chercher" },
          { h: "Notez-les dans un carnet", d: "En mots, en dessins, en schémas, en cartes mentales.", k: "carnet" },
          { h: "Rouvrez le cours", d: "Vérifiez, complétez ou modifiez vos évoqués.", k: "vérifier" }] },
        { t: "lead", x: "Constater ce qui a été gardé, sans juger : ce n’est pas une évaluation.", k: "sans juger" }] },
    { id: "quiz-1", lieu: 6, nom: "Quiz 1/3", sur: "Quiz · 1 sur 3", titre: "La Gestion Mentale est une approche…", art: "quiz",
      blocs: [{ t: "quiz", mode: "multi", list: [["Pédagogique", 1], ["Psychologique", 0], ["Humaniste", 1], ["Phénoménologique", 1], ["Positive", 1], ["Diagnostique", 0], ["Propositionnelle", 1]] }] },
    { id: "quiz-2", lieu: 6, nom: "Quiz 2/3", sur: "Quiz · 2 sur 3", titre: "Quels sont les <em>gestes mentaux</em> décrits par Antoine de La Garanderie ?", art: "quiz",
      blocs: [{ t: "quiz", mode: "multi", list: [["La mémorisation", 1], ["La compréhension", 1], ["La représentation", 0], ["L’attention", 1], ["La réflexion", 1], ["La concentration", 0], ["L’imagination créatrice", 1]] }] },
    { id: "quiz-3", lieu: 6, nom: "Quiz 3/3", sur: "Quiz · 3 sur 3", titre: "Quels sont les <em>4 concepts</em> fondamentaux de la Gestion Mentale ?", art: "quiz",
      blocs: [{ t: "quiz", mode: "multi", list: [["L’émotion", 0], ["L’évocation", 1], ["Les gestes mentaux", 1], ["L’évaluation", 0], ["Le projet mental", 1], ["L’objectif", 0], ["Les structures de sens", 1]] }] },
    { id: "suite", lieu: 6, nom: "Votre prochain module", sur: "Module 3 · en visioconférence", titre: "Prochain module : <em>l’évocation</em>, 1re partie", art: "ballon",
      blocs: [
        { t: "items", num: 1, list: [
          { h: "Temps d’échange et réactivation" },
          { h: "Processus évocatif, activités perceptives, images mentales" },
          { h: "Réactivation et mise en projet d’expérimentation" }] },
        { t: "p", x: "Notez bien ce rendez-vous dans votre agenda : il est essentiel pour vivre la Gestion Mentale par vous-même." },
        { t: "bilan" }] }
  ]
};
