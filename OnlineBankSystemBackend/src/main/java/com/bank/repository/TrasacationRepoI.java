package com.bank.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bank.entity.TraHistory;

public interface TrasacationRepoI extends JpaRepository<TraHistory, Integer> {

}
