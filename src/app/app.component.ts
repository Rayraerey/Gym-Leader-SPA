import { Component, signal } from '@angular/core';
import { KantoComponent } from './kanto/kanto.component';
import { JohtoComponent } from './johto/johto.component';
import { NavbarComponent } from './navbar/navbar.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, KantoComponent, JohtoComponent,NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl:'./app.component.css',
})
export class AppComponent {
  title = signal('Pokémon Gym Leaders App');
}
