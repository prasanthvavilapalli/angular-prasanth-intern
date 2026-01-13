import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopingList } from './shoping-list';

describe('ShopingList', () => {
  let component: ShopingList;
  let fixture: ComponentFixture<ShopingList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShopingList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopingList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
