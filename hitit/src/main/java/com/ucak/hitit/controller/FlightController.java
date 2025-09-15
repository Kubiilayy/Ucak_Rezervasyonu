package com.ucak.hitit.controller;

import com.ucak.hitit.model.Flight;
import com.ucak.hitit.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/flights")
public class FlightController {
    @Autowired
    private FlightRepository flightRepository;

    @GetMapping("/search")
    public List<Flight> searchFlights(
            @RequestParam String departurePortCode,
            @RequestParam String arrivalPortCode,
            @RequestParam String departureDate
    ) {
        return flightRepository.findByFromPortAndToPortAndDate(
                departurePortCode, arrivalPortCode, departureDate
        );
    }
} 