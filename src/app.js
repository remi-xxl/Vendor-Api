import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoute from './routes/auth.routes.js';
import vendorRoutes from './routes/vendor.routes.js'
import productRoutes from './routes/product.routes.js'
import orderRoutes from './routes/order.routes.js'
import { authenticate } from './middlewares/auth.middleware.js';
import { globalErrorHandler } from './middlewares/error.middleware.js';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.js';
import { logger } from './config/logger.js';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from "cookie-parser";
import { serverAdapter } from './queues/bullBoard.js';


dotenv.config();

const app = express();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        mesaage: "Too many requests, please try again later"
    },
    standardHeaders: true,
    legacyHeaders: false,
})
app.use(helmet())
app.use(cors({
    origin: ["http://localhost:3000"],
    credentials: true
}));
app.use(express.json());
app.use(cookieParser())
app.use(limiter)


app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use("/admin/queues", serverAdapter.getRouter());



app.use("/api/auth", authRoute)
app.use("/api/vendor", vendorRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes)



app.use(globalErrorHandler)
app.use((req,res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
})



app.get('/', (req,res) => {
    res.send('VendorHub API is running')
});

app.get("/api/profile", authenticate, (req,res) => {
    res.json({
        message: "Protected route",
        user: req.user,
    })
})


export default app;