package com.example.EcommerceFinal.entities;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
public class Order {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(nullable = false)
	private String userEmail;

	@Column(nullable = false)
	private double total;

	@Column(nullable = false, columnDefinition = "TEXT")
	private String cart; // stored as JSON string

	@Column(nullable = false)
	private String paymentMethod;

	@Column(nullable = false, columnDefinition = "TEXT")
	private String paymentDetails; 

	@Column(nullable = false)
	private LocalDateTime orderDate;

	@PrePersist // perform opretion before entity store
	protected void onCreate() {
		this.orderDate = LocalDateTime.now();
	}
	@Transient
	private Object cartObj;

	@Transient // not store in DB
	private Object paymentDetailsObj;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getUserEmail() {
		return userEmail;
	}

	public void setUserEmail(String userEmail) {
		this.userEmail = userEmail;
	}

	public double getTotal() {
		return total;
	}

	public void setTotal(double total) {
		this.total = total;
	}

	public String getCart() {
		return cart;
	}

	public void setCart(String cart) {
		this.cart = cart;
	}

	public Object getCartObj() {
		return cartObj;
	}

	public void setCartObj(Object cartObj) {
		this.cartObj = cartObj;
	}

	public String getPaymentMethod() {
		return paymentMethod;
	}

	public void setPaymentMethod(String paymentMethod) {
		this.paymentMethod = paymentMethod;
	}

	public String getPaymentDetails() {
		return paymentDetails;
	}

	public void setPaymentDetails(String paymentDetails) {
		this.paymentDetails = paymentDetails;
	}

	public Object getPaymentDetailsObj() {
		return paymentDetailsObj;
	}

	public void setPaymentDetailsObj(Object paymentDetailsObj) {
		this.paymentDetailsObj = paymentDetailsObj;
	}

	public LocalDateTime getOrderDate() {
		return orderDate;
	}

	public void setOrderDate(LocalDateTime orderDate) {
		this.orderDate = orderDate;
	}
}
