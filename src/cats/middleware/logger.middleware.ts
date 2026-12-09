import type { Request, Response, NextFunction } from 'express';

export function logger(req: Request, res: Response, next: NextFunction) {
  const reqBody = req.body ? JSON.stringify(req.body) : '{}';
  console.log(`[${req.method}] ${req.originalUrl} - Request: ${reqBody}`);

  res.on('finish', () => {
    console.log(`[${req.method}] ${req.originalUrl} - Response Status: ${res.statusCode}`);
  });

  next();
}
