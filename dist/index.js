#!/usr/bin/env node
import { Product } from './Product.js';
import { getAllProducts, getProductById, searchProducts, getProductCategories, getProductsByCategory, getSortedProducts } from './apiService.js';
import { calculateDiscount, calculateDiscountedPrice, calculateBulkDiscount } from './discountCalculator.js';
import { calculateTax, calculatePriceWithTax, getTaxRateForCategory, calculateBulkTax } from './taxCalculator.js';
import { AppError, logError, isErrorOfType } from './errorHandler.js';
/**
 * Main entry point for the E-commerce System
 * Demonstrates all the implemented features including:
 * - Product class with OOP principles
 * - API service with async/await and error handling
 * - Discount and tax calculations
 * - Error handling throughout the application
 */
class ECommerceSystem {
    /**
     * Demonstrates fetching and displaying multiple products
     */
    static async demonstrateProductListing() {
        console.log('\n🛍️  PRODUCT LISTING DEMONSTRATION');
        console.log('='.repeat(80));
        try {
            console.log('📦 Fetching first 5 products...');
            const response = await getAllProducts(5, 0);
            console.log(`\n✅ Successfully fetched ${response.products.length} of ${response.total} products`);
            response.products.forEach((productData, index) => {
                const product = new Product(productData);
                console.log(`\n${index + 1}. ${product.getSummary()}`);
            });
        }
        catch (error) {
            console.error('❌ Error in product listing:', error);
            logError(error, 'demonstrateProductListing');
        }
    }
    /**
     * Demonstrates fetching and displaying a single product with full details
     */
    static async demonstrateSingleProduct() {
        console.log('\n🔍 SINGLE PRODUCT DEMONSTRATION');
        console.log('='.repeat(80));
        try {
            console.log('📱 Fetching product with ID 1...');
            const productData = await getProductById(1);
            const product = new Product(productData);
            console.log('\n✅ Product fetched successfully!');
            console.log(product.displayDetails());
            // Demonstrate additional methods
            console.log('\n📊 Additional Product Analysis:');
            console.log(`💰 Total Savings: ${product.getTotalSavingsPercentage()}%`);
            console.log(`📦 In Stock: ${product.isInStock() ? 'Yes' : 'No'}`);
            console.log(`🏷️  On Sale: ${product.isOnSale() ? 'Yes' : 'No'}`);
            const latestReview = product.getLatestReview();
            if (latestReview) {
                console.log(`💬 Latest Review: "${latestReview.comment}" - ${latestReview.reviewerName} (${latestReview.rating}/5)`);
            }
        }
        catch (error) {
            console.error('❌ Error in single product demo:', error);
            logError(error, 'demonstrateSingleProduct');
        }
    }
    /**
     * Demonstrates product search functionality
     */
    static async demonstrateProductSearch() {
        console.log('\n🔎 PRODUCT SEARCH DEMONSTRATION');
        console.log('='.repeat(80));
        try {
            const searchTerm = 'beauty';
            console.log(`🔍 Searching for products containing "${searchTerm}"...`);
            const results = await searchProducts(searchTerm, 3);
            console.log(`\n✅ Found ${results.total} products, showing first ${results.products.length}:`);
            results.products.forEach((productData, index) => {
                const product = new Product(productData);
                console.log(`\n${index + 1}. ${product.getSummary()}`);
            });
        }
        catch (error) {
            console.error('❌ Error in product search:', error);
            logError(error, 'demonstrateProductSearch');
        }
    }
    /**
     * Demonstrates category-based product fetching
     */
    static async demonstrateProductCategories() {
        console.log('\n📂 PRODUCT CATEGORIES DEMONSTRATION');
        console.log('='.repeat(80));
        try {
            console.log('📋 Fetching all categories...');
            const categories = await getProductCategories();
            console.log(`\n✅ Found ${categories.length} categories:`);
            categories.slice(0, 5).forEach((category, index) => {
                console.log(`${index + 1}. ${category.name} (${category.slug})`);
            });
            // Demonstrate fetching products from a specific category
            console.log('\n🍔 Fetching products from "groceries" category...');
            const groceries = await getProductsByCategory('groceries', 3);
            console.log(`\n✅ Found ${groceries.total} groceries, showing first ${groceries.products.length}:`);
            groceries.products.forEach((productData, index) => {
                const product = new Product(productData);
                console.log(`${index + 1}. ${product.getSummary()}`);
                console.log(`   Tax Rate: ${getTaxRateForCategory(product.category)}% (Grocery discount applied!)`);
            });
        }
        catch (error) {
            console.error('❌ Error in categories demo:', error);
            logError(error, 'demonstrateProductCategories');
        }
    }
    /**
     * Demonstrates discount and tax calculations
     */
    static async demonstrateCalculations() {
        console.log('\n🧮 CALCULATION DEMONSTRATIONS');
        console.log('='.repeat(80));
        try {
            // Discount calculations
            console.log('💸 Discount Calculations:');
            const price1 = 100;
            const discount1 = 15;
            const discountAmount = calculateDiscount(price1, discount1);
            const discountedPrice = calculateDiscountedPrice(price1, discount1);
            console.log(`   Original price: $${price1}`);
            console.log(`   Discount (${discount1}%): $${discountAmount}`);
            console.log(`   Final price: $${discountedPrice}`);
            // Tax calculations
            console.log('\n💰 Tax Calculations:');
            const categories = ['beauty', 'groceries', 'electronics'];
            categories.forEach(category => {
                const taxRate = getTaxRateForCategory(category);
                const taxAmount = calculateTax(discountedPrice, category);
                const finalPrice = calculatePriceWithTax(discountedPrice, category);
                console.log(`   ${category}: ${taxRate}% tax = $${taxAmount} (Total: $${finalPrice})`);
            });
            // Bulk calculations
            console.log('\n📦 Bulk Calculations:');
            const products = [
                { price: 100, discountPercentage: 10, category: 'beauty' },
                { price: 50, discountPercentage: 20, category: 'groceries' },
                { price: 200, discountPercentage: 15, category: 'electronics' }
            ];
            const bulkDiscounts = calculateBulkDiscount(products);
            const bulkTaxes = calculateBulkTax(products.map(p => ({ price: p.price - (p.price * p.discountPercentage / 100), category: p.category })));
            products.forEach((product, index) => {
                console.log(`   Product ${index + 1}: $${product.price} → Discount: $${bulkDiscounts[index]}, Tax: $${bulkTaxes[index]}`);
            });
        }
        catch (error) {
            console.error('❌ Error in calculations demo:', error);
            logError(error, 'demonstrateCalculations');
        }
    }
    /**
     * Demonstrates error handling capabilities
     */
    static async demonstrateErrorHandling() {
        console.log('\n⚠️  ERROR HANDLING DEMONSTRATION');
        console.log('='.repeat(80));
        console.log('🧪 Testing error handling scenarios...');
        // Test invalid product ID
        try {
            console.log('\n1. Testing invalid product ID (999999)...');
            await getProductById(999999);
        }
        catch (error) {
            if (isErrorOfType(error, 'PRODUCT_NOT_FOUND')) {
                console.log('✅ Correctly caught ProductNotFound error:', error.message);
            }
            else {
                console.log('❌ Unexpected error type:', error);
            }
        }
        // Test invalid category
        try {
            console.log('\n2. Testing invalid category...');
            await getProductsByCategory('invalid-category-xyz');
        }
        catch (error) {
            if (isErrorOfType(error, 'INVALID_CATEGORY')) {
                console.log('✅ Correctly caught InvalidCategory error:', error.message);
            }
            else {
                console.log('❌ Unexpected error type:', error);
            }
        }
        // Test calculation errors
        try {
            console.log('\n3. Testing invalid discount calculation...');
            calculateDiscount(-100, 10); // Negative price should cause error
        }
        catch (error) {
            if (isErrorOfType(error, 'CALCULATION_ERROR')) {
                console.log('✅ Correctly caught CalculationError:', error.message);
            }
            else {
                console.log('❌ Unexpected error type:', error);
            }
        }
        try {
            console.log('\n4. Testing invalid tax calculation...');
            calculateTax(100, ''); // Empty category should cause error
        }
        catch (error) {
            if (isErrorOfType(error, 'CALCULATION_ERROR')) {
                console.log('✅ Correctly caught CalculationError:', error.message);
            }
            else {
                console.log('❌ Unexpected error type:', error);
            }
        }
    }
    /**
     * Demonstrates sorted products functionality
     */
    static async demonstrateSortedProducts() {
        console.log('\n📊 SORTED PRODUCTS DEMONSTRATION');
        console.log('='.repeat(80));
        try {
            console.log('💲 Fetching products sorted by price (highest first)...');
            const expensiveProducts = await getSortedProducts('price', 'desc', 3);
            console.log(`\n✅ Top ${expensiveProducts.products.length} most expensive products:`);
            expensiveProducts.products.forEach((productData, index) => {
                const product = new Product(productData);
                console.log(`${index + 1}. ${product.getSummary()}`);
            });
        }
        catch (error) {
            console.error('❌ Error in sorted products demo:', error);
            logError(error, 'demonstrateSortedProducts');
        }
    }
    /**
     * Main execution method
     */
    static async run() {
        console.log('🚀 E-COMMERCE SYSTEM DEMONSTRATION');
        console.log('Using DummyJSON Products API');
        console.log('================================================================================');
        const demos = [
            { name: 'Product Listing', fn: this.demonstrateProductListing },
            { name: 'Single Product Details', fn: this.demonstrateSingleProduct },
            { name: 'Product Search', fn: this.demonstrateProductSearch },
            { name: 'Product Categories', fn: this.demonstrateProductCategories },
            { name: 'Calculations', fn: this.demonstrateCalculations },
            { name: 'Error Handling', fn: this.demonstrateErrorHandling },
            { name: 'Sorted Products', fn: this.demonstrateSortedProducts }
        ];
        for (const demo of demos) {
            try {
                await demo.fn.call(this);
                console.log('\n✅ Demo completed successfully');
                // Add a small delay between demos for better readability
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
            catch (error) {
                console.error(`❌ Demo "${demo.name}" failed:`, error);
                logError(error, `Demo: ${demo.name}`);
            }
        }
        console.log('\n🎉 All demonstrations completed!');
        console.log('================================================================================');
    }
}
// Execute the main application
if (import.meta.url === `file://${process.argv[1]}`) {
    ECommerceSystem.run().catch((error) => {
        console.error('💥 Fatal error in main application:', error);
        logError(error, 'Main Application');
        process.exit(1);
    });
}
//# sourceMappingURL=index.js.map