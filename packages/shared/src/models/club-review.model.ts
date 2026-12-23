export interface Review {
  id: string;
  text: string;
  rating: number;
  author: {
    name: string;
    avatarUrl: string;
  };
}
