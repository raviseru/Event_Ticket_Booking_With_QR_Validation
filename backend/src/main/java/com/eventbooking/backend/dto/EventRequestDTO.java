package com.eventbooking.backend.dto;

public class EventRequestDTO {

    private String name;
    private String location;
    private int totalSeats;
    private double price;

    public String getName() {
        return name;
    }

    public String getLocation() {
        return location;
    }

    public int getTotalSeats() {
        return totalSeats;
    }

    public double getPrice() {
        return price;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setTotalSeats(int totalSeats) {
        this.totalSeats = totalSeats;
    }

    public void setPrice(double price) {
        this.price = price;
    }
}
