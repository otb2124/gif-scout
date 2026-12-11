import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/env';
import { Gif, GiphyGif } from '../models/gif.model';

@Injectable({ providedIn: 'root' })
export class GifService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.giphy.com/v1/gifs';
  private readonly apiKey = environment.giphyApiKey;

  search(query: string, limit = 24, offset = 0): Observable<Gif[]> {
    return this.http
      .get<{ data: GiphyGif[] }>(`${this.baseUrl}/search`, {
        params: { api_key: this.apiKey, q: query, limit, offset },
      })
      .pipe(map(({ data }) => data.map((gif) => this.toGif(gif))));
  }

  getById(id: string): Observable<Gif> {
    return this.http
      .get<{ data: GiphyGif }>(`${this.baseUrl}/${encodeURIComponent(id)}`, {
        params: { api_key: this.apiKey },
      })
      .pipe(map(({ data }) => this.toGif(data)));
  }

  private toGif(gif: GiphyGif): Gif {
    const { original, fixed_width } = gif.images;
    return {
      id: gif.id,
      title: gif.title || 'Untitled',
      author: gif.user?.display_name || gif.username || 'Unknown',
      createdAt: gif.import_datetime,
      previewUrl: fixed_width.url,
      url: original.url,
      width: Number(original.width),
      height: Number(original.height),
      size: Number(original.size),
    };
  }
}
