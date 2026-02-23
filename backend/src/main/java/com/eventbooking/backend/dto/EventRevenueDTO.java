package com.eventbooking.backend.dto;

public class EventRevenueDTO {

    private String eventName;
    private Long ticketsSold;
    private Double revenue;

    public EventRevenueDTO(String eventName, Long ticketsSold, Double revenue) {
        this.eventName = eventName;
        this.ticketsSold = ticketsSold;
        this.revenue = revenue;
    }

    public String getEventName() { return eventName; }
    public Long getTicketsSold() { return ticketsSold; }
    public Double getRevenue() { return revenue; }
}
