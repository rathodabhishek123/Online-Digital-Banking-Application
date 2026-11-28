
package com.bank.service;

import java.time.LocalDateTime;
import java.security.SecureRandom;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bank.entity.Admin;
import com.bank.entity.ContactMessage;
import com.bank.entity.Customer;
import com.bank.entity.TraHistory;
import com.bank.repository.AdminRepository;
import com.bank.repository.BankRepository;
import com.bank.repository.ContactRepository;
import com.bank.repository.TrasacationRepoI;

@Service
public class BankServiceImple implements BankService {

	@Autowired
	private BankRepository bankRepo;

	@Autowired
	private TrasacationRepoI trasRepo;

	@Autowired
	private AdminRepository adminRepo;

	@Autowired
	private ContactRepository contactRepo;

	// Generate secure random account numbers
	private static final SecureRandom random = new SecureRandom();

	// CREATE ACCOUNT
	@Override
	public Customer createAccount(Customer customer) {

		customer.setAccno(generateAccountNumber());

		customer.setAccountStatus("Active");

		Customer data = bankRepo.save(customer);

		return data;
	}

	// GENERATE UNIQUE ACCOUNT NUMBER
	private Long generateAccountNumber() {

		Long accno;

		do {
			accno = 100000000000L + random.nextLong(900000000000L);

		} while (bankRepo.findByAccno(accno) != null);

		return accno;
	}

	// CUSTOMER LOGIN
	@Override
	public Customer customerLogin(String username, String password) {

		Customer customer = bankRepo.findByUsernameAndPassword(username, password);

		return customer;
	}

	// GET ACCOUNT BY ACCOUNT NUMBER
	@Override
	public Customer getAccountByAccno(Long accno) {

		Customer account = bankRepo.findByAccno(accno);

		return account;
	}

	// CHECK BALANCE
	@Override
	public Double checkBalanceByAccno(Long accno) {

		Customer byAccno = bankRepo.findByAccno(accno);

		Double balance = byAccno.getBalance();

		return balance;
	}

	// VIEW CUSTOMER TRANSACTIONS
	@Override
	public List<TraHistory> viewTransaction(Integer id) {

		Optional<Customer> byId = bankRepo.findById(id);

		if (byId.isPresent()) {

			Customer customer = byId.get();

			List<TraHistory> tlist = customer.getTlist();

			return tlist;
		}

		return null;
	}

	// DELETE CUSTOMER
	@Override
	public String deleteById(int id) {

		bankRepo.deleteById(id);

		return "Customer Account Deleted Successfully!";
	}

	// DEPOSIT MONEY
	@Override
	public String deposite(Double balance, Long accno) {

		Customer byAccno = bankRepo.findByAccno(accno);

		Double oldBalance = byAccno.getBalance();

		if (balance > 0) {

			oldBalance = oldBalance + balance;

			byAccno.setBalance(oldBalance);

			TraHistory tra = new TraHistory();

			tra.setTraAmount(balance);

			tra.setTraType("DEPOSITE");

			tra.setTraDate(LocalDateTime.now());

			tra.setClosingBalance(oldBalance);

			tra.setCus(byAccno);

			trasRepo.save(tra);

			bankRepo.save(byAccno);

			return "Deposite Successfully! ";

		}

		return "Deposite Fail!";
	}

	// WITHDRAW MONEY
	@Override
	public String withdrawal(Double balance, Long accno) {

		Customer byAccno = bankRepo.findByAccno(accno);

		Double oldBalance = byAccno.getBalance();

		if (balance <= oldBalance) {

			oldBalance = oldBalance - balance;

			byAccno.setBalance(oldBalance);

			TraHistory tra = new TraHistory();

			tra.setTraAmount(balance);

			tra.setTraType("WITHDRAWAL");

			tra.setTraDate(LocalDateTime.now());

			tra.setClosingBalance(oldBalance);

			tra.setCus(byAccno);

			trasRepo.save(tra);

			bankRepo.save(byAccno);

			return "Withdrawal Successfully!";
		}

		return "Withdrawal Fail. Somthing is Wrong !";
	}

	// ADMIN LOGIN
	@Override
	public Admin adminLogin(String username, String password) {

		Admin data = adminRepo.findByUsernameAndPassword(username, password);

		return data;
	}

	// VIEW ALL CUSTOMERS
	@Override
	public List<Customer> viewAllCustomer() {

		List<Customer> allCustomer = bankRepo.findAll();

		return allCustomer;
	}

	// VIEW ALL TRANSACTIONS
	@Override
	public List<TraHistory> viewAllTransaction() {

		List<TraHistory> allTransaction = trasRepo.findAll();

		return allTransaction;
	}

	// UPDATE CUSTOMER
	@Override
	public Customer updateCustomerById(Customer customer, int id) {

		Optional<Customer> byId = bankRepo.findById(id);

		if (byId.isPresent()) {

			Customer oldCustomer = byId.get();

			oldCustomer.setAccountStatus(customer.getAccountStatus());

			oldCustomer.setAccountType(customer.getAccountType());

			oldCustomer.setAge(customer.getAge());

			oldCustomer.setDob(customer.getDob());

			oldCustomer.setContact(customer.getContact());

			oldCustomer.setEmail(customer.getEmail());

			oldCustomer.setFullName(customer.getFullName());

			oldCustomer.setGender(customer.getGender());

			Customer updatedCustomer = bankRepo.save(oldCustomer);

			return updatedCustomer;
		}

		return null;
	}

	// SEARCH CUSTOMERS
	@Override
	public List<Customer> searchCustomers(String query) {

		return bankRepo.findByFullNameContainingIgnoreCaseOrUsernameContainingIgnoreCaseOrEmailContainingIgnoreCase(
				query, query, query);
	}

	@Override
	public List<ContactMessage> viewContactMessage() {

		List<ContactMessage> all = contactRepo.findAll();

		return all;
	}

}
