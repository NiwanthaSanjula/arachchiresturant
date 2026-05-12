export interface IReviewClient {
    _id: string;
    rating: number;
    comment: string;
    isFeatured: boolean;
    createdAt: string;
    // Populated user fields (from .populate("user"))
    user: {
        _id: string;
        name: string;
        image?: string;
    };
}