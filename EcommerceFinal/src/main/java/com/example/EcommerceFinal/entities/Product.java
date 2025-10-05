package com.example.EcommerceFinal.entities;

import jakarta.persistence.*;

@Entity
public class Product {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY) // Auto increment
	private Long id; 
	
	@Column(nullable = false, length = 100)
	private String name;

	@Column(length = 50)
	private String category;

	@Column(length = 500)
	private String description;

	@Column(name = "producturl", length = 255)
	private String productUrl;

	@Column(nullable = false)
	private double price;

	public Product() {
	}

	public Product(String name, String category, String description, String productUrl, double price) {
		this.name = name;
		this.category = category;
		this.description = description;
		this.productUrl = productUrl;
		this.price = price;
	}

	@Override
	public String toString() {
		return "Product [id=" + id + ", name=" + name + ", category=" + category + ", description=" + description
				+ ", productUrl=" + productUrl + ", price=" + price + "]";
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getProductUrl() {
		return productUrl;
	}

	public void setProductUrl(String productUrl) {
		this.productUrl = productUrl;
	}

	public double getPrice() {
		return price;
	}

	public void setPrice(double price) {
		this.price = price;
	}
}
