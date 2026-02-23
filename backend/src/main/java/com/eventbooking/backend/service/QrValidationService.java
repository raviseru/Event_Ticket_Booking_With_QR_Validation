package com.eventbooking.backend.service;

import com.eventbooking.backend.model.Booking;
import com.eventbooking.backend.model.TicketStatus;
import com.eventbooking.backend.repository.BookingRepository;
import org.springframework.stereotype.Service;

@Service
public class QrValidationService {

    private final BookingRepository bookingRepository;

    public QrValidationService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // 📸 QR VALIDATION (FROM MOBILE CAMERA)
    public String validateQr(String qrText) {

        Booking booking = bookingRepository
                .findByQrText(qrText)
                .orElseThrow(() -> new RuntimeException("❌ Invalid QR Code"));

        // ❌ Ticket already used
        if (booking.getStatus() == TicketStatus.USED) {
            return "⚠️ Ticket already used";
        }

        // ✅ Mark ticket as USED
        booking.setStatus(TicketStatus.USED);
        bookingRepository.save(booking);

        return "✅ Entry allowed for " + booking.getUserName();
    }
}
