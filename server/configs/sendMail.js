import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  service: "gmail",
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.USER,
    pass: process.env.APP_PASSWORD,
  },
});


export const sendMail = async (mailOptions) =>{
  try{
    await transporter.sendMail(mailOptions)
    console.log("successfully send the email");
  }catch(error){
    console.log(error);
  }
}

export const htmlForEmail= (status,booking) => {
  
  return `
                <!DOCTYPE html>
                <html>
                <head>
                <meta charset="UTF-8" />
                <title>Booking Status Update</title>
                <style>
                    body {
                    margin: 0;
                    padding: 0;
                    background-color: #f4f6f8;
                    font-family: Arial, sans-serif;
                    }
                    .container {
                    max-width: 600px;
                    margin: 30px auto;
                    background: #ffffff;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                    }
                    .header {
                    background: ${status === "confirmed" ? "#28a745" : "#dc3545"};
                    color: #ffffff;
                    padding: 20px;
                    text-align: center;
                    }
                    .content {
                    padding: 30px;
                    color: #333333;
                    line-height: 1.6;
                    }
                    .status {
                    font-size: 18px;
                    font-weight: bold;
                    margin: 15px 0;
                    color: ${status === "confirmed" ? "#28a745" : "#dc3545"};
                    }
                    .details {
                    background: #f8f9fa;
                    padding: 15px;
                    border-radius: 6px;
                    margin-top: 20px;
                    }
                    .details p {
                    margin: 6px 0;
                    }
                    .button {
                    display: inline-block;
                    margin-top: 25px;
                    padding: 12px 22px;
                    background: #0d6efd;
                    color: #ffffff;
                    text-decoration: none;
                    border-radius: 5px;
                    font-weight: bold;
                    }
                    .footer {
                    background: #f1f1f1;
                    padding: 15px;
                    text-align: center;
                    font-size: 12px;
                    color: #666;
                    }
                </style>
                </head>

                <body>
                <div class="container">
                    <div class="header">
                    <h1>DriveHub</h1>
                    </div>

                    <div class="content">
                    <p>Hello <b>${booking.user.name}</b>,</p>

                    <p>
                        ${
                        status === "confirmed"
                            ? "Great news! Your booking has been successfully confirmed."
                            : "We regret to inform you that your booking has been cancelled."
                        }
                    </p>

                    <p class="status">
                        Status: ${status.toUpperCase()}
                    </p>

                    <div class="details">
                        <p><b>Car:</b> ${booking.car.brand} ${booking.car.model}</p>
                        <p><b>Pickup Date:</b> ${new Date(booking.pickupDate).toDateString()}</p>
                        <p><b>Return Date:</b> ${new Date(booking.returnDate).toDateString()}</p>
                        <p><b>Total Price:</b> $${booking.price}</p>
                    </div>

                    <a href="http://localhost:5173/my-bookings" class="button">
                        View My Booking
                    </a>
                    </div>

                    <div class="footer">
                    <p>© ${new Date().getFullYear()} DriveHub. All rights reserved.</p>
                    <p>This is an automated message. Please do not reply.</p>
                    </div>
                </div>
                </body>
                </html>
            `
                      }


