import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { gifMock, giphyGifMock } from '../../testing/gif.mock';
import { Gif } from '../models/gif.model';
import { GifService } from './gif-service';

describe('GifService', () => {
  let service: GifService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(GifService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('searches and maps the results', () => {
    let result: Gif[] = [];
    service.search('cat').subscribe((gifs) => (result = gifs));

    const request = http.expectOne((r) => r.url.endsWith('/search'));
    expect(request.request.params.get('q')).toBe('cat');
    expect(request.request.params.get('limit')).toBe('24');
    request.flush({ data: [giphyGifMock] });

    expect(result).toEqual([gifMock]);
  });

  it('uses fallbacks for a missing title and author', () => {
    let result: Gif | undefined;
    service.getById('abc').subscribe((gif) => (result = gif));

    http
      .expectOne((r) => r.url.endsWith('/gifs/abc'))
      .flush({ data: { ...giphyGifMock, title: '', username: '', user: undefined } });

    expect(result?.title).toBe('Untitled');
    expect(result?.author).toBe('Unknown');
  });
});
