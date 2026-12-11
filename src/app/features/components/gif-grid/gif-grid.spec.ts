import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GifGrid } from './gif-grid';

describe('GifGrid', () => {
  let component: GifGrid;
  let fixture: ComponentFixture<GifGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GifGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GifGrid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
