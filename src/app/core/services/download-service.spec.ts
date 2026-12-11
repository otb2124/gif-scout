import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DownloadService } from './download-service';

describe('DownloadService', () => {
  it('fetches the file and saves it under the given name', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideHttpClient(), provideHttpClientTesting()] });
    spyOn(URL, 'createObjectURL').and.returnValue('blob:test');
    const click = spyOn(HTMLAnchorElement.prototype, 'click');

    const done = TestBed.inject(DownloadService).download('/cat.gif', 'cat.gif');
    const request = TestBed.inject(HttpTestingController).expectOne('/cat.gif');
    expect(request.request.responseType).toBe('blob');
    request.flush(new Blob());
    await done;

    const link = click.calls.mostRecent().object as HTMLAnchorElement;
    expect(link.download).toBe('cat.gif');
    expect(link.href).toBe('blob:test');
  });
});
