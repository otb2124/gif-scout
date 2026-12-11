import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GifLoader } from './gif-loader';

describe('GifLoader', () => {
  let component: GifLoader;
  let fixture: ComponentFixture<GifLoader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GifLoader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GifLoader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
