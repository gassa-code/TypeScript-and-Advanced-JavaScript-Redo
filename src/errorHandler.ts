import { ErrorType } from './types.js';


export class AppError extends Error {
  public readonly type: ErrorType;
  public readonly statusCode: number | undefined;
  public readonly originalError: Error | undefined;

  constructor(
    message: string,
    type: ErrorType,
    statusCode?: number,
    originalError?: Error
  ) {
    super(message);
    this.name = 'AppError';
    this.type = type;
    this.statusCode = statusCode;
    this.originalError = originalError;

    Error.captureStackTrace(this, AppError);
  }
}


export function handleNetworkError(error: Error, context?: string): AppError {
  const message = context 
    ? `Network error in ${context}: ${error.message}`
    : `Network error: ${error.message}`;
  
  return new AppError(message, ErrorType.NETWORK_ERROR, undefined, error);
}


export function handleAPIError(statusCode: number, message: string, context?: string): AppError {
  const errorMessage = context 
    ? `API error in ${context}: ${message}`
    : `API error: ${message}`;
  
  return new AppError(errorMessage, ErrorType.API_ERROR, statusCode);
}


export function handleProductNotFound(productId: number): AppError {
  return new AppError(
    `Product with ID ${productId} not found`,
    ErrorType.PRODUCT_NOT_FOUND,
    404
  );
}


export function handleInvalidCategory(category: string): AppError {
  return new AppError(
    `Invalid category: ${category}`,
    ErrorType.INVALID_CATEGORY,
    400
  );
}


export function handleCalculationError(operation: string, details?: string): AppError {
  const message = details 
    ? `Calculation error in ${operation}: ${details}`
    : `Calculation error in ${operation}`;
  
  return new AppError(message, ErrorType.CALCULATION_ERROR);
}


export function logError(error: unknown, context?: string): void {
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
  } else if (error instanceof Error) {
    console.error(`${timestamp}${contextInfo} Error:`, error.message);
    console.error('Stack:', error.stack);
  } else {
    console.error(`${timestamp}${contextInfo} Unknown error:`, error);
  }
}


export function isErrorOfType(error: unknown, type: ErrorType): boolean {
  return error instanceof AppError && error.type === type;
}
