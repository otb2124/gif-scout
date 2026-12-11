import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Gif } from '../../../core/models/gif.model';
import { gifMock } from '../../../testing/gif.mock';
import { GifGrid } from './gif-grid';

describe('GifGrid', () => {
  async function render(gifs: Gif[]): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(GifGrid);
    fixture.componentRef.setInput('gifs', gifs);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('renders one card per GIF', async () => {
    const el = await render([gifMock, { ...gifMock, id: 'def' }]);
    expect(el.querySelectorAll('app-gif-card').length).toBe(2);
  });

  it('shows a message when there are no results', async () => {
    const el = await render([]);
    expect(el.textContent).toContain('No GIFs found');
  });
});
