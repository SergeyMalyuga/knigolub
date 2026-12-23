import { EntityState } from '@ngrx/entity';
import { Review, ErrorResponse } from '@knigolub/shared';
import { HttpErrorResponse } from '@angular/common/http';
import { OperationStatus } from '../types/operation-status.type';
import { ActiveOperation } from '../types/active-operation.type';

export interface ClubReviewState extends EntityState<Review> {
  activeOperation: ActiveOperation;
  status: OperationStatus;
  userReview: Review | null;
  error: HttpErrorResponse | ErrorResponse | string | null;
}
