package com.ucak.hitit.repository;

import com.ucak.hitit.model.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PassengerRepository extends JpaRepository<Passenger, Long> {
} 