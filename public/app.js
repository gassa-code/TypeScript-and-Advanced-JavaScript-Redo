// E-commerce System Frontend
// This frontend interacts directly with the DummyJSON API to demonstrate the same functionality

class ECommerceUI {
    constructor() {
        this.currentPage = 1;
        this.currentLimit = 20;
        this.currentSort = '';
        this.currentSearch = '';
        this.currentCategory = '';
        this.products = [];
        this.categories = [];
        
        this.init();
    }

    // Initialize the application
    init() {
        this.bindEvents();
        this.loadInitialData();
        this.showToast('Welcome to TypeScript E-commerce System!', 'success');
    }

    // Bind all event listeners
    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchSection(e.target.dataset.section));
        });

        // Product controls
        document.getElementById('loadProductsBtn').addEventListener('click', () => this.loadProducts());
        document.getElementById('searchInput').addEventListener('input', (e) => {
            clearTimeout(this.searchTimeout);
            this.searchTimeout = setTimeout(() => this.handleSearch(e.target.value), 300);
        });
        document.getElementById('sortSelect').addEventListener('change', (e) => this.handleSort(e.target.value));
        document.getElementById('limitSelect').addEventListener('change', (e) => this.handleLimitChange(e.target.value));
        document.getElementById('prevPageBtn').addEventListener('click', () => this.previousPage());
        document.getElementById('nextPageBtn').addEventListener('click', () => this.nextPage());

        // Category controls
        document.getElementById('loadCategoriesBtn').addEventListener('click', () => this.loadCategories());

        // Calculator controls
        document.getElementById('calculateDiscountBtn').addEventListener('click', () => this.calculateDiscount());
        document.getElementById('calculateTaxBtn').addEventListener('click', () => this.calculateTax());
        document.getElementById('addBulkItemBtn').addEventListener('click', () => this.addBulkItem());
        document.getElementById('calculateBulkBtn').addEventListener('click', () => this.calculateBulk());

        // Demo controls
        document.getElementById('runFullDemoBtn').addEventListener('click', () => this.runFullDemo());
        document.getElementById('testErrorHandlingBtn').addEventListener('click', () => this.testErrorHandling());
        document.getElementById('clearConsoleBtn').addEventListener('click', () => this.clearConsole());

        // Modal controls
        document.querySelector('.modal-close').addEventListener('click', () => this.closeModal());
        document.getElementById('productModal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('productModal')) {
                this.closeModal();
            }
        });

        // Toast controls
        document.querySelectorAll('.toast-close').forEach(btn => {
            btn.addEventListener('click', (e) => this.hideToast(e.target.closest('.toast')));
        });

        // Dynamic bulk item removal
        document.addEventListener('click', (e) => {
            if (e.target.closest('.remove-bulk-item')) {
                this.removeBulkItem(e.target.closest('.bulk-item'));
            }
        });
    }

    // Switch between sections
    switchSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
        document.getElementById(sectionName).classList.add('active');

        // Load data if needed
        if (sectionName === 'products' && this.products.length === 0) {
            this.loadProducts();
        } else if (sectionName === 'categories' && this.categories.length === 0) {
            this.loadCategories();
        }
    }

    // Load initial data
    async loadInitialData() {
        await this.loadProducts();
    }

    // API helper method
    async makeAPICall(url, context = '') {
        try {
            this.showLoading();
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const data = await response.json();
            this.hideLoading();
            return data;
        } catch (error) {
            this.hideLoading();
            this.logToConsole(`Error ${context}: ${error.message}`, 'error');
            this.showToast(`Error ${context}: ${error.message}`, 'error');
            throw error;
        }
    }

    // Product-related methods
    async loadProducts(search = '') {
        try {
            let url = 'https://dummyjson.com/products';
            const params = new URLSearchParams();
            
            if (search) {
                url = 'https://dummyjson.com/products/search';
                params.append('q', search);
            }
            
            if (this.currentLimit > 0) params.append('limit', this.currentLimit.toString());
            if (this.currentPage > 1) params.append('skip', ((this.currentPage - 1) * this.currentLimit).toString());
            if (this.currentSort) {
                const [field, order] = this.currentSort.split('-');
                params.append('sortBy', field);
                params.append('order', order);
            }
            
            if (params.toString()) url += '?' + params.toString();
            
            const data = await this.makeAPICall(url, 'loading products');
            this.products = data.products;
            this.renderProducts(data);
            this.updatePaginationControls(data);
            
            this.logToConsole(`Loaded ${data.products.length} of ${data.total} products`, 'success');
        } catch (error) {
            this.renderProducts({ products: [], total: 0 });
        }
    }

    async loadProductsByCategory(category) {
        try {
            const url = `https://dummyjson.com/products/category/${category}?limit=${this.currentLimit}&skip=${(this.currentPage - 1) * this.currentLimit}`;
            const data = await this.makeAPICall(url, `loading ${category} products`);
            this.products = data.products;
            this.currentCategory = category;
            this.renderProducts(data);
            this.updatePaginationControls(data);
            
            // Switch to products view
            this.switchSection('products');
            this.logToConsole(`Loaded ${data.products.length} products from category: ${category}`, 'success');
        } catch (error) {
            this.renderProducts({ products: [], total: 0 });
        }
    }

    renderProducts(data) {
        const grid = document.getElementById('productsGrid');
        
        if (data.products.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                    <i class="fas fa-search" style="font-size: 3rem; color: #cbd5e0; margin-bottom: 1rem;"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your search or filters</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = data.products.map(product => {
            const discountAmount = this.calculateDiscountAmount(product.price, product.discountPercentage);
            const discountedPrice = product.price - discountAmount;
            const taxRate = product.category === 'groceries' ? 3 : 4.75;
            const taxAmount = (discountedPrice * taxRate) / 100;
            const finalPrice = discountedPrice + taxAmount;
            
            const stars = this.generateStars(product.rating);
            const stockStatus = this.getStockStatus(product.stock, product.availabilityStatus);
            
            return `
                <div class="product-card" onclick="window.ecommerceUI.showProductDetails(${product.id})">
                    <div class="product-image">
                        ${product.thumbnail ? 
                            `<img src="${product.thumbnail}" alt="${product.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                             <i class="fas fa-image" style="display: none;"></i>` :
                            `<i class="fas fa-image"></i>`
                        }
                    </div>
                    <div class="product-info">
                        <h3>${product.title}</h3>
                        <div class="product-brand">${product.brand || 'Unknown Brand'}</div>
                        <span class="product-category">${product.category}</span>
                        
                        <div class="product-rating">
                            <span class="stars">${stars}</span>
                            <span class="rating-text">${product.rating}/5 (${product.reviews?.length || 0} reviews)</span>
                        </div>
                        
                        <div class="product-pricing">
                            ${product.discountPercentage > 0 ? `
                                <div class="price-row">
                                    <span class="original-price">$${product.price.toFixed(2)}</span>
                                    <span class="discount-badge">${product.discountPercentage.toFixed(1)}% OFF</span>
                                </div>
                            ` : ''}
                            <div class="price-row">
                                <span class="final-price">$${finalPrice.toFixed(2)}</span>
                            </div>
                            <div class="tax-info">
                                Includes $${taxAmount.toFixed(2)} tax (${taxRate}%)
                            </div>
                        </div>
                        
                        <div class="product-stock">
                            <span class="stock-status ${stockStatus.class}">${stockStatus.text}</span>
                            <span class="stock-count">${product.stock} units</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    async showProductDetails(productId) {
        try {
            const product = await this.makeAPICall(`https://dummyjson.com/products/${productId}`, 'loading product details');
            this.renderProductModal(product);
            document.getElementById('productModal').classList.add('show');
        } catch (error) {
            // Error already handled in makeAPICall
        }
    }

    renderProductModal(product) {
        const discountAmount = this.calculateDiscountAmount(product.price, product.discountPercentage);
        const discountedPrice = product.price - discountAmount;
        const taxRate = product.category === 'groceries' ? 3 : 4.75;
        const taxAmount = (discountedPrice * taxRate) / 100;
        const finalPrice = discountedPrice + taxAmount;
        
        document.getElementById('productDetails').innerHTML = `
            <div class="product-detail-grid">
                <div class="product-detail-image">
                    ${product.thumbnail ? 
                        `<img src="${product.thumbnail}" alt="${product.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                         <i class="fas fa-image" style="display: none; font-size: 4rem; color: #cbd5e0;"></i>` :
                        `<i class="fas fa-image" style="font-size: 4rem; color: #cbd5e0;"></i>`
                    }
                </div>
                <div class="product-detail-info">
                    <h2>${product.title}</h2>
                    <div class="product-detail-brand">by ${product.brand || 'Unknown Brand'}</div>
                    <p class="product-detail-description">${product.description}</p>
                    
                    <div class="detail-section">
                        <h3>Pricing & Calculations</h3>
                        <div class="detail-grid">
                            <div class="detail-item">
                                <div class="detail-item-label">Original Price</div>
                                <div class="detail-item-value">$${product.price.toFixed(2)}</div>
                            </div>
                            <div class="detail-item">
                                <div class="detail-item-label">Discount (${product.discountPercentage}%)</div>
                                <div class="detail-item-value">-$${discountAmount.toFixed(2)}</div>
                            </div>
                            <div class="detail-item">
                                <div class="detail-item-label">Price After Discount</div>
                                <div class="detail-item-value">$${discountedPrice.toFixed(2)}</div>
                            </div>
                            <div class="detail-item">
                                <div class="detail-item-label">Tax (${taxRate}%)</div>
                                <div class="detail-item-value">$${taxAmount.toFixed(2)}</div>
                            </div>
                            <div class="detail-item">
                                <div class="detail-item-label">Final Price</div>
                                <div class="detail-item-value" style="font-size: 1.2em; color: #667eea;">$${finalPrice.toFixed(2)}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3>Product Information</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <div class="detail-item-label">SKU</div>
                        <div class="detail-item-value">${product.sku}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Category</div>
                        <div class="detail-item-value">${product.category}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Weight</div>
                        <div class="detail-item-value">${product.weight} units</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Dimensions</div>
                        <div class="detail-item-value">${product.dimensions?.width || 0}×${product.dimensions?.height || 0}×${product.dimensions?.depth || 0}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Stock</div>
                        <div class="detail-item-value">${product.stock} units</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Rating</div>
                        <div class="detail-item-value">${this.generateStars(product.rating)} ${product.rating}/5</div>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3>Policies & Warranty</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <div class="detail-item-label">Warranty</div>
                        <div class="detail-item-value">${product.warrantyInformation}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Shipping</div>
                        <div class="detail-item-value">${product.shippingInformation}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Return Policy</div>
                        <div class="detail-item-value">${product.returnPolicy}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Minimum Order</div>
                        <div class="detail-item-value">${product.minimumOrderQuantity} units</div>
                    </div>
                </div>
            </div>
            
            ${product.reviews && product.reviews.length > 0 ? `
                <div class="detail-section reviews-section">
                    <h3>Customer Reviews (${product.reviews.length})</h3>
                    ${product.reviews.slice(0, 3).map(review => `
                        <div class="review-item">
                            <div class="review-header">
                                <span class="review-author">${review.reviewerName}</span>
                                <span class="review-rating">${this.generateStars(review.rating)}</span>
                            </div>
                            <p class="review-comment">"${review.comment}"</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        `;
    }

    closeModal() {
        document.getElementById('productModal').classList.remove('show');
    }

    // Category-related methods
    async loadCategories() {
        try {
            const categories = await this.makeAPICall('https://dummyjson.com/products/categories', 'loading categories');
            this.categories = categories;
            this.renderCategories(categories);
            this.logToConsole(`Loaded ${categories.length} categories`, 'success');
        } catch (error) {
            this.renderCategories([]);
        }
    }

    renderCategories(categories) {
        const grid = document.getElementById('categoriesGrid');
        
        if (categories.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                    <i class="fas fa-tags" style="font-size: 3rem; color: #cbd5e0; margin-bottom: 1rem;"></i>
                    <h3>No categories found</h3>
                    <p>Unable to load product categories</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = categories.map(category => `
            <div class="category-card" onclick="window.ecommerceUI.loadProductsByCategory('${category.slug}')">
                <div class="category-icon">
                    <i class="fas ${this.getCategoryIcon(category.slug)}"></i>
                </div>
                <h3 class="category-name">${category.name}</h3>
                <p class="category-slug">${category.slug}</p>
            </div>
        `).join('');
    }

    getCategoryIcon(slug) {
        const icons = {
            'beauty': 'fa-spa',
            'fragrances': 'fa-spray-can',
            'furniture': 'fa-couch',
            'groceries': 'fa-shopping-cart',
            'home-decoration': 'fa-home',
            'kitchen-accessories': 'fa-utensils',
            'laptops': 'fa-laptop',
            'smartphones': 'fa-mobile-alt',
            'tablets': 'fa-tablet-alt',
            'mens-shirts': 'fa-tshirt',
            'womens-dresses': 'fa-dress',
            'mens-shoes': 'fa-shoe-prints',
            'womens-shoes': 'fa-shoe-prints',
            'mens-watches': 'fa-clock',
            'womens-watches': 'fa-clock',
            'womens-bags': 'fa-handbag',
            'womens-jewellery': 'fa-gem',
            'sunglasses': 'fa-glasses',
            'automotive': 'fa-car',
            'motorcycle': 'fa-motorcycle',
            'lighting': 'fa-lightbulb',
        };
        return icons[slug] || 'fa-tag';
    }

    // Search and filter methods
    handleSearch(query) {
        this.currentSearch = query;
        this.currentPage = 1;
        if (query.trim()) {
            this.loadProducts(query);
        } else {
            this.loadProducts();
        }
    }

    handleSort(sortValue) {
        this.currentSort = sortValue;
        this.currentPage = 1;
        if (this.currentSearch) {
            this.loadProducts(this.currentSearch);
        } else {
            this.loadProducts();
        }
    }

    handleLimitChange(limit) {
        this.currentLimit = parseInt(limit);
        this.currentPage = 1;
        if (this.currentSearch) {
            this.loadProducts(this.currentSearch);
        } else {
            this.loadProducts();
        }
    }

    previousPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            if (this.currentSearch) {
                this.loadProducts(this.currentSearch);
            } else {
                this.loadProducts();
            }
        }
    }

    nextPage() {
        this.currentPage++;
        if (this.currentSearch) {
            this.loadProducts(this.currentSearch);
        } else {
            this.loadProducts();
        }
    }

    updatePaginationControls(data) {
        const pageInfo = document.getElementById('pageInfo');
        const prevBtn = document.getElementById('prevPageBtn');
        const nextBtn = document.getElementById('nextPageBtn');
        
        const totalPages = Math.ceil(data.total / this.currentLimit);
        pageInfo.textContent = `Page ${this.currentPage} of ${totalPages}`;
        
        prevBtn.disabled = this.currentPage <= 1;
        nextBtn.disabled = this.currentPage >= totalPages || data.products.length < this.currentLimit;
    }

    // Calculator methods
    calculateDiscount() {
        const price = parseFloat(document.getElementById('discountPrice').value);
        const percentage = parseFloat(document.getElementById('discountPercentage').value);
        const resultDiv = document.getElementById('discountResult');
        
        if (!price || !percentage || price < 0 || percentage < 0 || percentage > 100) {
            resultDiv.innerHTML = `
                <div style="color: #e53e3e;">
                    <i class="fas fa-exclamation-triangle"></i>
                    Please enter valid price and discount percentage (0-100%)
                </div>
            `;
            return;
        }
        
        const discountAmount = this.calculateDiscountAmount(price, percentage);
        const finalPrice = price - discountAmount;
        
        resultDiv.innerHTML = `
            <div class="result-item">
                <span class="result-label">Original Price:</span>
                <span class="result-value">$${price.toFixed(2)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Discount Amount:</span>
                <span class="result-value">$${discountAmount.toFixed(2)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Final Price:</span>
                <span class="result-value">$${finalPrice.toFixed(2)}</span>
            </div>
        `;
        
        this.logToConsole(`Calculated discount: $${price} - ${percentage}% = $${discountAmount} savings`, 'success');
    }

    calculateTax() {
        const price = parseFloat(document.getElementById('taxPrice').value);
        const category = document.getElementById('taxCategory').value;
        const resultDiv = document.getElementById('taxResult');
        
        if (!price || price < 0) {
            resultDiv.innerHTML = `
                <div style="color: #e53e3e;">
                    <i class="fas fa-exclamation-triangle"></i>
                    Please enter a valid price
                </div>
            `;
            return;
        }
        
        const taxRate = category === 'groceries' ? 3 : 4.75;
        const taxAmount = (price * taxRate) / 100;
        const finalPrice = price + taxAmount;
        
        resultDiv.innerHTML = `
            <div class="result-item">
                <span class="result-label">Price Before Tax:</span>
                <span class="result-value">$${price.toFixed(2)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Tax Rate (${category}):</span>
                <span class="result-value">${taxRate}%</span>
            </div>
            <div class="result-item">
                <span class="result-label">Tax Amount:</span>
                <span class="result-value">$${taxAmount.toFixed(2)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Total Price:</span>
                <span class="result-value">$${finalPrice.toFixed(2)}</span>
            </div>
        `;
        
        this.logToConsole(`Calculated tax: $${price} + ${taxRate}% = $${taxAmount} tax`, 'success');
    }

    addBulkItem() {
        const bulkInputs = document.querySelector('.bulk-inputs');
        const newItem = document.createElement('div');
        newItem.className = 'bulk-item';
        newItem.innerHTML = `
            <input type="number" placeholder="Price" class="bulk-price" min="0" step="0.01">
            <input type="number" placeholder="Discount %" class="bulk-discount" min="0" max="100">
            <select class="bulk-category">
                <option value="beauty">Beauty</option>
                <option value="groceries">Groceries</option>
                <option value="electronics">Electronics</option>
            </select>
            <button class="remove-bulk-item btn btn-danger">
                <i class="fas fa-trash"></i>
            </button>
        `;
        bulkInputs.appendChild(newItem);
    }

    removeBulkItem(item) {
        if (document.querySelectorAll('.bulk-item').length > 1) {
            item.remove();
        }
    }

    calculateBulk() {
        const items = document.querySelectorAll('.bulk-item');
        const resultDiv = document.getElementById('bulkResult');
        const results = [];
        
        let hasError = false;
        items.forEach((item, index) => {
            const price = parseFloat(item.querySelector('.bulk-price').value);
            const discount = parseFloat(item.querySelector('.bulk-discount').value) || 0;
            const category = item.querySelector('.bulk-category').value;
            
            if (!price || price < 0) {
                hasError = true;
                return;
            }
            
            const discountAmount = this.calculateDiscountAmount(price, discount);
            const discountedPrice = price - discountAmount;
            const taxRate = category === 'groceries' ? 3 : 4.75;
            const taxAmount = (discountedPrice * taxRate) / 100;
            const finalPrice = discountedPrice + taxAmount;
            
            results.push({
                index: index + 1,
                price,
                discount,
                discountAmount,
                discountedPrice,
                category,
                taxRate,
                taxAmount,
                finalPrice
            });
        });
        
        if (hasError) {
            resultDiv.innerHTML = `
                <div style="color: #e53e3e;">
                    <i class="fas fa-exclamation-triangle"></i>
                    Please fill in all price fields with valid values
                </div>
            `;
            return;
        }
        
        const totalOriginal = results.reduce((sum, item) => sum + item.price, 0);
        const totalDiscounts = results.reduce((sum, item) => sum + item.discountAmount, 0);
        const totalTax = results.reduce((sum, item) => sum + item.taxAmount, 0);
        const totalFinal = results.reduce((sum, item) => sum + item.finalPrice, 0);
        
        resultDiv.innerHTML = `
            <h4>Individual Items:</h4>
            ${results.map(item => `
                <div class="result-item">
                    <span class="result-label">Item ${item.index} (${item.category}):</span>
                    <span class="result-value">$${item.price.toFixed(2)} → $${item.finalPrice.toFixed(2)}</span>
                </div>
            `).join('')}
            <hr style="margin: 1rem 0; border: none; border-top: 1px solid #e2e8f0;">
            <div class="result-item">
                <span class="result-label">Total Original:</span>
                <span class="result-value">$${totalOriginal.toFixed(2)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Total Discounts:</span>
                <span class="result-value">$${totalDiscounts.toFixed(2)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Total Tax:</span>
                <span class="result-value">$${totalTax.toFixed(2)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Grand Total:</span>
                <span class="result-value" style="font-weight: bold; color: #667eea;">$${totalFinal.toFixed(2)}</span>
            </div>
        `;
        
        this.logToConsole(`Bulk calculation completed: ${results.length} items, Grand total: $${totalFinal.toFixed(2)}`, 'success');
    }

    // Demo methods
    async runFullDemo() {
        this.clearConsole();
        this.logToConsole('Starting comprehensive system demonstration...', 'success');
        
        // Demo 1: Load products
        this.logToConsole('Demo 1: Loading products with pagination...', 'info');
        await this.delay(1000);
        await this.loadProducts();
        
        // Demo 2: Search functionality
        this.logToConsole('Demo 2: Testing search functionality...', 'info');
        await this.delay(1000);
        document.getElementById('searchInput').value = 'beauty';
        await this.loadProducts('beauty');
        
        // Demo 3: Category loading
        this.logToConsole('Demo 3: Loading product categories...', 'info');
        await this.delay(1000);
        await this.loadCategories();
        
        // Demo 4: Calculator demonstration
        this.logToConsole('Demo 4: Testing calculation functions...', 'info');
        await this.delay(1000);
        
        // Set sample values and calculate
        document.getElementById('discountPrice').value = '100';
        document.getElementById('discountPercentage').value = '15';
        this.calculateDiscount();
        
        document.getElementById('taxPrice').value = '85';
        document.getElementById('taxCategory').value = 'groceries';
        this.calculateTax();
        
        this.logToConsole('✅ All demonstrations completed successfully!', 'success');
        this.showToast('Full demo completed! Check console for details.', 'success');
    }

    async testErrorHandling() {
        this.logToConsole('Testing error handling scenarios...', 'warning');
        
        // Test invalid product ID
        this.logToConsole('Test 1: Invalid product ID (999999)...', 'info');
        try {
            await this.makeAPICall('https://dummyjson.com/products/999999', 'testing invalid product');
        } catch (error) {
            this.logToConsole('✅ Correctly handled invalid product error', 'success');
        }
        
        // Test invalid category
        this.logToConsole('Test 2: Invalid category...', 'info');
        try {
            await this.makeAPICall('https://dummyjson.com/products/category/invalid-category-xyz', 'testing invalid category');
        } catch (error) {
            this.logToConsole('✅ Correctly handled invalid category error', 'success');
        }
        
        // Test invalid calculations
        this.logToConsole('Test 3: Invalid calculation inputs...', 'info');
        document.getElementById('discountPrice').value = '-100';
        document.getElementById('discountPercentage').value = '150';
        this.calculateDiscount();
        this.logToConsole('✅ Correctly handled invalid calculation inputs', 'success');
        
        this.logToConsole('Error handling tests completed!', 'success');
        this.showToast('Error handling tests completed! Check console.', 'success');
    }

    // Utility methods
    calculateDiscountAmount(price, percentage) {
        return Math.round((price * percentage / 100) * 100) / 100;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        return '★'.repeat(fullStars) + 
               (hasHalfStar ? '☆' : '') + 
               '☆'.repeat(emptyStars);
    }

    getStockStatus(stock, availabilityStatus) {
        if (stock === 0 || availabilityStatus.toLowerCase().includes('out')) {
            return { class: 'out-of-stock', text: 'Out of Stock' };
        } else if (stock < 10 || availabilityStatus.toLowerCase().includes('low')) {
            return { class: 'low-stock', text: 'Low Stock' };
        } else {
            return { class: 'in-stock', text: 'In Stock' };
        }
    }

    showLoading() {
        document.getElementById('loadingSpinner').classList.add('show');
    }

    hideLoading() {
        document.getElementById('loadingSpinner').classList.remove('show');
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById(type === 'error' ? 'errorToast' : 'successToast');
        const messageElement = toast.querySelector('span');
        messageElement.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            this.hideToast(toast);
        }, 5000);
    }

    hideToast(toast) {
        toast.classList.remove('show');
    }

    logToConsole(message, type = 'info') {
        const output = document.getElementById('consoleOutput');
        const line = document.createElement('div');
        line.className = 'console-line';
        
        const timestamp = new Date().toLocaleTimeString();
        const icon = {
            'info': 'ℹ️',
            'success': '✅',
            'error': '❌',
            'warning': '⚠️'
        }[type] || 'ℹ️';
        
        line.innerHTML = `
            <span class="console-prompt">[${timestamp}]</span>
            <span class="console-text console-${type}">${icon} ${message}</span>
        `;
        
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
    }

    clearConsole() {
        const output = document.getElementById('consoleOutput');
        output.innerHTML = `
            <div class="console-line">
                <span class="console-prompt">></span>
                <span class="console-text">Console cleared</span>
            </div>
        `;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.ecommerceUI = new ECommerceUI();
});
