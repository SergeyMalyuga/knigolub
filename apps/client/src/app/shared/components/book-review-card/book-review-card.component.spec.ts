import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookReviewCardComponent } from './book-review-card.component';

describe('BookReviewCardComponent', () => {
  let component: BookReviewCardComponent;
  let fixture: ComponentFixture<BookReviewCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookReviewCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BookReviewCardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
