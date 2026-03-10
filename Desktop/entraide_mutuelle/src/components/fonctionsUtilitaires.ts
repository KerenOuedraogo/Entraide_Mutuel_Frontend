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

  export function elementsDate(dateString: string) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');       // ajoute un 0 si nécessaire
    const month = String(date.getMonth() + 1).padStart(2, '0'); // les mois commencent à 0
    const year = date.getFullYear();
    return {day, month, year};
  }

