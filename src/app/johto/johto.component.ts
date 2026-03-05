import { Component, signal } from '@angular/core';
import { GymCardComponent } from '../gym-card/gym-card.component';

@Component({
  selector: 'app-johto',
  standalone: true,
  imports: [GymCardComponent],
  templateUrl: './johto.component.html',
})
export class JohtoComponent {

  message = signal('No Johto leader selected');

leaders = [
  {
    name: 'Falkner',
    age: 16,
    location: 'Violet City',
    badge: 'Zephyr Badge',
    pokemonTeam: ['Pidgey', 'Pidgeotto'],
    description: 'Falkner focuses on Flying-type speed.',
    color: 'skyblue',
  },
  {
    name: 'Bugsy',
    age: 17,
    location: 'Azalea Town',
    badge: 'Hive Badge',
    pokemonTeam: ['Metapod', 'Scyther'],
    description: 'Bugsy studies Bug-type evolution.',
    color: 'limegreen',
  },
  {
    name: 'Whitney',
    age: 18,
    location: 'Goldenrod City',
    badge: 'Plain Badge',
    pokemonTeam: ['Clefairy', 'Miltank'],
    description: 'Whitney relies on strong Normal-types.',
    color: 'hotpink',
  },
  {
    name: 'Morty',
    age: 25,
    location: 'Ecruteak City',
    badge: 'Fog Badge',
    pokemonTeam: ['Gastly', 'Gengar'],
    description: 'Morty uses Ghost-type illusions.',
    color: 'purple',
  },
  {
    name: 'Chuck',
    age: 40,
    location: 'Cianwood City',
    badge: 'Storm Badge',
    pokemonTeam: ['Primeape', 'Poliwrath'],
    description: 'Chuck fights with raw strength.',
    color: 'orange',
  },
  {
    name: 'Jasmine',
    age: 19,
    location: 'Olivine City',
    badge: 'Mineral Badge',
    pokemonTeam: ['Magnemite', 'Steelix'],
    description: 'Jasmine specializes in Steel-type defense.',
    color: 'silver',
  },
  {
    name: 'Pryce',
    age: 65,
    location: 'Mahogany Town',
    badge: 'Glacier Badge',
    pokemonTeam: ['Seel', 'Piloswine'],
    description: 'Pryce uses Ice-types with patience.',
    color: 'lightblue',
  },
  {
    name: 'Clair',
    age: 20,
    location: 'Blackthorn City',
    badge: 'Rising Badge',
    pokemonTeam: ['Dragonair', 'Kingdra'],
    description: 'Clair uses Dragon-type Pokémon.',
    color: 'indigo',
  },
];

  onDescriptionToggled(name: string) {
    this.message.set(`${name} description toggled`);
  }
}
