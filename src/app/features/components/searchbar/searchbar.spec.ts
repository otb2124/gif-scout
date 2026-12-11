import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SearchBar } from './searchbar';

describe('SearchBar', () => {
  async function setup() {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(SearchBar);
    fixture.componentRef.setInput('query', 'cat');
    await fixture.whenStable();
    const searched = jasmine.createSpy('searched');
    fixture.componentInstance.searched.subscribe(searched);
    const el: HTMLElement = fixture.nativeElement;
    return { input: el.querySelector('input')!, button: el.querySelector('button')!, searched };
  }

  it('shows the query and emits it trimmed on submit', async () => {
    const { input, button, searched } = await setup();
    expect(input.value).toBe('cat');

    input.value = '  dog  ';
    button.click();

    expect(searched).toHaveBeenCalledOnceWith('dog');
  });

  it('ignores a blank query', async () => {
    const { input, button, searched } = await setup();

    input.value = '   ';
    button.click();

    expect(searched).not.toHaveBeenCalled();
  });
});
