package com.eventbooking.backend.service;

import com.eventbooking.backend.dto.BookingRequestDTO;
import com.eventbooking.backend.model.Booking;
import com.eventbooking.backend.model.Event;
import com.eventbooking.backend.model.TicketStatus;
import com.eventbooking.backend.repository.BookingRepository;
import com.eventbooking.backend.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;

    // ✅ CONSTRUCTOR INJECTION
    public BookingService(
            BookingRepository bookingRepository,
            EventRepository eventRepository
    ) {
        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
    }

    // 🎟️ BOOK TICKET (USER)
    public Booking bookTicket(BookingRequestDTO dto) {

        Event event = eventRepository.findById(dto.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found"));

        if (event.getAvailableSeats() < dto.getTickets()) {
            throw new RuntimeException("Not enough seats available");
        }

        // 🔽 Reduce available seats
        event.setAvailableSeats(
                event.getAvailableSeats() - dto.getTickets()
        );

        // 💰 PRICE CALCULATION
        double totalAmount = dto.getTickets() * event.getPrice();

        // 🔐 QR TEXT (SCANNED BY ADMIN)
        String qrText =
                "BOOKING-" + System.currentTimeMillis() +
                "|EVENT-" + event.getId() +
                "|EMAIL-" + dto.getUserEmail();

        Booking booking = new Booking();
        booking.setUserId(dto.getUserId());                 // ✅ REQUIRED
        booking.setUserName(dto.getUserName());
        booking.setUserEmail(dto.getUserEmail());
        booking.setTickets(dto.getTickets());
        booking.setTotalAmount(totalAmount);
        booking.setQrText(qrText);
        booking.setStatus(TicketStatus.ACTIVE);             // ✅ ENUM
        booking.setEvent(event);
        booking.setBookingTime(LocalDateTime.now());

        // 💾 SAVE BOTH
        eventRepository.save(event);
        return bookingRepository.save(booking);
    }

    // ❌ CANCEL BOOKING (USER)
    public void cancelBooking(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() == TicketStatus.USED) {
            throw new RuntimeException("Cannot cancel: ticket already used");
        }

        Event event = booking.getEvent();

        // 🔄 Restore seats
        event.setAvailableSeats(
                event.getAvailableSeats() + booking.getTickets()
        );

        eventRepository.save(event);
        bookingRepository.delete(booking);
    }

    // 📜 USER BOOKING HISTORY (FIXES YOUR ERROR)
    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }
}
