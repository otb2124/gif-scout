import { DatePipe, DecimalPipe, Location } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { GifService } from '../../../core/services/gif-service';
import { GifActions } from '../../components/gif-actions/gif-actions';
import { GifLoader } from '../../components/gif-loader/gif-loader';

@Component({
  selector: 'app-gif-details-page',
  imports: [DatePipe, DecimalPipe, GifActions, GifLoader],
  templateUrl: './gif-details-page.html',
  styleUrl: './gif-details-page.css',
})
export class GifDetailsPage {
  readonly id = input.required<string>();

  private readonly gifService = inject(GifService);
  protected readonly location = inject(Location);

  protected readonly gif = rxResource({
    params: () => this.id(),
    stream: ({ params }) => this.gifService.getById(params),
  });
}
