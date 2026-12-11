import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { giphyGifMock } from '../../../testing/gif.mock';
import { SearchPage } from './search-page';

describe('SearchPage', () => {
  function setup(q?: string) {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    const fixture = TestBed.createComponent(SearchPage);
    fixture.componentRef.setInput('q', q);
    TestBed.tick();
    return { fixture, http: TestBed.inject(HttpTestingController) };
  }

  it('does not search without a query', () => {
    const { http } = setup();
    expect(http.match(() => true).length).toBe(0);
  });

  it('shows the results for the query', async () => {
    const { fixture, http } = setup('cat');

    http.expectOne((r) => r.params.get('q') === 'cat').flush({ data: [giphyGifMock] });
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelectorAll('app-gif-card').length).toBe(1);
  });

  it('shows an error when the search fails', async () => {
    const { fixture, http } = setup('cat');

    http.expectOne(() => true).flush('', { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[role="alert"]')).not.toBeNull();
  });

  it('puts the submitted query in the URL', () => {
    const { fixture } = setup();
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);

    fixture.componentInstance.onSearch('dog');

    expect(navigate).toHaveBeenCalledWith([], { queryParams: { q: 'dog' } });
  });
});
