USE AdventureWorks2022;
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
    CategoryRank ASC;
