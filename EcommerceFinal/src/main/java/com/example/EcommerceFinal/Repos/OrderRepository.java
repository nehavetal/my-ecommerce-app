package com.example.EcommerceFinal.Repos;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.EcommerceFinal.entities.Order;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
}
