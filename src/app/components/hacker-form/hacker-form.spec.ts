import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HackerForm } from './hacker-form';

describe('HackerForm', () => {
  let component: HackerForm;
  let fixture: ComponentFixture<HackerForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HackerForm],
    }).compileComponents();

    fixture = TestBed.createComponent(HackerForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
