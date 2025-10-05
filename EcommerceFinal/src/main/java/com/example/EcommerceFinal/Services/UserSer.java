package com.example.EcommerceFinal.Services;

import com.example.EcommerceFinal.entities.User;
import jakarta.validation.Valid;
import java.util.List;

public interface UserSer {
    User ckUser(String email);
    void saveUserData(@Valid User u);
    User get(String email);
    List<User> getAllUsers();
    User getUserById(Long id);
    void saveUser(User u);
    boolean deleteUser(Long id);
}
