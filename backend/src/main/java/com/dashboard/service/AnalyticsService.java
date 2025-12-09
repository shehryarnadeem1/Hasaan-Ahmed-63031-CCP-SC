package com.dashboard.service;

import com.dashboard.model.AnalyticsData;
import com.dashboard.repository.AnalyticsDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    @Autowired
    private AnalyticsDataRepository analyticsDataRepository;

    public Map<String, Object> getOverview() {
        // Calculate overview statistics
        List<AnalyticsData> allData = analyticsDataRepository.findAll();
        
        double totalRevenue = allData.stream()
                .filter(d -> "revenue".equals(d.getType()))
                .mapToDouble(AnalyticsData::getValue)
                .sum();
        
        long activeUsers = allData.stream()
                .filter(d -> "users".equals(d.getType()))
                .mapToLong(d -> d.getValue().longValue())
                .sum();
        
        double growthRate = calculateGrowthRate();
        
        long activity = allData.size();

        Map<String, Object> overview = new HashMap<>();
        overview.put("totalRevenue", String.format("$%.2f", totalRevenue));
        overview.put("activeUsers", activeUsers);
        overview.put("growthRate", String.format("%.1f%%", growthRate));
        overview.put("activity", activity);

        return overview;
    }

    public Map<String, Object> getCharts() {
        // Generate sample chart data
        List<AnalyticsData> recentData = analyticsDataRepository.findAllOrderByTimestampDesc();
        
        // Line chart data (last 6 months)
        List<Map<String, Object>> lineChart = generateLineChartData();
        
        // Bar chart data
        List<Map<String, Object>> barChart = generateBarChartData();
        
        // Pie chart data
        List<Map<String, Object>> pieChart = generatePieChartData();

        Map<String, Object> charts = new HashMap<>();
        charts.put("lineChart", lineChart);
        charts.put("barChart", barChart);
        charts.put("pieChart", pieChart);

        return charts;
    }

    private List<Map<String, Object>> generateLineChartData() {
        return List.of(
            Map.of("name", "Jan", "value", 4000),
            Map.of("name", "Feb", "value", 3000),
            Map.of("name", "Mar", "value", 5000),
            Map.of("name", "Apr", "value", 4800),
            Map.of("name", "May", "value", 6000),
            Map.of("name", "Jun", "value", 5500)
        );
    }

    private List<Map<String, Object>> generateBarChartData() {
        return List.of(
            Map.of("name", "Product A", "value", 4000),
            Map.of("name", "Product B", "value", 3000),
            Map.of("name", "Product C", "value", 5000),
            Map.of("name", "Product D", "value", 4800)
        );
    }

    private List<Map<String, Object>> generatePieChartData() {
        return List.of(
            Map.of("name", "Category A", "value", 400),
            Map.of("name", "Category B", "value", 300),
            Map.of("name", "Category C", "value", 300),
            Map.of("name", "Category D", "value", 200)
        );
    }

    private double calculateGrowthRate() {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime lastMonth = now.minusMonths(1);
        
        List<AnalyticsData> currentMonth = analyticsDataRepository.findByTimestampBetween(
            now.minusDays(30), now);
        List<AnalyticsData> previousMonth = analyticsDataRepository.findByTimestampBetween(
            lastMonth.minusDays(30), lastMonth);
        
        double currentTotal = currentMonth.stream()
                .mapToDouble(AnalyticsData::getValue)
                .sum();
        double previousTotal = previousMonth.stream()
                .mapToDouble(AnalyticsData::getValue)
                .sum();
        
        if (previousTotal == 0) return 0.0;
        return ((currentTotal - previousTotal) / previousTotal) * 100;
    }

    public AnalyticsData saveAnalyticsData(AnalyticsData data) {
        return analyticsDataRepository.save(data);
    }
}

