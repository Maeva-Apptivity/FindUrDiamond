import { Component, output } from '@angular/core';
import { DiamondFilters } from '../../../models/diamond.models';

@Component({
  selector: 'app-diamond-side-bar',
  imports: [],
  templateUrl: './diamond-side-bar.component.html',
  styleUrl: './diamond-side-bar.component.scss'
})
export class DiamondSideBarComponent {

  // émetteur qui envoie les filtres sélectionnés vers le composant parent
  filterChange = output<DiamondFilters>();

  // valeurs actives des filtres (budget et occasion)
  selectedBudget: DiamondFilters['budget'] = 'all';
  selectedOccasion: string = 'all';

  // liste des options de budget disponibles
  budgetOptions: { value: DiamondFilters['budget']; label: string }[] = [
    { value: 'all',        label: 'Tous les budgets' },
    { value: 'affordable', label: 'Abordable  (< 2 000 $)' },
    { value: 'medium',     label: 'Moyen  (2 000 – 10 000 $)' },
    { value: 'premium',    label: 'Premium  (> 10 000 $)' },
  ];

  // liste des occasions disponibles
  occasionOptions: { value: string; label: string }[] = [
    { value: 'all',           label: 'Toutes occasions' },
    { value: 'fiancailles',   label: '💍 Fiançailles' },
    { value: 'mariage',       label: '👰 Mariage' },
    { value: 'saint-valentin',label: '❤️ Saint-Valentin' },
    { value: 'anniversaire',  label: '🎂 Anniversaire' },
    { value: 'cadeau',        label: '🎁 Cadeau' },
  ];

  // handler pour le changement de budget : met à jour et émet
  onBudgetChange(value: DiamondFilters['budget']) {
    this.selectedBudget = value;
    this.emitFilters();
  }

  // handler pour le changement d'occasion : met à jour et émet
  onOccasionChange(value: string) {
    this.selectedOccasion = value;
    this.emitFilters();
  }

  // émet l'objet filtre complet vers le composant parent
  private emitFilters() {
    this.filterChange.emit({
      budget: this.selectedBudget,
      occasion: this.selectedOccasion,
    });
  }
}
