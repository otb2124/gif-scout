import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { gifMock } from '../../../testing/gif.mock';
import { GifCard } from './gif-card';

describe('GifCard', () => {
  it('shows the preview and links to the details page', async () => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(GifCard);
    fixture.componentRef.setInput('gif', gifMock);
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/gif/abc');
    expect(el.querySelector('img')?.alt).toBe('Happy cat');
  });
});
