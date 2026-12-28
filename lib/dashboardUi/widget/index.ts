
import PlanStatusPreview from "@/public/Dashboard-UI/Widget/PlanStatus/Preview";
import SatisfactionScorePreview from "@/public/Dashboard-UI/Widget/SatisfactionScore/Preview";
import ServerHealthPreview from "@/public/Dashboard-UI/Widget/ServerHealth/Preview";
import OnboardingChecklistPreview from "@/public/Dashboard-UI/Widget/OnboardingChecklist/Preview";
import LiveVisitorsPreview from "@/public/Dashboard-UI/Widget/LiveVisitors/Preview";
import StorageUsagePreview from "@/public/Dashboard-UI/Widget/StorageUsage/Preview";
import TodaySchedulePreview from "@/public/Dashboard-UI/Widget/TodaySchedule/Preview";
import UptimeMonitorPreview from "@/public/Dashboard-UI/Widget/UptimeMonitor/Preview";
import GoalRingPreview from "@/public/Dashboard-UI/Widget/GoalRing/Preview";
import KPIStatCardPreview from "@/public/Dashboard-UI/Widget/KPIStatCard/Preview";
import InsightRecommendationCardPreview from "@/public/Dashboard-UI/Widget/InsightRecommendationCard/Preview";

export interface WidgetBlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
    createdAt: string
}

export const widgetBlocks: WidgetBlock[] = [
    {
        name: "Plan Status",
        slug: "plan-status",
        description: "A React Plan Usage Widget for SaaS dashboards that tracks subscription usage, project limits, team seats, API calls, and trial status, helping users monitor their plan and know when to upgrade.",
        preview: PlanStatusPreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Satisfaction Score",
        slug: "satisfaction-score",
        description: "A React Customer Satisfaction Gauge that visualizes customer satisfaction through an NPS score, score changes, and a breakdown of promoters, passives, and detractors.",
        preview: SatisfactionScorePreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Server Health",
        slug: "server-health",
        description: "A React Server Health Widget that displays CPU, memory, and disk utilization alongside server status, region, uptime, and load average for infrastructure dashboards.",
        preview: ServerHealthPreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Onboarding Checklist",
        slug: "onboarding-checklist",
        description: "A React User Onboarding Progress Widget that guides new users through product setup with a dashboard onboarding checklist, completion tracking, expandable task details, and clear actions to drive product activation.",
        preview: OnboardingChecklistPreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Live Visitors",
        slug: "live-visitors",
        description: "A React Live Visitors Dashboard that displays the current website visitor count, recent traffic activity, and top-performing pages in a compact real-time analytics widget.",
        preview: LiveVisitorsPreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Storage Usage",
        slug: "storage-usage",
        description: "A React Storage Breakdown Component that visualizes total storage usage, remaining capacity, and file-type consumption across videos, images, documents, and other files, with plan upgrade and file management actions.",
        preview: StorageUsagePreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Today's Schedule",
        slug: "today-schedule",
        description: "A responsive React daily schedule widget that displays today's events, highlights the current time with a live indicator, and shows the next upcoming event.",
        preview: TodaySchedulePreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Uptime Monitor",
        slug: "uptime-monitor",
        description: "A React system uptime dashboard that displays overall availability, historical uptime, individual service health, response times, and degraded service alerts.",
        preview: UptimeMonitorPreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Goal Ring",
        slug: "goal-ring",
        description: "A React goal tracking widget that visualizes target completion, breaks down progress by channel, and calculates the daily pace needed to reach a goal before its deadline.",
        preview: GoalRingPreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "KPI Stat Card",
        slug: "kpi-stat-card",
        description: "A reusable React Recommendation & Insight Card for dashboards, designed to build Dashboard Recommendation Cards, Analytics Recommendation Cards, Business Insight Cards, Financial Recommendation Cards, and intelligent recommendation widgets.",
        preview: KPIStatCardPreview,
        badge: "NEW",
        createdAt: "2026-7-29",
    },
    {
        name: "Insight Recommendation Card",
        slug: "insight-recommendation-card",
        description: "A React active users analytics widget that tracks user growth, compares performance with the previous period, and visualizes activity across 7, 30, and 90-day ranges.",
        preview: InsightRecommendationCardPreview,
        badge: "",
        createdAt: "2026-7-29",
    },
]