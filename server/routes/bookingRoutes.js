import express from "express";
import { checkAvailabilityOfCar, createBooking } from "../controllers/bookingController.js";
import { protect } from "../middleware/auth.js";
const bookingRouter = express.Router();

bookingRouter.post('/check-availability', checkAvailabilityOfCar)
bookingRouter.post('/create', protect, createBooking)


export default bookingRouter;