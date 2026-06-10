import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-diamond-side-bar',
  imports: [],
  templateUrl: './diamond-side-bar.component.html',
  styleUrl: './diamond-side-bar.component.scss'
})
export class DiamondSideBarComponent {

  categories = signal<string[]>(['all', 'mohs', 'price'])
}
