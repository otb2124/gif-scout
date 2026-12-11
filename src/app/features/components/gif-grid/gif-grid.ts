import { Component, input } from '@angular/core';
import { Gif } from '../../../core/models/gif.model';
import { GifCard } from '../gif-card/gif-card';

@Component({
  selector: 'app-gif-grid',
  imports: [GifCard],
  templateUrl: './gif-grid.html',
  styleUrl: './gif-grid.css',
})
export class GifGrid {
  readonly gifs = input.required<Gif[]>();
}
