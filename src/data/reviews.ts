export type Review = {
  id: string;
  name: string;
  role?: string;
  company?: string;
  rating: number;
  message: string;
  featured?: boolean;
  /** Optional client photo in /public, e.g. "/images/reviews/rahul-sharma.jpg" */
  avatar?: string;
};

/**
 * Add approved client reviews here after receiving them by email.
 * Set featured: true to show on the homepage testimonials section.
 * Optional avatar: place image in public/images/reviews/ and set the path.
 */
export const reviews: Review[] = [];

export function getFeaturedReviews(): Review[] {
  return reviews.filter((review) => review.featured);
}

export function getPublishedReviews(): Review[] {
  return reviews;
}
