package com.bank.service;

import java.util.List;

import com.bank.entity.Admin;
import com.bank.entity.ContactMessage;
import com.bank.entity.Customer;
import com.bank.entity.TraHistory;

public interface BankService {

	Customer createAccount(Customer customer);

	Customer customerLogin(String username, String password);

	Customer getAccountByAccno(Long accno);

	Double checkBalanceByAccno(Long accno);

	List<TraHistory> viewTransaction(Integer id);

	String deleteById(int id);

	String deposite(Double balance,Long accno);

	String withdrawal(Double balance, Long accno);

	Admin adminLogin(String username, String password);

	List<Customer> viewAllCustomer();

	List<TraHistory> viewAllTransaction();

	Customer updateCustomerById(Customer customer, int id);

	List<Customer> searchCustomers(String query);

	List<ContactMessage> viewContactMessage();

}
