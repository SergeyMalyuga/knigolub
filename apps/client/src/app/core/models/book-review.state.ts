import { EntityState } from '@ngrx/entity';
import { ErrorResponse, Review } from '@knigolub/shared';
import { OperationStatus } from '../types/operation-status.type';

export interface BookReviewState extends EntityState<Review> {
  status: OperationStatus;
  error: ErrorResponse | null;
}
