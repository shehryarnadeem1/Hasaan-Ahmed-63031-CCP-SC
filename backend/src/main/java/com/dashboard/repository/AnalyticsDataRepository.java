package com.dashboard.repository;

import com.dashboard.model.AnalyticsData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AnalyticsDataRepository extends JpaRepository<AnalyticsData, Long> {
    List<AnalyticsData> findByType(String type);
    
    List<AnalyticsData> findByTimestampBetween(LocalDateTime start, LocalDateTime end);
    
    @Query("SELECT a FROM AnalyticsData a ORDER BY a.timestamp DESC")
    List<AnalyticsData> findAllOrderByTimestampDesc();
}

