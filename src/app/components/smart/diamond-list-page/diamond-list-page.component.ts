import { Component, inject } from '@angular/core';
import { DiamondService } from '../../../services/diamond.service';
import { Diamond } from '../../../models/diamond.models';
import { DiamondListComponent } from '../../ui/diamond-list/diamond-list.component';
import { DiamondSearchBarComponent } from '../../ui/diamond-search-bar/diamond-search-bar.component';

@Component({
  selector: 'app-diamond-list-page',
  imports: [DiamondListComponent, DiamondSearchBarComponent],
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

  // liste filtrée selon le terme de recherche (getter recalculé à chaque changement)
  get filteredDiamonds(): Diamond[] {
    if (this.searchTerm === '') {
      return this.allDiamonds;
    }
    return this.allDiamonds.filter(diamond =>
      diamond.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  // handler qui reçoit le terme de recherche depuis le composant barre de recherche
  receiptSearchTerm(term: string) {
    this.searchTerm = term;
  }

}
