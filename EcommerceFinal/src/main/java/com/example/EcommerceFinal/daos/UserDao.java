package com.example.EcommerceFinal.daos;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.EcommerceFinal.Repos.UserRepo;
import com.example.EcommerceFinal.Services.UserSer;
import com.example.EcommerceFinal.entities.User;

import jakarta.validation.Valid;
import java.util.List;

@Service
public class UserDao implements UserSer {

    @Autowired
    private UserRepo urepo;

    @Override
    public User ckUser(String email) {
        if (email == null || email.isBlank()) return null;
        return urepo.findByEmail(email);
    }

    @Override
    public void saveUserData(@Valid User u) {
        if (u != null) {
            urepo.save(u);
        }
    }

    @Override
    public User get(String email) {
        if (email == null || email.isBlank()) return null;
        return urepo.findByEmail(email);
    }

    @Override
    public List<User> getAllUsers() {
        return urepo.findAll();
    }

    @Override
    public User getUserById(Long id) {
        if (id == null) return null;
        return urepo.findById(id).orElse(null);
    }

    @Override
    public void saveUser(User u) {
        if (u != null) {
            urepo.save(u);
        }
    }

    @Override
    public boolean deleteUser(Long id) {
        if (id == null) return false;
        if (urepo.existsById(id)) {
            urepo.deleteById(id);
            return true;
        }
        return false;
    }
}
