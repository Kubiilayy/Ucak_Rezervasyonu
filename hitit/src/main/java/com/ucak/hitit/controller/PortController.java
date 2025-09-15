package com.ucak.hitit.controller;

import com.ucak.hitit.model.Port;
import com.ucak.hitit.repository.PortRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/ports")
public class PortController {
    @Autowired
    private PortRepository portRepository;

    @GetMapping
    public List<Port> getAllPorts() {
        return portRepository.findAll();
    }
} 