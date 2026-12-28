// Only add genuine reviews after the owner has checked the submission and consent.
// Never include phone numbers, email addresses or private customer details.
export type ApprovedReview = { id: string; name: string; rating: number; text: string };
export const approvedReviews: ApprovedReview[] = [];
