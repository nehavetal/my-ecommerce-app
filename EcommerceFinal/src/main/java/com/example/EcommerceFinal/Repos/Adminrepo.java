package com.example.EcommerceFinal.Repos;

import com.example.EcommerceFinal.entities.Admin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface Adminrepo extends JpaRepository<Admin, Long> {
    Admin findByEmail(String email);
}

//Extends CrudRepository and provides additional methods specific to JPA, like support for pagination, sorting, and batch operations.