package com.eventbooking.backend.controller;

import com.eventbooking.backend.dto.EventRevenueDTO;
import com.eventbooking.backend.repository.BookingRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/revenue")
@CrossOrigin
public class AdminRevenueController {

    private final BookingRepository bookingRepository;

    public AdminRevenueController(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // 🔹 TOTAL REVENUE (ADMIN DASHBOARD)
    @GetMapping("/total")
    public ResponseEntity<Double> totalRevenue() {
        Double revenue = bookingRepository.getTotalRevenue();
        return ResponseEntity.ok(revenue);
    }

    // 🔹 EVENT-WISE REVENUE (ADMIN DASHBOARD CHARTS)
    @GetMapping("/events")
    public ResponseEntity<List<EventRevenueDTO>> revenueByEvent() {
        List<EventRevenueDTO> data = bookingRepository.getRevenueByEvent();
        return ResponseEntity.ok(data);
    }
}
