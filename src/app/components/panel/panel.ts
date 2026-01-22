import { Component } from '@angular/core';

@Component({
  selector: 'app-panel',
  standalone: true,
  imports: [],
  templateUrl: './panel.html',
  styleUrl: './panel.scss'
})
export class PanelComponent {
  title = 'Panel de Estilos SASS';
  description = 'Este componente demuestra el uso de las clases generadas automáticamente con SASS';
}
