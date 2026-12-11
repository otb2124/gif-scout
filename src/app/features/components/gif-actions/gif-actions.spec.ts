import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GifActions } from './gif-actions';

describe('GifActions', () => {
  let component: GifActions;
  let fixture: ComponentFixture<GifActions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GifActions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GifActions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
