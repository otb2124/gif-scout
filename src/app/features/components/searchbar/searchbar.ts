import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-searchbar',
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.css',
})
export class SearchBar {
  readonly query = input('');
  readonly searched = output<string>();

  onSubmit(event: Event, value: string): void {
    event.preventDefault();
    const query = value.trim();
    if (query) {
      this.searched.emit(query);
    }
  }
}