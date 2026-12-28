
import ActivityHeatmapPreview from "@/public/Dashboard-UI/Chart/ActivityHeatmap/Preview";
import ConversionFunnelChart from "@/public/Dashboard-UI/Chart/ConversionFunnel/Preview";
import DistributionBreakdownChart from "@/public/Dashboard-UI/Chart/DistributionBreakdownChart/Preview";
import ComparativeBarChart from "@/public/Dashboard-UI/Chart/ComparativeBarChart/ComparativeBarChartPublicPreview";
import ComparativeMetricsChart from "@/public/Dashboard-UI/Chart/ComparativeMetricsChart/Preview";
import PerformanceTrendChart from "@/public/Dashboard-UI/Chart/PerformanceTrendChart/Preview";

export interface ChartBlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
    createdAt: string
}

export const chartBlocks: ChartBlock[] = [
    {
        name: "Activity Heatmap",
        slug: "activity-heatmap",
        description: "A GitHub-style React contribution heatmap that visualizes daily activity through color-coded blocks, with contribution totals, activity intensity, and current and longest streaks.",
        preview: ActivityHeatmapPreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Conversion Funnel",
        slug: "conversion-funnel",
        description: "An interactive React conversion funnel that tracks users from visits to upgrades, highlighting conversion rates, stage-by-stage drop-offs, and overall performance across selectable 7-day, 30-day, and 90-day periods.",
        preview: ConversionFunnelChart,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Comparative Bar Chart",
        slug: "comparative-bar-chart",
        description: "A responsive React Chart component for creating Comparison Charts, Grouped Bar Charts, and Vertical Bar Charts to visualize cash flow, profit and loss, and business analytics in modern data visualization dashboards.",
        preview: ComparativeBarChart,
        badge: "",
        createdAt: "2026-7-29",
    },
    {
        name: "Distribution Dreakdown Chart",
        slug: "distribution-breakdown-chart",
        description: "A reusable React Pie Chart component for Distribution Charts, Business Visualization, and Analytics Dashboards. Perfect for expense tracking, category visualization, and modern data visualization dashboards.",
        preview: DistributionBreakdownChart,
        badge: "",
        createdAt: "2026-7-29",
    },
    {
        name: "Comparative Metrics Chart",
        slug: "comparative-metrics-chart",
        description: "A reusable Budget vs Actual Chart for React dashboards, designed to compare planned and actual spending with grouped bar charts, budget analysis, and financial performance insights.",
        preview: ComparativeMetricsChart,
        badge: "",
        createdAt: "2026-7-29",
    },
    {
        name: "Performance Trend Chart",
        slug: "performance-trend-chart",
        description: "A reusable React Performance Chart designed to build Performance Trend Charts, KPI Trend Charts, Revenue Trend Charts, Dashboard Performance Charts, and interactive analytics dashboards.",
        preview: PerformanceTrendChart,
        badge: "",
        createdAt: "2026-7-29",
    },
]