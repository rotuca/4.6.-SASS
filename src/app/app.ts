import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PanelComponent } from './components/panel/panel';
import { MyPanelComponent, MyPanelConfig } from './components/myPanel/myPanel';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PanelComponent, MyPanelComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('proyectoSASS');

  // Configuración de ejemplo para el panel de patines en línea
  patinesPanelConfig: MyPanelConfig = {
    title: '¡Nuevos Patines Profesionales 2026!',
    subtitle: 'La revolución del patinaje urbano ha llegado',
    body: 'Descubre la última tecnología en patines en línea. Con ruedas de alta precisión, rodamientos ABEC-9 y chasis de fibra de carbono ultra ligero. Perfectos para freestyle, velocidad y patinaje urbano. Disponibles en múltiples colores y tallas. Diseñados por profesionales para profesionales, estos patines ofrecen un control y comodidad sin precedentes. Incluyen sistema de freno avanzado y soporte anatómico para tobillos.',
    imageUrl: 'https://images.unsplash.com/photo-1564514564280-f8a55c858f6e?w=800&h=400&fit=crop',
    backgroundColor: 'g--background-color-principal-9',
    titleColor: 'g--color-principal-4',
    subtitleColor: 'g--color-alternativo-6',
    bodyColor: 'g--color-gris-3',
    padding: 'g--padding-7',
    titleFontSize: 'g--font-size-8',
    subtitleFontSize: 'g--font-size-5',
    bodyFontSize: 'g--font-size-4',
    showBorder: true
  };
}
