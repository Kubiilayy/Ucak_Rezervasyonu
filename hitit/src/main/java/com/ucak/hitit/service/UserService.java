package com.ucak.hitit.service;

import com.ucak.hitit.model.User;
import com.ucak.hitit.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    public Optional<User> findByUsername(String username) {
        System.out.println("Aranan kullanıcı adı: '" + username + "'");
        return userRepository.findByUsername(username);
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }

    public boolean checkPassword(User user, String rawPassword) {
        return user.getPassword().equals(rawPassword); // Doğrudan karşılaştırma
    }

    public void deleteUser(User user) {
        userRepository.delete(user);
    }
} 