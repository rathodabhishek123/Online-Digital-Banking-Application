package com.bank.entity;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;

@Entity
@Table(name = "transaction_history")
public class TraHistory {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer tid;

	private String traType; // "Deposit" or "Withdraw"
	private Double traAmount;
	private LocalDateTime traDate;
	private Double closingBalance;
	
	@ManyToOne
	@JsonIgnore
	private Customer cus;
	
	
	public Customer getCus() {
		return cus;
	}
	public void setCus(Customer cus) {
		this.cus = cus;
	}
	public Integer getTid() {
		return tid;
	}
	public void setTid(Integer tid) {
		this.tid = tid;
	}
	public String getTraType() {
		return traType;
	}
	public void setTraType(String traType) {
		this.traType = traType;
	}
	public Double getTraAmount() {
		return traAmount;
	}
	public void setTraAmount(Double traAmount) {
		this.traAmount = traAmount;
	}
	public LocalDateTime getTraDate() {
		return traDate;
	}
	public void setTraDate(LocalDateTime traDate) {
		this.traDate = traDate;
	}
	public Double getClosingBalance() {
		return closingBalance;
	}
	public void setClosingBalance(Double closingBalance) {
		this.closingBalance = closingBalance;
	}
	
	

}