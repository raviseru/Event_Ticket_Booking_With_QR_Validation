package com.eventbooking.backend.repository;

import com.eventbooking.backend.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {

    List<Event> findByAdminId(Long adminId);
}
