import type { Review } from "@knigolub/shared";
import type { ClubReviewWithUser } from "../types/review.types";
import {getAbsoluteAvatarUrl} from "../utils/url.utils";

export function mapPrismaToClubReview(review: ClubReviewWithUser): Review {
  return {
    id: review.id,
    text: review.text,
    rating: review.rating,
    createdAt: review.createdAt,
    author: {
      name: review.user.username,
      avatarUrl: getAbsoluteAvatarUrl(review.user.avatarUrl),
    },
  };
}
