package com.ucak.hitit.controller;

import com.ucak.hitit.model.User;
import com.ucak.hitit.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {
        Optional<User> userOpt = userService.findByUsername(loginRequest.getUsername());
        if (userOpt.isPresent() && userService.checkPassword(userOpt.get(), loginRequest.getPassword())) {
            // JWT entegrasyonu burada olacak
            return ResponseEntity.ok("Login başarılı!");
        } else {
            return ResponseEntity.status(401).body("Kullanıcı adı veya şifre hatalı!");
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userService.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.status(409).body("Kullanıcı zaten var!");
        }
        userService.saveUser(user);
        return ResponseEntity.ok("Kullanıcı eklendi!");
    }

    @DeleteMapping("/delete/{username}")
    public ResponseEntity<?> deleteUser(@PathVariable String username) {
        Optional<User> userOpt = userService.findByUsername(username);
        if (userOpt.isPresent()) {
            userService.deleteUser(userOpt.get());
            return ResponseEntity.ok("Kullanıcı silindi!");
        }
        return ResponseEntity.status(404).body("Kullanıcı bulunamadı!");
    }
} 