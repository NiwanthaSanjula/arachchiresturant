export interface IProductClient {
    _id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    discountPrice?: number;
    category: string;
    image: string;
    portion: number;
    isFeatured: boolean;
    rating: number;
    numReviews: number;
    available: boolean;
    createdAt: string;
    updatedAt?: string;
}
