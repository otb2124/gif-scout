import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ClipboardService } from '../../../core/services/clipboard-service';
import { DownloadService } from '../../../core/services/download-service';
import { gifMock } from '../../../testing/gif.mock';
import { GifActions } from './gif-actions';

describe('GifActions', () => {
  const clipboard = jasmine.createSpyObj<ClipboardService>('ClipboardService', ['copy']);
  const downloader = jasmine.createSpyObj<DownloadService>('DownloadService', ['download']);

  async function clickButton(index: number): Promise<string> {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: ClipboardService, useValue: clipboard },
        { provide: DownloadService, useValue: downloader },
      ],
    });
    const fixture = TestBed.createComponent(GifActions);
    fixture.componentRef.setInput('gif', gifMock);
    await fixture.whenStable();

    fixture.nativeElement.querySelectorAll('button')[index].click();
    await new Promise((resolve) => setTimeout(resolve));
    await fixture.whenStable();
    return fixture.nativeElement.querySelector('[role="status"]').textContent;
  }

  it('copies the link', async () => {
    clipboard.copy.and.resolveTo();
    expect(await clickButton(0)).toContain('Link copied');
    expect(clipboard.copy).toHaveBeenCalledWith(gifMock.url);
  });

  it('reports a failed copy', async () => {
    clipboard.copy.and.rejectWith(new Error());
    expect(await clickButton(0)).toContain('Could not copy');
  });

  it('downloads the GIF', async () => {
    downloader.download.and.resolveTo();
    expect(await clickButton(1)).toContain('Downloaded');
    expect(downloader.download).toHaveBeenCalledWith(gifMock.url, 'abc.gif');
  });

  it('reports a failed download', async () => {
    downloader.download.and.rejectWith(new Error());
    expect(await clickButton(1)).toContain('Download failed');
  });
});
