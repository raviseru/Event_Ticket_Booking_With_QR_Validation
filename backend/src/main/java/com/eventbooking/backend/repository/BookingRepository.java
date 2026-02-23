package com.eventbooking.backend.repository;

import com.eventbooking.backend.model.Booking;
import com.eventbooking.backend.dto.EventRevenueDTO;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    // 🔹 QR VALIDATION
    Optional<Booking> findByQrText(String qrText);

    // 🔹 USER BOOKING HISTORY (USER DASHBOARD)
    List<Booking> findByUserId(Long userId);

    // 🔹 TOTAL REVENUE (ADMIN DASHBOARD)
    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM Booking b")
    Double getTotalRevenue();

    // 🔹 EVENT-WISE REVENUE (ADMIN DASHBOARD)
    @Query("""
        SELECT new com.eventbooking.backend.dto.EventRevenueDTO(
            b.event.name,
            SUM(b.tickets),
            SUM(b.totalAmount)
        )
        FROM Booking b
        GROUP BY b.event.name
    """)
    List<EventRevenueDTO> getRevenueByEvent();
}
