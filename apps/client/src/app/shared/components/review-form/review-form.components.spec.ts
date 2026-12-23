import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewFormComponents } from './review-form.components';

describe('ReviewFormComponents', () => {
  let component: ReviewFormComponents;
  let fixture: ComponentFixture<ReviewFormComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewFormComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(ReviewFormComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
