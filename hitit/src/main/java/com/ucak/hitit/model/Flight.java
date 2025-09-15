package com.ucak.hitit.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "flight")
public class Flight {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "from_port")
    private String fromPort;

    @Column(name = "to_port")
    private String toPort;

    @Column(name = "flight_no")
    private String flightNo;

    @Column(name = "date")
    private String date;

    @Column(name = "cabin")
    private String cabin;

    @Column(name = "price")
    private java.math.BigDecimal price;

    // Getter ve Setterlar
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFromPort() { return fromPort; }
    public void setFromPort(String fromPort) { this.fromPort = fromPort; }
    public String getToPort() { return toPort; }
    public void setToPort(String toPort) { this.toPort = toPort; }
    public String getFlightNo() { return flightNo; }
    public void setFlightNo(String flightNo) { this.flightNo = flightNo; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getCabin() { return cabin; }
    public void setCabin(String cabin) { this.cabin = cabin; }
    public java.math.BigDecimal getPrice() { return price; }
    public void setPrice(java.math.BigDecimal price) { this.price = price; }
} 