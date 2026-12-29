export interface Review {
  id: string;
  text: string;
  rating: number;
  createdAt: Date;
  author: {
    name: string;
    avatarUrl: string;
  };
}
