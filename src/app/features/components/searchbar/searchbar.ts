import { Component, output } from '@angular/core';

@Component({
  selector: 'app-searchbar',
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.css',
})
export class SearchBar {
  readonly searched = output<string>();

  onSubmit(event: Event, value: string): void {
    event.preventDefault();
    const query = value.trim();
    if (query) {
      this.searched.emit(query);
    }
  }
}