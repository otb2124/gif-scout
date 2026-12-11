import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ClipboardService } from './clipboard-service';

describe('ClipboardService', () => {
  it('writes the text to the clipboard', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const write = spyOn(navigator.clipboard, 'writeText').and.resolveTo();

    await TestBed.inject(ClipboardService).copy('hello');

    expect(write).toHaveBeenCalledOnceWith('hello');
  });
});
