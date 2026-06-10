import { Component, output } from '@angular/core';

@Component({
  selector: 'app-diamond-search-bar',
  templateUrl: './diamond-search-bar.component.html',
  styleUrl: './diamond-search-bar.component.scss'
})
export class DiamondSearchBarComponent {

  // émetteur qui envoie le texte saisi vers le composant parent
  searchChange = output<string>();

  // handler qui se déclenche à chaque frappe et émet la valeur saisie
  onSearch(value: string) {
    this.searchChange.emit(value);
  }

}
