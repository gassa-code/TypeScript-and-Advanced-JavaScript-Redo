import { ErrorType } from './types.js';
/**
 * Custom error class for handling different types of application errors
 */
export class AppError extends Error {
    type;
    statusCode;
    originalError;
    constructor(message, type, statusCode, originalError) {
        super(message);
        this.name = 'AppError';
        this.type = type;
        this.statusCode = statusCode;
        this.originalError = originalError;
        // Maintains proper stack trace for where our error was thrown
        Error.captureStackTrace(this, AppError);
    }
}
/**
 * Handles network-related errors
 * @param error - The original error
 * @param context - Additional context about the error
 * @returns AppError instance
 */
export function handleNetworkError(error, context) {
    const message = context
        ? `Network error in ${context}: ${error.message}`
        : `Network error: ${error.message}`;
    return new AppError(message, ErrorType.NETWORK_ERROR, undefined, error);
}
/**
 * Handles API response errors
 * @param statusCode - HTTP status code
 * @param message - Error message
 * @param context - Additional context
 * @returns AppError instance
 */
export function handleAPIError(statusCode, message, context) {
    const errorMessage = context
        ? `API error in ${context}: ${message}`
        : `API error: ${message}`;
    return new AppError(errorMessage, ErrorType.API_ERROR, statusCode);
}
/**
 * Handles product not found errors
 * @param productId - The ID of the product that was not found
 * @returns AppError instance
 */
export function handleProductNotFound(productId) {
    return new AppError(`Product with ID ${productId} not found`, ErrorType.PRODUCT_NOT_FOUND, 404);
}
/**
 * Handles invalid category errors
 * @param category - The invalid category name
 * @returns AppError instance
 */
export function handleInvalidCategory(category) {
    return new AppError(`Invalid category: ${category}`, ErrorType.INVALID_CATEGORY, 400);
}
/**
 * Handles calculation errors
 * @param operation - The calculation operation that failed
 * @param details - Additional details about the error
 * @returns AppError instance
 */
export function handleCalculationError(operation, details) {
    const message = details
        ? `Calculation error in ${operation}: ${details}`
        : `Calculation error in ${operation}`;
    return new AppError(message, ErrorType.CALCULATION_ERROR);
}
/**
 * Safely handles and logs errors
 * @param error - The error to handle
 * @param context - Context where the error occurred
 */
export function logError(error, context) {
    const timestamp = new Date().toISOString();
    const contextInfo = context ? ` [${context}]` : '';
    if (error instanceof AppError) {
        console.error(`${timestamp}${contextInfo} AppError [${error.type}]:`, error.message);
        if (error.statusCode) {
            console.error(`Status Code: ${error.statusCode}`);
        }
        if (error.originalError) {
            console.error('Original Error:', error.originalError.message);
        }
    }
    else if (error instanceof Error) {
        console.error(`${timestamp}${contextInfo} Error:`, error.message);
        console.error('Stack:', error.stack);
    }
    else {
        console.error(`${timestamp}${contextInfo} Unknown error:`, error);
    }
}
/**
 * Checks if an error is a specific type of AppError
 * @param error - The error to check
 * @param type - The error type to check for
 * @returns boolean indicating if the error matches the type
 */
export function isErrorOfType(error, type) {
    return error instanceof AppError && error.type === type;
}
//# sourceMappingURL=errorHandler.js.map