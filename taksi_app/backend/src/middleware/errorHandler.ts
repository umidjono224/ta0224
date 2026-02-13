import { Request, Response, NextFunction } from 'express';
import { Logger } from 'winston';

/**
 * Error handler middleware
 * Barcha xatolarni qaytaradi
 */
export function errorHandler(logger: Logger) {
  return (err: any, req: Request, res: Response, next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || 'Ichki server xatosi';
    
    // Logga yozish
    logger.error({
      status,
      message,
      path: req.path,
      method: req.method,
      body: req.body,
      stack: err.stack
    });

    // Javob
    res.status(status).json({
      success: false,
      xato: message,
      status,
      timestamp: new Date().toISOString()
    });
  };
}

/**
 * Xatolarni catch qilish
 */
export const catchAsync = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
