import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MethodList } from './method-list';

describe('MethodList', () => {
  let component: MethodList;
  let fixture: ComponentFixture<MethodList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MethodList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MethodList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
