import { EntityState } from '@ngrx/entity';
import { ErrorResponse, Review } from '@knigolub/shared';

export interface BookReviewState extends EntityState<Review> {
  isLoading: boolean;
  error: ErrorResponse | null;
}
