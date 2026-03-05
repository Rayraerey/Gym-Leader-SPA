import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HoennLeadersService {
  private _leaders = signal([
    {
      name: 'Roxanne',
      town: 'Rustboro City',
      badge: 'Stone Badge',
      specialty: 'Rock',
      pokemonTeam: ['Geodude', 'Nosepass']
    },
    {
      name: 'Brawly',
      town: 'Dewford Town',
      badge: 'Knuckle Badge',
      specialty: 'Fighting',
      pokemonTeam: ['Machop', 'Makuhita']
    },
    {
      name: 'Wattson',
      town: 'Mauville City',
      badge: 'Dynamo Badge',
      speicalty: 'Electric',
      pokemonTeam: ['Magnemite', 'Voltorb', 'Magneton']
    },
    {
      name: 'Flannery',
      town: 'Lavaridge Town',
      badge: 'Heat Badge',
      specialty: 'Fire',
      pokemonTeam: ['Slugma', 'Slugma', 'Torkoal']
    },
    {
     name: 'Norman',
     town: 'Petalburg City',
     badge: 'Balance Badge',
     specialty: 'Normal',
     pokemonTeam: ['Slaking','Vigorath', 'Slaking']
    },
    {
     name: 'Winona',
     town: 'Fortree City',
     badge: 'Feather Badge',
     specialty: 'Flying',
     pokemonTeam: ['Swellow', 'Peliper', 'Skarmory', 'Altaria']
    },
    {
      name: 'Tate and Liza',
      town: 'Mossdeep City',
      badge: 'Mind Badge',
      specialty: 'Psychic',
      pokemonTeam: ['Lunatone', 'Solrock']
    },
    {
      name: 'Wallace',
      town: 'Sootopolis City',
      badge: 'Rain Badge',
      specialty: 'Water',
      pokemonTeam: ['Luvdisc', 'Whiscash', 'Sealeo', 'Seaking', 'Milotic']
    }

  ]);

  getLeaders() {
    return this._leaders;
  }

}
