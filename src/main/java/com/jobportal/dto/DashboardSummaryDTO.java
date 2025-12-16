package com.jobportal.dto;

import lombok.Data;
import java.util.List;

@Data
public class DashboardSummaryDTO {
    private DashboardOverviewDTO overview;
    private PlacementStatsDTO placementStats;
    private TimesheetStatsDTO timesheetStats;
    private InvoiceStatsDTO invoiceStats;
    private ConsultantStatsDTO consultantStats;
    private RevenueMetricsDTO revenueMetrics;
    private PerformanceMetricsDTO performanceMetrics;
    private List<MonthlyTrendDTO> placementTrends;  // Added this field
}