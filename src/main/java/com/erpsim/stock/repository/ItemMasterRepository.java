package com.erpsim.stock.repository;

import com.erpsim.stock.domain.ItemMaster;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ItemMasterRepository extends JpaRepository<ItemMaster, String> {
    Optional<ItemMaster> findByProductCode(String productCode);
}