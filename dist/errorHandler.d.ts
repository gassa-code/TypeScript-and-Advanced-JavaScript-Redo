import { ErrorType } from './types.js';
/**
 * Custom error class for handling different types of application errors
 */
export declare class AppError extends Error {
    readonly type: ErrorType;
    readonly statusCode: number | undefined;
    readonly originalError: Error | undefined;
    constructor(message: string, type: ErrorType, statusCode?: number, originalError?: Error);
}
/**
 * Handles network-related errors
 * @param error - The original error
 * @param context - Additional context about the error
 * @returns AppError instance
 */
export declare function handleNetworkError(error: Error, context?: string): AppError;
/**
 * Handles API response errors
 * @param statusCode - HTTP status code
 * @param message - Error message
 * @param context - Additional context
 * @returns AppError instance
 */
export declare function handleAPIError(statusCode: number, message: string, context?: string): AppError;
/**
 * Handles product not found errors
 * @param productId - The ID of the product that was not found
 * @returns AppError instance
 */
export declare function handleProductNotFound(productId: number): AppError;
/**
 * Handles invalid category errors
 * @param category - The invalid category name
 * @returns AppError instance
 */
export declare function handleInvalidCategory(category: string): AppError;
/**
 * Handles calculation errors
 * @param operation - The calculation operation that failed
 * @param details - Additional details about the error
 * @returns AppError instance
 */
export declare function handleCalculationError(operation: string, details?: string): AppError;
/**
 * Safely handles and logs errors
 * @param error - The error to handle
 * @param context - Context where the error occurred
 */
export declare function logError(error: unknown, context?: string): void;
/**
 * Checks if an error is a specific type of AppError
 * @param error - The error to check
 * @param type - The error type to check for
 * @returns boolean indicating if the error matches the type
 */
export declare function isErrorOfType(error: unknown, type: ErrorType): boolean;
//# sourceMappingURL=errorHandler.d.ts.map