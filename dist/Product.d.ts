import type { ProductData } from './types.js';
/**
 * Product class representing a product with all its properties and methods
 * Based on the DummyJSON Products API response structure
 */
export declare class Product {
    readonly id: number;
    readonly title: string;
    readonly description: string;
    readonly category: string;
    readonly price: number;
    readonly discountPercentage: number;
    readonly rating: number;
    readonly stock: number;
    readonly tags: string[];
    readonly brand: string;
    readonly sku: string;
    readonly weight: number;
    readonly dimensions: {
        width: number;
        height: number;
        depth: number;
    };
    readonly warrantyInformation: string;
    readonly shippingInformation: string;
    readonly availabilityStatus: string;
    readonly reviews: Array<{
        rating: number;
        comment: string;
        date: string;
        reviewerName: string;
        reviewerEmail: string;
    }>;
    readonly returnPolicy: string;
    readonly minimumOrderQuantity: number;
    readonly meta: {
        createdAt: string;
        updatedAt: string;
        barcode: string;
        qrCode: string;
    };
    readonly images: string[];
    readonly thumbnail: string;
    /**
     * Creates a new Product instance from API data
     * @param data - Product data from the API
     */
    constructor(data: ProductData);
    /**
     * Displays detailed product information
     * @returns Formatted string with product details
     *
     * @example
     * const product = new Product(productData);
     * console.log(product.displayDetails());
     */
    displayDetails(): string;
    /**
     * Gets the price with discount applied
     * @returns The price after applying the discount
     *
     * @example
     * const discountedPrice = product.getPriceWithDiscount();
     * console.log(`Sale price: $${discountedPrice}`);
     */
    getPriceWithDiscount(): number;
    /**
     * Gets the discount amount in dollars
     * @returns The discount amount
     *
     * @example
     * const savings = product.getDiscountAmount();
     * console.log(`You save: $${savings}`);
     */
    getDiscountAmount(): number;
    /**
     * Gets the tax amount based on the product's category
     * @returns The tax amount
     *
     * @example
     * const tax = product.getTaxAmount();
     * console.log(`Tax: $${tax}`);
     */
    getTaxAmount(): number;
    /**
     * Gets the final price including tax (after discount)
     * @returns The final price with tax
     *
     * @example
     * const total = product.getFinalPriceWithTax();
     * console.log(`Total: $${total}`);
     */
    getFinalPriceWithTax(): number;
    /**
     * Calculates the average rating from reviews
     * @returns The average review rating
     */
    getAverageReviewRating(): number;
    /**
     * Checks if the product is in stock
     * @returns True if product is available
     */
    isInStock(): boolean;
    /**
     * Checks if the product is on sale (has a discount)
     * @returns True if product has a discount
     */
    isOnSale(): boolean;
    /**
     * Gets a summary of the product for listings
     * @returns Brief product summary
     *
     * @example
     * const summary = product.getSummary();
     * console.log(summary);
     */
    getSummary(): string;
    /**
     * Gets the most recent review
     * @returns The most recent review or null if no reviews
     */
    getLatestReview(): typeof this.reviews[0] | null;
    /**
     * Calculates the potential savings percentage including tax benefits
     * @returns The total savings percentage
     */
    getTotalSavingsPercentage(): number;
}
//# sourceMappingURL=Product.d.ts.map