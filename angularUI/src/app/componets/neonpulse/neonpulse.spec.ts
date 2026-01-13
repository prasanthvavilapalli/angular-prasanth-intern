import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Neonpulse } from './neonpulse';

describe('Neonpulse', () => {
  let component: Neonpulse;
  let fixture: ComponentFixture<Neonpulse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Neonpulse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Neonpulse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
