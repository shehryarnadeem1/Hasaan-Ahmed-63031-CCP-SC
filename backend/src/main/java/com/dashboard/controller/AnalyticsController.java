package com.dashboard.controller;

import com.dashboard.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "http://localhost:3000")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/overview")
    public ResponseEntity<Map<String, Object>> getOverview() {
        Map<String, Object> overview = analyticsService.getOverview();
        return ResponseEntity.ok(overview);
    }

    @GetMapping("/charts")
    public ResponseEntity<Map<String, Object>> getCharts() {
        Map<String, Object> charts = analyticsService.getCharts();
        return ResponseEntity.ok(charts);
    }
}

