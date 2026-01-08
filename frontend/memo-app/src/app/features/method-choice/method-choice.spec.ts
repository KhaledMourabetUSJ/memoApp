import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MethodChoice } from './method-choice';

describe('MethodChoice', () => {
  let component: MethodChoice;
  let fixture: ComponentFixture<MethodChoice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MethodChoice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MethodChoice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
