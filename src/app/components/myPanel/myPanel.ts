import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface MyPanelConfig {
  title: string;
  subtitle?: string;
  body: string;
  imageUrl?: string;
  backgroundColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  bodyColor?: string;
  padding?: string;
  titleFontSize?: string;
  subtitleFontSize?: string;
  bodyFontSize?: string;
  showBorder?: boolean;
}

@Component({
  selector: 'app-my-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './myPanel.html',
  styleUrl: './myPanel.scss'
})
export class MyPanelComponent {
  config = input.required<MyPanelConfig>();
}
