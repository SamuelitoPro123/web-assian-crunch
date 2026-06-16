export function trackPageView(page: string) {
  const total = parseInt(localStorage.getItem("ac_stat_page_views") || "0") + 1;
  localStorage.setItem("ac_stat_page_views", String(total));

  const pages: Record<string, number> = JSON.parse(
    localStorage.getItem("ac_stat_pages") || "{}"
  );
  pages[page] = (pages[page] || 0) + 1;
  localStorage.setItem("ac_stat_pages", JSON.stringify(pages));

  const sessions = JSON.parse(localStorage.getItem("ac_stat_sessions") || "[]");
  const today = new Date().toLocaleDateString("es-HN");
  const existing = sessions.find((s: { date: string; count: number }) => s.date === today);
  if (existing) {
    existing.count += 1;
  } else {
    sessions.push({ date: today, count: 1 });
  }
  if (sessions.length > 30) sessions.shift();
  localStorage.setItem("ac_stat_sessions", JSON.stringify(sessions));
}

export interface SiteStats {
  totalViews: number;
  totalUsers: number;
  totalOrders: number;
  revenue: number;
  topPages: { page: string; views: number }[];
  dailySessions: { date: string; count: number }[];
}

export function getSiteStats(): SiteStats {
  const pages: Record<string, number> = JSON.parse(
    localStorage.getItem("ac_stat_pages") || "{}"
  );
  const topPages = Object.entries(pages)
    .map(([page, views]) => ({ page, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return {
    totalViews: parseInt(localStorage.getItem("ac_stat_page_views") || "0"),
    totalUsers: JSON.parse(localStorage.getItem("ac_users") || "[]").length,
    totalOrders: parseInt(localStorage.getItem("ac_stat_orders") || "0"),
    revenue: parseFloat(localStorage.getItem("ac_stat_revenue") || "0"),
    topPages,
    dailySessions: JSON.parse(localStorage.getItem("ac_stat_sessions") || "[]"),
  };
}
