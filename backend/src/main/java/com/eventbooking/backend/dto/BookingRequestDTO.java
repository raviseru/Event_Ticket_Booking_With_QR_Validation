package com.eventbooking.backend.dto;

public class BookingRequestDTO {

    // ✅ REQUIRED (for booking history & user dashboard)
    private Long userId;

    private Long eventId;
    private String userName;
    private String userEmail;
    private int tickets;

    // ---------- GETTERS & SETTERS ----------

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public int getTickets() {
        return tickets;
    }

    public void setTickets(int tickets) {
        this.tickets = tickets;
    }
}
