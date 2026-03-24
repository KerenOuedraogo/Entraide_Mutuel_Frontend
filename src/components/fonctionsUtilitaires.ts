//fonction pour formater la date en JJ/MM/AAAA
  export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');       // ajoute un 0 si nécessaire
    const month = String(date.getMonth() + 1).padStart(2, '0'); // les mois commencent à 0
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

//fonction pour afficher les N premiers caractères d'un texte
  export function truncate(texte: string, maxlenght: number) {
    if (texte.length <= maxlenght) {
      return texte
    }
    return texte.slice(0, maxlenght) + '...'
  }

  const servicePlaceholderPattern = /\b(lorem|ipsum|dolor|amet|consectetur|adipiscing|lituis|concrepantibus|consideratione|mesopotamia|aegypto|discessit)\b/i;

  function normalizeServiceText(value: unknown): string {
    if (typeof value !== 'string') {
      return '';
    }

    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function buildServiceDescription(libelle: unknown, categories: string[]): string {
    const title = normalizeServiceText(libelle);
    const categoriesText = categories.map(normalizeServiceText).join(' ');
    const searchText = `${title} ${categoriesText}`.trim();

    const rules = [
      {
        match: ['robinet', 'plomberie', 'plombier', 'fuite', 'canalisation'],
        description: "Intervention rapide pour la reparation de robinet, la recherche de fuite et la remise en etat de petites installations de plomberie a domicile.",
      },
      {
        match: ['electricite', 'electricien', 'cablage', 'prise', 'ampoule'],
        description: "Service de depannage electrique pour l'installation, la verification et la remise en service de vos prises, luminaires et petits equipements.",
      },
      {
        match: ['maillot', 'vetement', 'habit', 'mode', 'boutique', 'vente'],
        description: "Vente de maillots et d'articles vestimentaires avec plusieurs modeles disponibles pour particuliers, equipes et revendeurs.",
      },
      {
        match: ['informatique', 'ordinateur', 'pc', 'maintenance', 'logiciel'],
        description: "Assistance informatique pour la maintenance, l'installation de logiciels et la resolution de pannes courantes sur ordinateur.",
      },
      {
        match: ['infographie', 'design', 'graphisme', 'logo', 'affiche'],
        description: "Creation de visuels professionnels, logos, affiches et supports numeriques adaptes a vos besoins de communication.",
      },
      {
        match: ['formation', 'cours', 'coaching', 'accompagnement'],
        description: "Formation pratique et accompagnee pour renforcer vos competences avec un suivi adapte a votre niveau et a vos objectifs.",
      },
      {
        match: ['menage', 'nettoyage', 'entretien', 'proprete'],
        description: "Prestation de nettoyage et d'entretien pour garder vos espaces de vie ou de travail propres, sains et bien organises.",
      },
      {
        match: ['couture', 'retouche', 'tailleur', 'confection'],
        description: "Service de couture et de retouche pour ajuster, reparer ou confectionner vos vetements avec soin.",
      },
      {
        match: ['jardinage', 'jardin', 'elagage', 'pelouse'],
        description: "Entretien de jardin, nettoyage d'espaces verts et petits travaux exterieurs pour garder un cadre agreable.",
      },
      {
        match: ['livraison', 'transport', 'deplacement', 'colis'],
        description: "Service de livraison et de transport de proximite pour vos colis, courses ou petits deplacements en toute simplicite.",
      },
      {
        match: ['beaute', 'coiffure', 'maquillage', 'esthetique'],
        description: "Prestation beaute et bien-etre incluant coiffure, soins esthetiques ou mise en valeur pour vos besoins du quotidien.",
      },
      {
        match: ['cuisine', 'repas', 'traiteur', 'restauration'],
        description: "Preparation de repas et services culinaires pour vos commandes quotidiennes, evenements ou besoins specifiques.",
      },
    ];

    const matchedRule = rules.find((rule) => rule.match.some((keyword) => searchText.includes(keyword)));

    if (matchedRule) {
      return matchedRule.description;
    }

    if (categories.length > 0) {
      const categoriesLabel = categories.join(', ');
      return `Service propose dans le domaine ${categoriesLabel}, avec une prestation adaptee aux besoins du client et un accompagnement serieux.`;
    }

    return "Service pratique propose pour repondre a un besoin du quotidien avec une execution soignee et un accompagnement fiable.";
  }

  export function formatServiceCategories(categories: unknown): string[] {
    if (!Array.isArray(categories)) {
      return [];
    }

    return categories.filter(
      (categorie): categorie is string => typeof categorie === 'string' && categorie.trim() !== ''
    );
  }

  export function formatServiceDescription(description: unknown, libelle?: unknown, categories?: unknown): string {
    const descriptionText = typeof description === 'string' ? description.trim() : '';
    const formattedCategories = formatServiceCategories(categories);

    if (!descriptionText || servicePlaceholderPattern.test(descriptionText)) {
      return buildServiceDescription(libelle, formattedCategories);
    }

    return descriptionText;
  }

  export function elementsDate(dateString: string) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');       // ajoute un 0 si nécessaire
    const month = String(date.getMonth() + 1).padStart(2, '0'); // les mois commencent à 0
    const year = date.getFullYear();
    return {day, month, year};
  }

