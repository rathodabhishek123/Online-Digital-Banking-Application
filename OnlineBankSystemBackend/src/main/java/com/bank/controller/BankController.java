package com.bank.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


import com.bank.entity.Admin;
import com.bank.entity.ContactMessage;
import com.bank.entity.Customer;
import com.bank.entity.TraHistory;
import com.bank.service.BankService;

@RestController
@CrossOrigin("*")
public class BankController {
	
	@Autowired
	private BankService bankService;
	
	@PostMapping("/register")
	public Customer createAccount(@RequestBody Customer customer) {
		
		Customer data=bankService.createAccount(customer);
		
		return data;
	}
	
	 @GetMapping("/login/{username}/{password}")
	    public Customer login(@PathVariable String username,@PathVariable String password) {

	        Customer data = bankService.customerLogin(username, password);

	        return data;
	    }
	 
	 @GetMapping("/account/{accno}")
	 public Customer getAccount(@PathVariable Long accno) {
		 
		 Customer account=bankService.getAccountByAccno(accno);
		 
		 return account;
		 
	 }
	 
	 @GetMapping("/balance/{accno}")
	 public Double checkBalance(@PathVariable Long accno) {
		 
		 Double account=bankService.checkBalanceByAccno(accno);
		 
		 return account;
		 
	 }
	 
	 @GetMapping("/viewTransactionById/{id}")
	 public List<TraHistory> viewTra(@PathVariable Integer id){
		 
		 List<TraHistory> tlist=bankService.viewTransaction(id);
		 
		 return tlist;
	 }
	 
	 @DeleteMapping("/delete/{id}")
	 public String deleteCustomer(@PathVariable int id) {
		 
		 bankService.deleteById(id);
		 
		 return "Customer Account Deleted Successfully!";
	 }
	 
	 @PostMapping("/deposite/{balance}/{accno}")
	 public String deposite(@PathVariable Double balance,@PathVariable Long accno) {
		 
		 String msg=bankService.deposite(balance,accno);
		 
		 return msg;
	 }
	 
	 @PostMapping("/withdrawal/{balance}/{accno}")
	 public String withdrawal(@PathVariable Double balance,@PathVariable Long accno) {
		 
		 String msg=bankService.withdrawal(balance,accno);
		 
		 return msg;
	 }
	 
	 
	 @GetMapping("/admin/login/{username}/{password}")
	    public Admin adminLogin(@PathVariable String username,@PathVariable String password) {

		 Admin data = bankService.adminLogin(username, password);

	        return data;
	    }
	 
	 @GetMapping("/admin/viewAllCustomer")
	 public List<Customer> viewAllCustomer(){
		 
		 List<Customer> allCustomer=bankService.viewAllCustomer();
		 
		 return allCustomer;
	 }
	 
	 
	 @GetMapping("/admin/viewTransaction")
	 public List<TraHistory> viewAllTrasaction(){
		 
		 List<TraHistory> allTransaction=bankService.viewAllTransaction();
		 
		 return allTransaction;
	 }
	 
	 @PutMapping("/admin/update/{id}")
	 public Customer updateCustomerById(@RequestBody Customer customer,@PathVariable int id) {
		 
		 Customer data=bankService.updateCustomerById(customer,id);
		 
		 return data;
		 
	 }
	 
	 @GetMapping("/admin/viewContactMessage")
	 public List<ContactMessage> viewContactMessage(){
		 
		 List<ContactMessage> allRequest=bankService.viewContactMessage();
		 
		 return allRequest;
	 }
	 
	 @GetMapping("/search")
	 public List<Customer> searchCustomers(@RequestParam String query) {

	     return bankService.searchCustomers(query);
	 }
	 
}
