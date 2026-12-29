import type { Review } from "@knigolub/shared";
import type { ClubReviewWithUser } from "../types/review.types";

export function mapPrismaToClubReview(review: ClubReviewWithUser): Review {
  return {
    id: review.id,
    text: review.text,
    rating: review.rating,
    createdAt: review.createdAt,
    author: {
      name: review.user.username,
      avatarUrl: review.user.avatarUrl,
    },
  };
}
