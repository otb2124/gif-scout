import { Component, inject, input, signal } from '@angular/core';
import { Gif } from '../../../core/models/gif.model';
import { ClipboardService } from '../../../core/services/clipboard-service';
import { DownloadService } from '../../../core/services/download-service';

@Component({
  selector: 'app-gif-actions',
  imports: [],
  templateUrl: './gif-actions.html',
  styleUrl: './gif-actions.css',
})
export class GifActions {
  readonly gif = input.required<Gif>();
  protected readonly message = signal('');

  private readonly clipboard = inject(ClipboardService);
  private readonly downloader = inject(DownloadService);

  async copy(): Promise<void> {
    try {
      await this.clipboard.copy(this.gif().url);
      this.message.set('Link copied');
    } catch {
      this.message.set('Could not copy the link');
    }
  }

  async download(): Promise<void> {
    this.message.set('Downloading…');
    try {
      await this.downloader.download(this.gif().url, `${this.gif().id}.gif`);
      this.message.set('Downloaded');
    } catch {
      this.message.set('Download failed, try again');
    }
  }
}
