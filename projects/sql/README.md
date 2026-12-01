# AdventureWorks2022 — Sales & Profitability Analysis (T-SQL)

Analyze revenue, net profit, and Year-over-Year (YoY) growth across AdventureWorks2022 territories and product categories using 4-layer CTEs and Window Functions (`LAG`, `DENSE_RANK`, running `SUM`), while dynamically filtering to complete 12-month calendar years to prevent distorted YoY comparisons.

![AdventureWorks2022 T-SQL Query and Validated 2013 Results](../../public/images/adventureworks-sql-preview.png)

## Tech Stack
`T-SQL` · `SQL Server` · `Window Functions` · `Data Quality`

## Key Insights
- **North America Bikes** generated the highest revenue (`$23.90M`, `81.34%` share) at a thin `2.03%` profit margin.
- **Accessories** delivered the highest profit margins (`47%–50%`) alongside strong YoY growth (`+344%` NA, `+1,614%` Europe).
- **Pacific Bikes** produced higher net profit (`$1.09M`) than North America Bikes (`$0.48M`), driven by a `27.57%` profit margin.

## SQL Script
- [View `sales_profitability_yoy_analysis.sql`](./sales_profitability_yoy_analysis.sql)
