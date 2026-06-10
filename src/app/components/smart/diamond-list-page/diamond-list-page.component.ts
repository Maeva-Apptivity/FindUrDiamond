import { Component, inject } from '@angular/core';
import { DiamondService } from '../../../services/diamond.service';
import { Diamond, DiamondFilters } from '../../../models/diamond.models';
import { DiamondListComponent } from '../../ui/diamond-list/diamond-list.component';
import { DiamondSearchBarComponent } from '../../ui/diamond-search-bar/diamond-search-bar.component';
import { DiamondSideBarComponent } from '../diamond-side-bar/diamond-side-bar.component';

@Component({
  selector: 'app-diamond-list-page',
  imports: [DiamondListComponent, DiamondSearchBarComponent, DiamondSideBarComponent],
  templateUrl: './diamond-list-page.component.html',
  styleUrl: './diamond-list-page.component.scss'
})
export class DiamondListPageComponent {

  // injection des données du service en privé
  private diamondService = inject(DiamondService);

  // récupération de la liste complète des diamants fournie par le service
  allDiamonds: Diamond[] = this.diamondService.getAllDiamonds();

  // terme de recherche saisi par l'utilisateur (vide par défaut)
  searchTerm: string = '';

  // filtres reçus depuis la sidebar (budget et occasion)
  activeFilters: DiamondFilters = { budget: 'all', occasion: 'all' };

  // liste filtrée selon la recherche ET les filtres de la sidebar
  get filteredDiamonds(): Diamond[] {
    return this.allDiamonds.filter(diamond => {

      // filtre par terme de recherche
      if (this.searchTerm !== '') {
        if (!diamond.name.toLowerCase().includes(this.searchTerm.toLowerCase())) {
          return false;
        }
      }

      // filtre par budget
      if (this.activeFilters.budget === 'affordable' && diamond.priceMin >= 2000)  return false;
      if (this.activeFilters.budget === 'medium'     && (diamond.priceMin < 2000 || diamond.priceMin > 10000)) return false;
      if (this.activeFilters.budget === 'premium'    && diamond.priceMin <= 10000) return false;

      // filtre par occasion
      if (this.activeFilters.occasion !== 'all' && diamond.occasion !== this.activeFilters.occasion) {
        return false;
      }

      return true;
    });
  }

  // handler qui reçoit le terme de recherche depuis le composant barre de recherche
  receiptSearchTerm(term: string) {
    this.searchTerm = term;
  }

  // handler qui reçoit les filtres depuis la sidebar
  receiptFilters(filters: DiamondFilters) {
    this.activeFilters = filters;
  }

}
