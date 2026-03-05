import { Component, inject } from '@angular/core';
import { HoennLeadersService } from '../hoenn-leaders.service';

@Component({
  selector: 'app-hoenn',
  imports: [],
  templateUrl: './hoenn.component.html',
  styleUrl: './hoenn.component.css'
})
export class HoennComponent {
  hoennService = inject(HoennLeadersService);

  leaders = this.hoennService.getLeaders();

}
