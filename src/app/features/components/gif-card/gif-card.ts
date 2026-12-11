import { Component, input } from '@angular/core';
import { Gif } from '../../../core/models/gif.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gif-card',
  imports: [RouterLink],
  templateUrl: './gif-card.html',
  styleUrl: './gif-card.css',
})
export class GifCard {
  readonly gif = input.required<Gif>();
}
