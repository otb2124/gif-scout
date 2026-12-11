import { Component, inject, input } from '@angular/core';
import { SearchBar } from '../../components/searchbar/searchbar';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { GifService } from '../../../core/services/gif-service';
import { GifGrid } from '../../components/gif-grid/gif-grid';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-page',
  imports: [SearchBar, GifGrid, FormsModule],
  templateUrl: './search-page.html',
  styleUrl: './search-page.css',
})
export class SearchPage {
  readonly q = input<string>(); // from ?q= in the URL

  private readonly gifService = inject(GifService);
  private readonly router = inject(Router);

  protected readonly gifs = rxResource({
    params: () => this.q(),
    stream: ({ params }) => this.gifService.search(params),
  });

  onSearch(q: string): void {
    this.router.navigate([], { queryParams: { q } });
  }
}
