# TypeScript E-commerce System with DummyJSON Products API

A comprehensive TypeScript-based e-commerce system that demonstrates advanced programming concepts including Object-Oriented Programming (OOP), async/await operations, error handling, and API integration with the DummyJSON Products API.

## 🚀 Features

### ✨ Core Functionality
- **Product Management**: Complete product class with all properties and methods
- **API Integration**: Full integration with DummyJSON Products API
- **Discount Calculations**: Advanced discount calculation utilities
- **Tax Calculations**: Dynamic tax calculation based on product categories
- **Error Handling**: Comprehensive error handling with custom error types
- **Async Operations**: Robust async/await implementation with proper error handling

### 🛍️ Product Features
- Detailed product information display
- Price calculations with discounts and taxes
- Product search and filtering
- Category-based product retrieval
- Review management and analysis
- Inventory tracking

### 🧮 Calculation Features
- **Discount Calculator**: Calculate discount amounts and final prices
- **Tax Calculator**: Different tax rates for different categories (4.75% standard, 3% for groceries)
- **Bulk Operations**: Handle multiple products in batch operations

### 🔧 Technical Features
- **TypeScript**: Fully typed codebase with strict type checking
- **Modern ES Modules**: Uses ES6+ modules with proper imports/exports
- **Error Handling**: Custom error classes with detailed error information
- **API Service**: Robust API service with network error handling
- **OOP Principles**: Proper encapsulation, inheritance, and abstraction

## 📁 Project Structure

```
src/
├── types.ts              # Type definitions for API responses and custom types
├── errorHandler.ts       # Custom error classes and error handling utilities
├── discountCalculator.ts # Discount calculation functions
├── taxCalculator.ts      # Tax calculation functions with category-based rates
├── apiService.ts         # API service for DummyJSON Products API integration
├── Product.ts            # Product class with all methods and properties
└── index.ts              # Main entry point with comprehensive demonstrations
```

## 🏗️ Architecture

### Product Class (`Product.ts`)
The core `Product` class includes:
- **Properties**: All product data from the API (id, title, price, category, etc.)
- **Methods**: 
  - `displayDetails()`: Formatted product information display
  - `getPriceWithDiscount()`: Calculate discounted price
  - `getTaxAmount()`: Calculate tax based on category
  - `getFinalPriceWithTax()`: Final price including tax
  - `getSummary()`: Brief product overview
  - `isInStock()`, `isOnSale()`: Status checking methods

### API Service (`apiService.ts`)
Comprehensive API integration with:
- `getAllProducts()`: Fetch products with pagination
- `getProductById()`: Fetch single product
- `searchProducts()`: Search by query term
- `getProductCategories()`: Get all categories
- `getProductsByCategory()`: Filter by category
- `getSortedProducts()`: Sort products by various fields

### Utility Modules
- **Discount Calculator**: Calculate discounts and savings
- **Tax Calculator**: Dynamic tax rates based on product category
- **Error Handler**: Custom error types and logging system

## 🎯 API Integration

This project integrates with the **DummyJSON Products API**:
- **Base URL**: `https://dummyjson.com`
- **Endpoints Used**:
  - `/products` - Get all products
  - `/products/{id}` - Get single product
  - `/products/search` - Search products
  - `/products/categories` - Get categories
  - `/products/category/{category}` - Get products by category

### Supported Features
- ✅ Pagination (limit & skip)
- ✅ Field selection
- ✅ Sorting (by any field, asc/desc)
- ✅ Search functionality
- ✅ Category filtering
- ✅ Error handling for API failures

## 💰 Tax and Discount System

### Discount Calculation
- Calculates discount amounts based on percentage
- Supports bulk discount calculations
- Handles edge cases and validation

### Tax Calculation
- **Standard Tax Rate**: 4.75% for most products
- **Grocery Tax Rate**: 3% for grocery items (special rate)
- Dynamic tax calculation based on product category
- Tax applied to discounted price

### Example Calculations
```typescript
// Product: $100 with 10% discount in beauty category
Original Price: $100.00
Discount (10%): -$10.00
Price After Discount: $90.00
Tax (4.75%): $4.28
Final Price: $94.28

// Product: $100 with 10% discount in groceries category  
Original Price: $100.00
Discount (10%): -$10.00
Price After Discount: $90.00
Tax (3%): $2.70
Final Price: $92.70
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd e-commerce-system

# Install dependencies
npm install

# Build the project
npm run build

# Run the demonstration
npm start

# Or build and run in one step
npm run dev
```

## 📋 Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled application
- `npm run dev` - Build and run in one command

## 🧪 Error Handling

The system includes comprehensive error handling:

### Error Types
- `NETWORK_ERROR` - Network connectivity issues
- `API_ERROR` - API response errors
- `PRODUCT_NOT_FOUND` - Product doesn't exist
- `INVALID_CATEGORY` - Invalid category name
- `CALCULATION_ERROR` - Math calculation errors

### Error Features
- Custom `AppError` class with detailed information
- Error logging with timestamps and context
- Graceful error recovery
- Type-safe error checking utilities

## 🎨 Output Examples

### Product Details Display
```
╔══════════════════════════════════════════════════════════════════════════════════
║ PRODUCT DETAILS
╠══════════════════════════════════════════════════════════════════════════════════
║ ID: 1
║ Title: Essence Mascara Lash Princess
║ Brand: Essence
║ Category: beauty
║ SKU: BEA-ESS-ESS-001
╠══════════════════════════════════════════════════════════════════════════════════
║ PRICING & DISCOUNTS
╠══════════════════════════════════════════════════════════════════════════════════
║ Original Price: $9.99
║ Discount: 10.48% (-$1.05)
║ Price After Discount: $8.94
║ Tax Amount: $0.42 (4.75%)
║ Final Price (with tax): $9.36
╚══════════════════════════════════════════════════════════════════════════════════
```

### Product Summaries
```
1. Essence Mascara Lash Princess by Essence - $9.36 (10.48% off!) | ✅ In Stock | ⭐ 2.56/5
2. Eyeshadow Palette with Mirror by Glamour Beauty - $17.13 (18.19% off!) | ✅ In Stock | ⭐ 2.86/5
```

## 🔍 Demonstrations

The main application includes comprehensive demonstrations of:

1. **Product Listing** - Fetch and display multiple products
2. **Single Product Details** - Detailed product information
3. **Product Search** - Search functionality
4. **Category Filtering** - Browse by category with special tax rates
5. **Calculations** - Discount and tax calculations
6. **Error Handling** - Various error scenarios
7. **Sorted Products** - Products sorted by price, rating, etc.

## 🚦 TypeScript Configuration

The project uses strict TypeScript configuration:
- Strict type checking enabled
- Modern ES modules with Node.js support
- Comprehensive error reporting
- Source maps for debugging
- Declaration files generation

## 🔧 Advanced Features

### Defensive Programming
- Null/undefined checking for API responses
- Graceful handling of missing data fields
- Input validation for all calculation functions

### Performance Optimizations
- Efficient array operations
- Proper memory management with object copying
- Optimized API requests with pagination

### Code Quality
- Comprehensive JSDoc documentation
- Consistent error handling patterns
- Clean, maintainable code structure
- Type safety throughout the application

## 🤝 Contributing

This project demonstrates professional TypeScript development practices and can serve as a template for similar e-commerce applications. Key learning objectives covered:

- **OOP in TypeScript**: Classes, interfaces, and encapsulation
- **Async Programming**: Promises, async/await, error handling
- **API Integration**: RESTful API consumption with error handling
- **Type Safety**: Comprehensive TypeScript usage
- **Error Handling**: Custom error types and recovery strategies
- **Business Logic**: Real-world calculations and data processing

## 📜 License

This project is for educational purposes and demonstrates advanced TypeScript programming concepts.

---

*Built with TypeScript, Node.js, and the DummyJSON API*
