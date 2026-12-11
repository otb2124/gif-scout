import { Location } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { giphyGifMock } from '../../../testing/gif.mock';
import { GifDetailsPage } from './gif-details-page';

describe('GifDetailsPage', () => {
  function setup() {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideHttpClient(), provideHttpClientTesting()] });
    const fixture = TestBed.createComponent(GifDetailsPage);
    fixture.componentRef.setInput('id', 'abc');
    TestBed.tick();
    const request = TestBed.inject(HttpTestingController).expectOne((r) => r.url.endsWith('/abc'));
    return { fixture, request };
  }

  it('shows the GIF details', async () => {
    const { fixture, request } = setup();

    request.flush({ data: giphyGifMock });
    await fixture.whenStable();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Happy cat');
    expect(text).toContain('Cat Fan');
    expect(text).toContain('Jan 15, 2026');
    expect(text).toContain('2 KB');
  });

  it('shows an error when loading fails', async () => {
    const { fixture, request } = setup();

    request.flush('', { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[role="alert"]')).not.toBeNull();
  });

  it('goes back', async () => {
    const { fixture, request } = setup();
    const back = spyOn(TestBed.inject(Location), 'back');
    request.flush({ data: giphyGifMock });
    await fixture.whenStable();

    fixture.nativeElement.querySelector('button').click();

    expect(back).toHaveBeenCalled();
  });
});
