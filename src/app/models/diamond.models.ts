// création et exportation de l'interface pour etre utilisé dans le composant principale
export interface Diamond {
    _id: string;
    name : string;
    image : string;
    description: string;
    mohsValue: number;
    priceMin: number;
    priceMax: number;
    color: string;
    symbolism: string;
    occasion: string;
    giftIdeas: string[];
}

// interface représentant les critères de filtrage sélectionnés dans la sidebar
export interface DiamondFilters {
    budget: 'all' | 'affordable' | 'medium' | 'premium';
    occasion: string;
}
