import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GifDetailsPage } from './gif-details-page';

describe('GifDetailsPage', () => {
  let component: GifDetailsPage;
  let fixture: ComponentFixture<GifDetailsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GifDetailsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GifDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
