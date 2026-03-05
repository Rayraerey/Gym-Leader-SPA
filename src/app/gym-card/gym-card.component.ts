import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-gym-leader-card',
  standalone: true,
  templateUrl: './gym-card.component.html',
  styleUrl: './gym-card.component.css',
})
export class GymCardComponent {

  name = input.required<string>();
  age = input.required<number>();
  location = input.required<string>();
  badge = input.required<string>();
  pokemonTeam = input<string[]>([]);
  description = input.required<string>();
  color = input<string>('black');

  descriptionToggled = output<string>();

  showDescription = false;

  toggleDescription() {
    this.showDescription = !this.showDescription;
    this.descriptionToggled.emit(this.name());
  }
}
