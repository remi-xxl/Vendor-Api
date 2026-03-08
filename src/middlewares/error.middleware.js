import { ZodError } from "zod";
import { logger } from "../config/logger.js";

export const globalErrorHandler = (err, req,res, next) => {
  logger.error(err.message, { stack: err.stack})

    if(err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            message: 'Validatation failed',
             error: err.issues.map((e) => ({
                field: e.path.join("."),
                message: e.message,
             })),
        });
    }
   
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || " Internal Server Error"
    });
};