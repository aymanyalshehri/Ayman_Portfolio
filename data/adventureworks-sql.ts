export const AW_SQL_GITHUB_URL =
  "https://github.com/aymanyalshehri/Ayman_Portfolio/blob/main/projects/sql/sales_profitability_yoy_analysis.sql";

export const AW_SQL_IMAGE = "/images/adventureworks-sql-preview.png";

export const AW_SQL_TAGS = [
  "T-SQL",
  "SQL Server",
  "Window Functions",
  "Data Quality",
] as const;

export const AW_COPY = {
  titleAr: "تحليل المبيعات والربحية (T-SQL – AdventureWorks)",
  titleEn: "Sales & Profitability Analysis (T-SQL – AdventureWorks)",
  badgeAr: "كود SQL · ليس داشبورد",
  badgeEn: "SQL Script · Not a Dashboard",
  cardSummaryAr:
    "استعلام T-SQL لتحليل الإيرادات وصافي الربح والنمو السنوي (YoY) عبر الأقاليم والفئات، مع فلترة تلقائية للسنوات المكتملة فقط.",
  cardSummaryEn:
    "T-SQL query analyzing revenue, net profit, and YoY growth across territories and categories, dynamically filtering to complete 12-month years.",
  overviewAr:
    "تحليل أداء المبيعات والربحية على قاعدة بيانات AdventureWorks2022 باستخدام 4 طبقات CTE و Window Functions (LAG, DENSE_RANK)، مع استبعاد ديناميكي للسنوات غير المكتملة (أقل من 12 شهراً) لضمان دقة نسب الـ YoY.",
  overviewEn:
    "Sales and profitability analysis on AdventureWorks2022 using 4-layer CTEs and Window Functions (LAG, DENSE_RANK), dynamically excluding incomplete calendar years (< 12 months) to ensure accurate YoY growth metrics.",
};

export const AW_KPI_TILES = [
  {
    id: "revenue",
    labelAr: "الإيرادات (2013)",
    labelEn: "Revenue (2013)",
    value: "$43.34M",
    subAr: "9 قطاعات معتمدة",
    subEn: "9 validated segments",
    accent: "sky" as const,
  },
  {
    id: "profit",
    labelAr: "صافي الربح",
    labelEn: "Net Profit",
    value: "$3.28M",
    subAr: "بعد خصم التكلفة",
    subEn: "After standard cost",
    accent: "emerald" as const,
  },
  {
    id: "top-margin",
    labelAr: "أعلى هامش ربح",
    labelEn: "Highest Margin",
    value: "49.63%",
    subAr: "إكسسوارات أوروبا",
    subEn: "Europe Accessories",
    accent: "teal" as const,
  },
  {
    id: "low-margin",
    labelAr: "أضعف هامش ربح",
    labelEn: "Lowest Margin",
    value: "2.03%",
    subAr: "دراجات أمريكا الشمالية",
    subEn: "North America Bikes",
    accent: "amber" as const,
  },
] as const;

export const AW_PIPELINE_STEPS = [
  {
    step: "CTE 01",
    name: "CompleteYears",
    descAr: "حصر السنوات المكتملة (12 شهراً) فقط لمنع تشوّه نسب النمو.",
    descEn: "Filters to complete 12-month years to prevent distorted YoY %.",
  },
  {
    step: "CTE 02",
    name: "BaseSales",
    descAr: "ربط 6 جداول (الطلبات، التفاصيل، المنتجات، الأقاليم، الفئات).",
    descEn: "Joins 6 tables (orders, details, products, territories, categories).",
  },
  {
    step: "CTE 03",
    name: "YearlyCategoryMetrics",
    descAr: "حساب الإيرادات والتكلفة وصافي الربح والهامش مع حماية NULLIF.",
    descEn: "Computes revenue, cost, net profit & margin with NULLIF guards.",
  },
  {
    step: "CTE 04",
    name: "WindowAnalytics",
    descAr: "تطبيق LAG و DENSE_RANK و Running SUM للنمو السنوي والترتيب.",
    descEn: "Applies LAG, DENSE_RANK & running SUM for YoY growth & ranking.",
  },
] as const;

export const AW_INSIGHTS = [
  {
    id: "na-bikes",
    tagAr: "أعلى إيراد",
    tagEn: "Revenue Leader",
    ar: "دراجات أمريكا الشمالية حققت أعلى إيراد ($23.90M) لكن بهامش ربح ضعيف (2.03%).",
    en: "North America Bikes generated the highest revenue ($23.90M) at a thin 2.03% margin.",
  },
  {
    id: "accessories",
    tagAr: "أعلى ربحية",
    tagEn: "Margin Champion",
    ar: "فئة الإكسسوارات سجلت أعلى هامش ربح (47%–50%) مع قفزة قوية في النمو السنوي.",
    en: "Accessories delivered the highest margins (47%–50%) with strong YoY growth.",
  },
  {
    id: "pacific",
    tagAr: "كفاءة صافي الربح",
    tagEn: "Profit Efficiency",
    ar: "دراجات Pacific حققت صافي ربح ($1.09M) أعلى من أمريكا الشمالية بفضل هامش 27.57%.",
    en: "Pacific Bikes generated higher net profit ($1.09M) than North America via a 27.57% margin.",
  },
] as const;

export const AW_SQL_SCRIPT = `USE AdventureWorks2022;
GO

/* ============================================================================
   Project:      Executive Sales, Profitability & YoY Growth Analysis
   Database:     AdventureWorks2022 (SQL Server / T-SQL)
   Data Quality: Filters to complete 12-month years dynamically and excludes
                 the baseline year from final output after computing YoY KPIs.
   ============================================================================ */

WITH CompleteYears AS (
    SELECT
        YEAR(OrderDate) AS SalesYear
    FROM Sales.SalesOrderHeader
    WHERE Status = 5
    GROUP BY YEAR(OrderDate)
    HAVING COUNT(DISTINCT MONTH(OrderDate)) = 12
),

BaseSales AS (
    SELECT
        soh.SalesOrderID,
        cy.SalesYear,
        st.[Group] AS TerritoryGroup,
        ISNULL(pc.Name, 'Uncategorized') AS CategoryName,
        sod.OrderQty,
        CAST(sod.LineTotal AS DECIMAL(18, 2)) AS Revenue,
        CAST(sod.OrderQty * p.StandardCost AS DECIMAL(18, 2)) AS TotalCost
    FROM Sales.SalesOrderHeader AS soh
    INNER JOIN CompleteYears AS cy
        ON YEAR(soh.OrderDate) = cy.SalesYear
    INNER JOIN Sales.SalesOrderDetail AS sod
        ON soh.SalesOrderID = sod.SalesOrderID
    INNER JOIN Production.Product AS p
        ON sod.ProductID = p.ProductID
    INNER JOIN Sales.SalesTerritory AS st
        ON soh.TerritoryID = st.TerritoryID
    LEFT JOIN Production.ProductSubcategory AS psc
        ON p.ProductSubcategoryID = psc.ProductSubcategoryID
    LEFT JOIN Production.ProductCategory AS pc
        ON psc.ProductCategoryID = pc.ProductCategoryID
    WHERE soh.Status = 5
),

YearlyCategoryMetrics AS (
    SELECT
        SalesYear,
        TerritoryGroup,
        CategoryName,
        COUNT(DISTINCT SalesOrderID) AS TotalOrders,
        SUM(OrderQty) AS TotalUnitsSold,
        SUM(Revenue) AS TotalRevenue,
        SUM(TotalCost) AS TotalCost,
        SUM(Revenue - TotalCost) AS NetProfit,
        CAST(
            (SUM(Revenue - TotalCost) * 100.0) / NULLIF(SUM(Revenue), 0)
            AS DECIMAL(10, 2)
        ) AS ProfitMarginPct
    FROM BaseSales
    GROUP BY
        SalesYear,
        TerritoryGroup,
        CategoryName
),

WindowAnalytics AS (
    SELECT
        SalesYear,
        TerritoryGroup,
        CategoryName,
        TotalOrders,
        TotalUnitsSold,
        TotalRevenue,
        TotalCost,
        NetProfit,
        ProfitMarginPct,
        LAG(TotalRevenue) OVER (
            PARTITION BY TerritoryGroup, CategoryName
            ORDER BY SalesYear
        ) AS PrevYearRevenue,
        SUM(TotalRevenue) OVER (
            PARTITION BY TerritoryGroup, CategoryName
            ORDER BY SalesYear
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ) AS CumulativeRevenue,
        SUM(TotalRevenue) OVER (
            PARTITION BY SalesYear, TerritoryGroup
        ) AS TerritoryYearlyRevenue,
        DENSE_RANK() OVER (
            PARTITION BY SalesYear, TerritoryGroup
            ORDER BY TotalRevenue DESC
        ) AS CategoryRank
    FROM YearlyCategoryMetrics
)

SELECT
    SalesYear,
    TerritoryGroup,
    CategoryName,
    CategoryRank,
    TotalOrders,
    TotalUnitsSold,
    TotalRevenue,
    TotalCost,
    NetProfit,
    ProfitMarginPct,
    CAST(
        (TotalRevenue * 100.0) / NULLIF(TerritoryYearlyRevenue, 0)
        AS DECIMAL(10, 2)
    ) AS RevenueSharePct,
    CAST(
        ((TotalRevenue - PrevYearRevenue) * 100.0) / NULLIF(PrevYearRevenue, 0)
        AS DECIMAL(10, 2)
    ) AS YoY_GrowthPct,
    CumulativeRevenue,
    CASE
        WHEN TotalRevenue > PrevYearRevenue AND ProfitMarginPct >= 20 THEN 'Star Performer'
        WHEN TotalRevenue > PrevYearRevenue THEN 'Growing - Low Margin'
        ELSE 'Declining'
    END AS PerformanceStatus
FROM WindowAnalytics
WHERE PrevYearRevenue IS NOT NULL
ORDER BY
    SalesYear DESC,
    TerritoryGroup ASC,
    CategoryRank ASC;`;
