import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Shopall } from './shopall';

describe('Shopall', () => {
  let component: Shopall;
  let fixture: ComponentFixture<Shopall>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shopall],
    }).compileComponents();

    fixture = TestBed.createComponent(Shopall);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
