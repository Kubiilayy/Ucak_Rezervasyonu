package com.ucak.hitit.controller;

import com.ucak.hitit.model.Reservation;
import com.ucak.hitit.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Optional;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {
    @Autowired
    private ReservationRepository reservationRepository;

    @PostMapping
    public Reservation createReservation(@RequestBody Reservation reservation) {
        reservation.setStatus("TICKETED");
        if (reservation.getPassengers() != null) {
            for (var p : reservation.getPassengers()) {
                p.setReservation(reservation);
            }
        }
        return reservationRepository.save(reservation);
    }

    @PutMapping("/cancel/{pnr}")
    public Reservation cancelReservation(@PathVariable String pnr) {
        Optional<Reservation> opt = reservationRepository.findByPnr(pnr);
        if (opt.isPresent()) {
            Reservation res = opt.get();
            res.setStatus("CANCELED");
            return reservationRepository.save(res);
        }
        throw new RuntimeException("Reservation not found");
    }

    @GetMapping("/pnr/{pnr}")
    public ResponseEntity<Reservation> getByPnr(@PathVariable String pnr) {
        Optional<Reservation> res = reservationRepository.findByPnr(pnr);
        return res.map(ResponseEntity::ok)
                  .orElseGet(() -> ResponseEntity.notFound().build());
    }
} 