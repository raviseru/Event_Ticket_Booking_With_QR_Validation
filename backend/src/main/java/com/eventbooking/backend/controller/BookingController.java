package com.eventbooking.backend.controller;

import com.eventbooking.backend.dto.BookingRequestDTO;
import com.eventbooking.backend.model.Booking;
import com.eventbooking.backend.service.BookingService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    // 🎟️ BOOK TICKET (USER ONLY)
    @PostMapping
    public ResponseEntity<Booking> bookTicket(
            @RequestBody BookingRequestDTO request
    ) {
        Booking booking = bookingService.bookTicket(request);
        return ResponseEntity.ok(booking);
    }

    // ❌ CANCEL BOOKING (USER)
    @DeleteMapping("/{bookingId}")
    public ResponseEntity<String> cancelBooking(
            @PathVariable Long bookingId
    ) {
        bookingService.cancelBooking(bookingId);
        return ResponseEntity.ok("Booking cancelled successfully");
    }

    // 📜 USER BOOKING HISTORY (USER DASHBOARD)
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Booking>> getBookingsByUser(
            @PathVariable Long userId
    ) {
        List<Booking> bookings = bookingService.getBookingsByUser(userId);
        return ResponseEntity.ok(bookings);
    }

    // 🧪 TEST ENDPOINT (DEBUG / HEALTH CHECK)
    @GetMapping("/test")
    public ResponseEntity<String> testBookingAccess() {
        return ResponseEntity.ok("BOOKING CONTROLLER ACCESS GRANTED");
    }
}
