package com.bank;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.bank.entity.Admin;
import com.bank.repository.AdminRepository;

@SpringBootApplication
public class OnlineBankSystemBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(OnlineBankSystemBackendApplication.class, args);
		System.out.println("===================================================");
		System.out.println("                  Online Bank System");
		System.out.println("===================================================");
	}

	@Bean
	CommandLineRunner seedDefaultAdmin(AdminRepository adminRepo) {
		return args -> {
			if (adminRepo.count() == 0) {
				Admin admin = new Admin();
				admin.setAdminName("System Admin");
				admin.setUsername("admin");
				admin.setPassword("admin123");
				admin.setEmail("admin@digitalbank.example");
				admin.setContact(9876543210L);
				admin.setRole("ADMIN");
				admin.setAccountStatus("Active");
				adminRepo.save(admin);
			}
		};
	}
}