import { Component, signal } from '@angular/core';
import { GymCardComponent } from '../gym-card/gym-card.component';

@Component({
  selector: 'app-kanto',
  standalone: true,
  imports: [GymCardComponent],
  templateUrl: './kanto.component.html',
})
export class KantoComponent {

  message = signal('No Kanto leader selected');

  leaders = [
  {
    name: 'Brock',
    age: 15,
    location: 'Pewter City',
    badge: 'Boulder Badge',
    pokemonTeam: ['Geodude', 'Onix'],
    description: 'Brock focuses on strong defense using Rock-type Pokémon.',
    color: 'gray',
  },
  {
    name: 'Misty',
    age: 16,
    location: 'Cerulean City',
    badge: 'Cascade Badge',
    pokemonTeam: ['Staryu', 'Starmie'],
    description: 'Misty is an expert in fast Water-type Pokémon.',
    color: 'blue',
  },
  {
    name: 'Lt. Surge',
    age: 34,
    location: 'Vermilion City',
    badge: 'Thunder Badge',
    pokemonTeam: ['Voltorb', 'Raichu'],
    description: 'Lt. Surge overwhelms opponents with Electric power.',
    color: 'gold',
  },
  {
    name: 'Erika',
    age: 18,
    location: 'Celadon City',
    badge: 'Rainbow Badge',
    pokemonTeam: ['Victreebel', 'Vileplume'],
    description: 'Erika battles gracefully using Grass-type Pokémon.',
    color: 'green',
  },
  {
    name: 'Koga',
    age: 30,
    location: 'Fuchsia City',
    badge: 'Soul Badge',
    pokemonTeam: ['Koffing', 'Weezing'],
    description: 'Koga uses poison tactics and evasion.',
    color: 'purple',
  },
  {
    name: 'Sabrina',
    age: 21,
    location: 'Saffron City',
    badge: 'Marsh Badge',
    pokemonTeam: ['Kadabra', 'Alakazam'],
    description: 'Sabrina relies on Psychic-type power.',
    color: 'pink',
  },
  {
    name: 'Blaine',
    age: 58,
    location: 'Cinnabar Island',
    badge: 'Volcano Badge',
    pokemonTeam: ['Growlithe', 'Arcanine'],
    description: 'Blaine’s Fire-types burn through opponents.',
    color: 'red',
  },
  {
    name: 'Giovanni',
    age: 42,
    location: 'Viridian City',
    badge: 'Earth Badge',
    pokemonTeam: ['Rhyhorn', 'Nidoking'],
    description: 'Giovanni uses Ground-type Pokémon with authority.',
    color: 'brown',
  },
];


  onDescriptionToggled(name: string) {
    this.message.set(`${name} description toggled`);
  }
}
