package com.eventbooking.backend.controller;

import com.eventbooking.backend.dto.EventRequestDTO;
import com.eventbooking.backend.model.Event;
import com.eventbooking.backend.service.EventService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
@CrossOrigin
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    // 👑 ADMIN ONLY – CREATE EVENT
    @PostMapping
    public ResponseEntity<Event> createEvent(
            @RequestBody EventRequestDTO dto
    ) {
        Event event = eventService.createEvent(dto);
        return ResponseEntity.ok(event);
    }

    // 🌍 PUBLIC – GET ALL EVENTS
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {
        return ResponseEntity.ok(eventService.getAllEvents());
    }

    // 👑 ADMIN ONLY – UPDATE EVENT
    @PutMapping("/{eventId}")
    public ResponseEntity<Event> updateEvent(
            @PathVariable Long eventId,
            @RequestBody EventRequestDTO dto
    ) {
        Event updatedEvent = eventService.updateEvent(eventId, dto);
        return ResponseEntity.ok(updatedEvent);
    }

    // 👑 ADMIN ONLY – DELETE EVENT
    @DeleteMapping("/{eventId}")
    public ResponseEntity<String> deleteEvent(
            @PathVariable Long eventId
    ) {
        eventService.deleteEvent(eventId);
        return ResponseEntity.ok("Event deleted successfully");
    }

    // 👑 ADMIN ONLY – EVENTS CREATED BY ADMIN
    @GetMapping("/admin/{adminId}")
    public ResponseEntity<List<Event>> getEventsByAdmin(
            @PathVariable Long adminId
    ) {
        return ResponseEntity.ok(eventService.getEventsByAdmin(adminId));
    }
}
