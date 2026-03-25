# Event Ticket Booking System with QR Validation

A fully functional, full-stack Event Booking and Ticketing platform built using the MERN stack (MongoDB, Express, React, Node.js). It comes complete with role-based authentication, seat maps, automated ticketing emails, background cleanup tasks, and a robust QR Code validation engine.

## 🌟 Key Features

### User Experience
*   **Authentication & Profiles:** Secure registration and login flows using JWT.
*   **Event Discovery:** Browse available events, venue locations, and dates.
*   **Interactive Booking:** Book multiple tickets and choose specific seats. The system prevents double-booking of any selected seat in real-time.
*   **Integrated Payments:** Razorpay integration allowing seamless, secure online payments for tickets.
*   **Booking Management:** Dedicated dashboard so users can view valid/past tickets and conveniently cancel bookings online.

### Ticketing & QR Automation
*   **Automated Email Confirmations:** Uses Nodemailer to instantly dispatch HTML-styled Welcome emails upon signup, and fully-featured confirmation emails after any successful booking.
*   **Dynamic QR Code Generation:** Booking receipts include a dynamically generated URL-encoded QR Image holding the ticket's secure cryptographic payload directly embedded within the email!
*   **QR Scanner:** Dedicated in-app scanner for administrators to reliably scan people at the gate. Validates mathematical signatures and strictly blocks counterfeit, cancelled, or duplicate-used entries.

### Admin Dashboard & Analytics
*   **Event Creation:** Upload base64 or linked images, set maximum ticket availability limits, pricing, and timing.
*   **Analytics Engine:** Accurately calculates true monetary revenue, sold ratio, and total admissions completely excluding any legally cancelled/invalid tickets.
*   **Background Maintenance:** A fully integrated `node-cron` scheduled task strictly runs every midnight to clean up, purge, and archive expired tickets automatically.

## 🛠️ Technology Stack
*   **Frontend:** React, Vite, Tailwind CSS, Lucide Icons, Axios.
*   **Backend:** Node.js, Express.js.
*   **Database:** MongoDB, Mongoose ORM.
*   **Security & Utils:** JSONWebToken (JWT), Bcrypt, Nodemailer, Node-Cron, QRCode.

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js and MongoDB installed on your system.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/Event_Ticket_Booking_With_QR_Validation.git
   ```

2. **Install Backend Dependencies:**
   Navigate into the `server` directory and install the packages:
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies:**
   Navigate into the `client` directory and install the packages:
   ```bash
   cd ../client
   npm install
   ```

### Environment Variables

You must create a `.env` file within your `server` directory using the following format:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smarttixDB
JWT_SECRET=supersecretjwtkey_replace_in_production
EMAIL_USER=raviseru925@gmail.com
EMAIL_PASS=jwdm hwdq foll ptwf
```

### Running the Application

1. **Start the Express backend server:**
   ```bash
   cd server
   npm run start
   ```

2. **Start the React frontend development environment:**
   Open a new terminal session.
   ```bash
   cd client
   npm run dev
   ```

3. **Access the application:**
   The frontend will typically run at `http://localhost:5173`. Your backend will be accessible at `http://localhost:5000`.

## 📜 License
This project is open-source and available for all developers trying to explore standard MERN stack patterns, payment integration, and physical-world validations!
