package com.eventbooking.backend.service;

import com.eventbooking.backend.dto.EventRequestDTO;
import com.eventbooking.backend.model.Event;
import com.eventbooking.backend.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    // 👑 ADMIN – CREATE EVENT
    public Event createEvent(EventRequestDTO dto) {

        Event event = new Event();
        event.setName(dto.getName());
        event.setLocation(dto.getLocation());
        event.setTotalSeats(dto.getTotalSeats());
        event.setAvailableSeats(dto.getTotalSeats());
        event.setPrice(dto.getPrice());

        return eventRepository.save(event);
    }

    // 🌍 PUBLIC – GET ALL EVENTS
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    // 👑 ADMIN – UPDATE EVENT
    public Event updateEvent(Long eventId, EventRequestDTO dto) {

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        event.setName(dto.getName());
        event.setLocation(dto.getLocation());
        event.setTotalSeats(dto.getTotalSeats());
        event.setAvailableSeats(dto.getTotalSeats());
        event.setPrice(dto.getPrice());

        return eventRepository.save(event);
    }

    // 👑 ADMIN – DELETE EVENT
    public void deleteEvent(Long eventId) {

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        eventRepository.delete(event);
    }

    // 👑 ADMIN – GET EVENTS CREATED BY ADMIN
    public List<Event> getEventsByAdmin(Long adminId) {
        return eventRepository.findByAdminId(adminId);
    }
}
