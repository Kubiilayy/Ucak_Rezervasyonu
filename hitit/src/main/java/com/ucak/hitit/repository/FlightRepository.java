package com.ucak.hitit.repository;

import com.ucak.hitit.model.Flight;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface FlightRepository extends JpaRepository<Flight, Long> {
    List<Flight> findByFromPortAndToPortAndDate(String fromPort, String toPort, String date);
} 