# PL-300 sources (Microsoft Certified: Power BI Data Analyst Associate)

Every question in this bank is original, written by Tigertest from the fact sheet in `facts.py`.
No question copies or rewords Microsoft's practice assessment, exam sandbox, sample questions or
any commercial prep (Exam Ref books, course providers, question dumps). Facts were read from
Microsoft Learn pages only.

Power BI features, defaults and limits change. Every fact below was read on the current
Microsoft Learn page on the date shown. When a feature changes, fix the fact here first, then the
questions tagged with it.

## Exam status and outline

- Study guide for Exam PL-300: Microsoft Power BI Data Analyst
  https://learn.microsoft.com/en-us/certifications/resources/study-guides/PL-300
  fetched 2026-12-12 (page last updated 2026-10-30). Skills measured as of April 20, 2026.
  No retirement, beta or replacement notice. Gave: audience profile (Power Query and DAX),
  passing score "700 or greater", extra 30 minutes when the exam is not in the candidate's
  language, annual renewal by a free online assessment, and the skills measured:
  - Prepare the data 25-30% (get or connect to data: sources, shared semantic model, credentials
    and privacy levels, DirectLake vs DirectQuery vs Import, parameters; profile and clean the
    data; transform and load: data types, columns, group, pivot, unpivot, transpose,
    semi-structured data, fact and dimension tables, reference vs duplicate queries, merge and
    append, keys, data loading).
  - Model the data 25-30% (table and column properties, role-playing dimensions, cardinality and
    cross-filter direction, date table, calculated columns and tables; DAX: aggregation measures,
    CALCULATE, time intelligence, statistical functions, semi-additive measures, quick measures,
    calculation groups; performance: remove rows and columns, Performance Analyzer and DAX query
    view, reduce granularity).
  - Visualize and analyze the data 25-30% (create reports: visual choice, formatting, Copilot
    narrative and pages, themes, conditional formatting, slicing and filtering, page setup,
    paginated reports, visual calculations; usability and storytelling: bookmarks, tooltips,
    interactions, navigation, sorting, sync slicers, Selection pane, drillthrough, export
    settings, mobile layout, personalization, accessibility, automatic page refresh; patterns:
    Analyze, grouping, binning, clustering, AI visuals, reference lines, error bars, forecasting,
    outliers and anomalies, Copilot model summary).
  - Manage and secure Power BI 15-20% (workspaces, apps, publishing, dashboards, distribution,
    subscriptions and data alerts, endorsement, gateways, scheduled refresh; workspace roles,
    item-level access, semantic model access, row-level security roles and membership,
    sensitivity labels).

## Format

- Microsoft Certified: Power BI Data Analyst Associate (certification page)
  https://learn.microsoft.com/en-us/credentials/certifications/power-bi-data-analyst-associate/
  fetched 2026-12-12. Gave: exam duration 100 minutes; 10 languages; no retirement notice;
  certification expires after 12 months unless renewed by a free online assessment.
- Exam retake policy
  https://learn.microsoft.com/en-us/credentials/support/retake-policy
  fetched 2026-12-12 (last updated 2026-07-27). Gave: first retake after 24 hours, then 14 days
  between attempts, at most five attempts in 12 months.
- Microsoft does not publish a fixed question count for PL-300; the landing says so.

## Get or connect to data (GET)

- Storage mode in Power BI Desktop
  https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode
  fetched 2026-12-12 (last updated 2025-10-20). Tag "Storage mode". Gave: Import, DirectQuery and
  Dual definitions; a DirectQuery table changed to Import or Dual cannot go back to DirectQuery;
  set dimension tables to Dual to avoid limited relationships; Dual queries use the cache when
  they can.
- Use composite models in Power BI Desktop
  https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models
  fetched 2026-12-12 (last updated 2025-12-01). Tag "Composite models". Gave: cross-source
  relationships created as many-to-many and always limited; status bar shows Mixed; calculated
  tables always imported; calculated column on a DirectQuery table can refer only to its own
  table.
- DirectQuery in Power BI
  https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about
  fetched 2026-12-12 (last updated 2026-04-06). Tag "DirectQuery about". Gave: Import is the
  default choice; 1,000,000-row intermediate result limit; Power Query steps must fold; no auto
  date hierarchy; 4-minute query timeout in the service; dashboard tile refresh hourly by default,
  15 minutes to weekly; scheduled refresh up to 8 a day on Pro and 48 on Premium or PPU.

## Data model (MOD)

- Model relationships in Power BI Desktop
  https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand
  fetched 2026-12-12 (last updated 2025-09-05). Tag "Relationships". Gave: one side must be
  unique or refresh fails; one-to-one allows Both only; one active path between two tables;
  USERELATIONSHIP activates an inactive relationship; limited relationships (many-to-many or
  cross source group) add no blank row and block RELATED; regular one-to-many adds a blank
  virtual row for unmatched keys; Assume referential integrity only between DirectQuery tables of
  one source group, uses INNER JOIN, needs no NULLs on the many side; CROSSFILTER.

## Performance (MOD)

- Use Performance Analyzer to examine report element performance
  https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer
  fetched 2026-12-12 (last updated 2025-12-01). Tag "Performance Analyzer". Gave: log
  categories DAX query, Direct query, Visual display, Other; Start recording, Refresh visuals,
  export to .json; Copy query includes translated SQL for DirectQuery; Run in DAX query view only
  in Desktop.

## Prepare, clean and transform (GET, TRN)

- Using the data profiling tools (Power Query)
  https://learn.microsoft.com/en-us/power-query/data-profiling-tools
  fetched 2026-12-12 (last updated 2025-08-28). Tag "PQ profiling". Gave: Column quality
  categories valid, error, empty; Column distribution distinct vs unique; Column profile
  statistics; profiling uses the top 1,000 rows by default, switched in the lower-left message.
- Dealing with errors in Power Query
  https://learn.microsoft.com/en-us/power-query/dealing-with-errors
  fetched 2026-12-12 (last updated 2025-06-20). Tag "PQ errors". Gave: step-level errors stop
  the load, cell-level errors do not; DataSource.NotFound; column-not-found Expression.Error after
  a renamed source column; Formula.Firewall; Remove errors, Replace errors, Keep errors.
- Behind the scenes of the Data Privacy Firewall
  https://learn.microsoft.com/en-us/power-query/data-privacy-firewall
  fetched 2026-12-12 (last updated 2025-11-08). Tag "PQ firewall". Gave: privacy levels Public,
  Organizational, Private; only Public with Public and Organizational with Organizational can
  share a partition; Formula.Firewall errors; ignoring privacy levels turns the firewall off.
- Query folding basics
  https://learn.microsoft.com/en-us/power-query/query-folding-basics
  fetched 2026-12-12 (last updated 2026-08-20). Tag "PQ folding". Gave: full, partial and no
  folding; CSV and Excel files do not fold; View Native Query.
- Query folding examples
  https://learn.microsoft.com/en-us/power-query/query-folding-examples
  fetched 2026-12-12 (last updated 2025-11-07). Tag "PQ folding examples". Gave: Keep bottom
  rows does not fold on SQL; sort descending then Keep top rows folds; put non-folding steps
  after folding steps; View Native Query greyed out means the step broke folding.
- Power Query best practices
  https://learn.microsoft.com/en-us/power-query/best-practices
  fetched 2026-12-12 (last updated 2026-08-20). Tag "PQ best practices". Gave: filter early,
  expensive operations such as sorts last, Keep First Rows while developing, CSV types rely on
  detection, Extract Previous splits a query, Unpivot only selected columns and Remove bottom
  rows for changing sources, Remove rows with errors.
- Queries pane
  https://learn.microsoft.com/en-us/power-query/queries-pane
  fetched 2026-12-12 (last updated 2023-02-17, checked against current behaviour in the
  best-practices page). Tag "PQ queries pane". Gave: Duplicate copies a query; Reference builds
  on the original so its changes flow down; query groups.
- Unpivot columns
  https://learn.microsoft.com/en-us/power-query/unpivot-column
  fetched 2026-12-12 (last updated 2025-07-10). Tag "PQ unpivot". Gave: Attribute and Value
  columns; Unpivot other columns picks up new source columns; Unpivot only selected columns does
  not.
- Merge queries overview
  https://learn.microsoft.com/en-us/power-query/merge-queries-overview
  fetched 2026-12-12 (last updated 2026-04-09). Tag "PQ merge". Gave: six join kinds and the rows
  each keeps; matched columns need the same data type; result is a column of tables to expand;
  fuzzy matching only on text columns; Merge queries as new.
- Using parameters (Power Query)
  https://learn.microsoft.com/en-us/power-query/power-query-query-parameters
  fetched 2026-12-12 (last updated 2026-04-08). Tag "PQ parameters". Gave: parameter
  properties, suggested values any value, list or query; Create Function from a query that uses
  parameters.
- Data types in Power Query
  https://learn.microsoft.com/en-us/power-query/data-types
  fetched 2026-12-12 (last updated 2026-08-14). Tag "PQ data types". Gave: Fixed decimal number
  has four digits after the decimal point; Decimal number is 15-digit floating point; Any is the
  type of an untyped column; type detection on unstructured sources reads the first 200 rows and
  adds Promoted headers and Changed type steps; Date/Time/Timezone becomes Date/Time and Duration
  becomes Decimal number on load; Change type Using locale for day/month dates.
- Shape and combine data in Power BI Desktop (tutorial)
  https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-shape-and-combine-data
  fetched 2026-12-12 (last updated 2025-09-09). Tag "PBI shape tutorial". Gave: the merge
  dialog's default join kind is Left Outer; Changed Type step added automatically.
- Power Query Editor overview (Power BI)
  https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-query-overview
  fetched 2026-12-12 (last updated 2026-09-29). Tag "PBI query overview". Gave: Applied steps
  run in order; Close & Apply loads the model; Advanced Editor shows the M code.
- Append queries
  https://learn.microsoft.com/en-us/power-query/append-queries
  fetched 2026-12-12 (last updated 2026-04-08). Tag "PQ append". Gave: Append vs Append as new;
  columns matched by header name; a column missing from one table gives nulls for its rows.
- Pivot columns
  https://learn.microsoft.com/en-us/power-query/pivot-columns
  fetched 2026-12-12 (last updated 2025-07-21). Tag "PQ pivot". Gave: values of the pivoted
  column become headers; basic mode tries Sum; Don't aggregate errors when a cell has more than
  one row.
- Transpose a table
  https://learn.microsoft.com/en-us/power-query/transpose-table
  fetched 2026-12-12 (last updated 2024-06-11). Tag "PQ transpose". Gave: headers are lost,
  new columns Column1, Column2 of type Any; Use first row as headers afterwards.
- Not fetched: Perform common query tasks in Power BI Desktop (the English page returned a client
  error). Group By facts are left out rather than taken from memory.
- Understand star schema and the importance for Power BI
  https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
  fetched 2026-12-12 (last updated 2024-12-30). Tag "Star schema". Gave: dimension tables few
  rows, fact tables many rows; table type follows the one and many sides; surrogate key via index
  column then merge; role-playing dimension options (inactive relationships with USERELATIONSHIP,
  or one table per role); SCD type 1 overwrites, type 2 keeps versions with a surrogate key;
  junk, degenerate and factless fact tables; explicit vs implicit measures, explicit needed for
  MDX clients such as Analyze in Excel.
- Set and use date tables in Power BI Desktop
  https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables
  fetched 2026-12-12 (last updated 2025-10-23). Tag "Date tables". Gave: marking validates a
  Date or Date/Time column with unique, non-null, contiguous values and one timestamp; marking
  removes the auto date/time tables; must mark for Classic time intelligence or integer date
  keys.
- Design guidance for date tables in Power BI Desktop
  https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables
  fetched 2026-12-12 (last updated 2024-12-30). Tag "Date table guidance". Gave: CALENDAR takes
  a start and end date; CALENDARAUTO returns full fiscal years, with the exact date selection
  defined by the function reference below; date table spans full years; auto date/time cannot be one table that
  filters many tables; clone a date table with a calculated table for role-playing.

- Microsoft Learn, CALENDARAUTO function, read 2026-12-24, exact exclusions for calculated columns and calculated tables and range expansion to fiscal years. https://learn.microsoft.com/en-us/dax/calendarauto-function-dax/

## DAX (DAX)

- Use calculation options in Power BI Desktop
  https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options
  fetched 2026-12-12 (last updated 2025-11-04). Tag "Calc options". Gave: calculated columns
  evaluate at refresh, are stored and grow the model, use row context; measures evaluate on
  demand in filter context; calculated tables recalc when their source tables refresh; a value
  used in a slicer, filter, row or column needs a column, not a measure or visual calculation.
- Visual calculations overview
  https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-visual-calculations-overview
  fetched 2026-12-12 (last updated 2026-10-14). Tag "Visual calcs". Gave: stored on the visual,
  reference only fields on the visual; RUNNINGSUM, MOVINGAVERAGE, PREVIOUS, COLLAPSE, COLLAPSEALL,
  EXPAND; Axis defaults to ROWS, Reset default NONE, HIGHESTPARENT and LOWESTPARENT; hidden fields
  stay usable; no RELATED or USERELATIONSHIP; not supported in slicers and several AI visuals;
  cannot be pinned to dashboards; exports exclude them.
- Use quick measures for common and powerful calculations
  https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-quick-measures
  fetched 2026-12-12 (last updated 2025-09-15). Tag "Quick measures". Gave: categories;
  generated DAX is visible and editable; time intelligence quick measures not available in
  DirectQuery; imported custom date tables must be marked.
- DAX glossary
  https://learn.microsoft.com/en-us/dax/dax-glossary
  fetched 2026-12-12. Tag "DAX glossary". Gave: row context for calculated columns and
  iterators; filter context for measures; BLANK + 20 = 20; time intelligence functions modify the
  date filter context; explicit measures needed for MDX such as Analyze in Excel.
- CALCULATE function (DAX)
  https://learn.microsoft.com/en-us/dax/calculate-function-dax
  fetched 2026-12-12 (last updated 2026-08-04). Tag "DAX CALCULATE". Gave: Boolean filters use
  one table's columns and cannot reference measures; a filter on a column already filtered
  overwrites it unless wrapped in KEEPFILTERS; REMOVEFILTERS recommended over ALL; ALLEXCEPT;
  USERELATIONSHIP and CROSSFILTER as modifiers; CALCULATE without filters performs context
  transition; percent-of-total pattern with REMOVEFILTERS.
- Filter functions (DAX)
  https://learn.microsoft.com/en-us/dax/filter-functions-dax
  fetched 2026-12-12. Tag "DAX filter functions". Gave: ALLSELECTED keeps outer filters and
  removes those from the current query's rows and columns; SELECTEDVALUE returns the value only
  when filtered to one distinct value, else the alternate result; LOOKUPVALUE.
- DAX overview
  https://learn.microsoft.com/en-us/dax/dax-overview
  fetched 2026-12-12. Tag "DAX overview". Gave: calculated columns recalc only on refresh;
  RELATED reaches the one side in row context; only one active relationship; RLS filters follow
  the active relationship; 1 & 2 returns "12" and "1" + "2" returns 3; Currency type has four
  decimal digits.
- DIVIDE function (DAX)
  https://learn.microsoft.com/en-us/dax/divide-function-dax
  fetched 2026-12-12 (last updated 2024-04-25). Tag "DAX DIVIDE". Gave: returns BLANK on divide
  by zero unless an alternate result constant is given.
- Time intelligence functions (DAX)
  https://learn.microsoft.com/en-us/dax/time-intelligence-functions-dax
  fetched 2026-12-12. Tag "DAX time intelligence". Gave: function list; CLOSINGBALANCE and
  OPENINGBALANCE evaluate at the last or first date of the period; SAMEPERIODLASTYEAR shifts one
  year back; mark a date table before using these functions.
- Statistical functions (DAX)
  https://learn.microsoft.com/en-us/dax/statistical-functions-dax
  fetched 2026-12-12. Tag "DAX statistical". Gave: MEDIAN, PERCENTILE.INC (k from 0 to 1),
  RANKX, STDEV.P vs STDEV.S. Count-function blank handling in the fetch summary came from the
  summariser's general knowledge, not the page, so it is left out.
- CLOSINGBALANCEMONTH, TOTALYTD and DATEADD (DAX)
  https://learn.microsoft.com/en-us/dax/closingbalancemonth-function-dax
  https://learn.microsoft.com/en-us/dax/totalytd-function-dax
  https://learn.microsoft.com/en-us/dax/dateadd-function-dax
  fetched 2026-12-12 (last updated 2025-09-16, 2025-09-16, 2025-11-17). Tags "DAX
  CLOSINGBALANCEMONTH", "DAX TOTALYTD", "DAX DATEADD". Gave: month-end inventory example;
  TOTALYTD year_end_date defaults to December 31, "6/30" for a June fiscal year end; DATEADD
  interval is an unquoted enumeration, negative numbers shift back, returns only dates in the
  column, errors on non-contiguous date selections with a date column.
- Create calculation groups in Power BI
  https://learn.microsoft.com/en-us/power-bi/transform-model/calculation-groups
  fetched 2026-12-12 (last updated 2025-11-26). Tag "Calc groups". Gave: created from Model view;
  requires Discourage implicit measures (Power BI asks to turn it on); items use SELECTEDMEASURE;
  apply only to explicit measures; precedence orders several groups; dynamic format strings;
  measures become variant type.

## Reports, usability and storytelling (RPT, USE)

- Drillthrough in Power BI reports
  https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough
  fetched 2026-12-12 (last updated 2026-03-02). Tag "Drillthrough". Gave: field in the
  Drillthrough filters well on the target page; Back button added automatically; the field must
  be in the source visual; drillthrough buttons; cross-report drillthrough needs both reports in
  the same workspace and the option on in the target report, service only.
- Create report tooltips in Power BI
  https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-tooltips
  fetched 2026-12-12 (last updated 2026-07-30). Tag "Report tooltips". Gave: page size Tooltip,
  Tooltip toggle in Page information, Tooltip fields well, Auto vs a chosen page; tooltips are
  not interactive (use drillthrough); screen readers cannot read them; dashboards do not support
  report page tooltips.
- Change how visuals interact in a report
  https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions
  fetched 2026-12-12 (last updated 2026-04-22). Tag "Visual interactions". Gave: Format > Edit
  interactions; Filter, Highlight and None icons; visuals cross-filter and cross-highlight by
  default; line charts, scatter charts and maps cannot be cross-highlighted; drilling does not
  affect other visuals unless Apply drill down filters to is set to Entire page.
- Overview of slicers in Power BI
  https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers
  fetched 2026-12-12 (last updated 2026-10-19). Tag "Slicers". Gave: Sync slicers pane on the
  View ribbon with Sync and Visible columns; synced but hidden slicer still filters; group name
  under Advanced options syncs separate slicers; Select all then clearing items becomes an is not
  filter; relative date selections recalculate at each load; Edit interactions None.
- Create page and bookmark buttons (bookmarks)
  https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-bookmarks
  fetched 2026-12-12 (last updated 2026-01-27). Tag "Bookmarks". Gave: what a bookmark captures
  (page, filters, slicers, sort, drill location, Selection pane visibility, spotlight); Data,
  Display, Current page, All or Selected visuals options; bookmarks store state not position;
  adding a slicer clears it in existing bookmarks; personal bookmarks in the service; Ctrl and
  select to follow a button in editing.
- Create buttons in Power BI reports
  https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-buttons
  fetched 2026-12-12 (last updated 2025-12-01). Tag "Buttons". Gave: action types Back,
  Bookmark, Drill through, Page navigation, Bookmark navigation, Q&A, Web URL, Apply or Clear all
  slicers; Disabled state applies to drillthrough buttons.
- Automatic page refresh in Power BI
  https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-automatic-page-refresh
  fetched 2026-12-12 (last updated 2026-01-27). Tag "Auto page refresh". Gave: Import does not
  support it; fixed interval default 30 minutes; shared capacity minimum 30 minutes; change
  detection only on Premium, Fabric or PPU and one change detection measure per model.
- Personalize visuals in a report
  https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-personalize-visuals
  fetched 2026-12-12 (last updated 2026-06-29). Tag "Personalize visuals". Gave: readers change
  visual type, swap fields, change aggregation without edit permission; enabled in Report
  settings, per page and per visual; saved with personal bookmarks; perspectives are not
  security; not on phones.
- Design Power BI reports for accessibility
  https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports
  fetched 2026-12-12 (last updated 2026-08-31). Tag "Accessibility". Gave: alt text limit 250
  characters, dynamic alt text with a measure; tab order in the Selection pane, hiding decorative
  items; 4.5:1 contrast; markers per series; Alt+Shift+F11 shows the data table; sort order
  matters for Show data.
- Mobile-optimized reports overview
  https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-create-mobile-optimized-report-about
  fetched 2026-12-12 (last updated 2026-04-22). Tag "Mobile layout". Gave: mobile layout shows
  in portrait in the iOS and Android apps, landscape shows the standard view, browsers always
  show standard; auto-create; publishing the report publishes the mobile layout.
- Conditional formatting in tables and visuals
  https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-conditional-formatting
  fetched 2026-12-12 (last updated 2026-07-22). Tag "Conditional formatting". Gave: tables and
  matrices take background, font colour, data bars, icons, web URLs; styles Gradient, Rules,
  Field value; percentages in rules entered as decimals with Number; field value measure returns
  text colour names or hex; gradients need numeric values, rules accept text.
- Use report themes in Power BI Desktop
  https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes
  fetched 2026-12-12 (last updated 2026-09-29). Tag "Report themes". Gave: themes apply to the
  whole report; individually formatted visuals keep their formatting until Reset to default;
  import a JSON theme from the Design ribbon; Download theme exports JSON; dataColors.

## Patterns and trends (RPT)

- Use the Analytics pane in Power BI
  https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane
  fetched 2026-12-12 (last updated 2026-02-06). Tag "Analytics pane". Gave: forecast and
  anomalies on line charts only, needing time data; error bars by field (absolute or relative)
  or by percentage on bar, column and line visuals; symmetry shading on scatter; trend line needs
  time data; percentile line needs imported data or a supported live connection.
- Key influencers visual
  https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers
  fetched 2026-12-12 (last updated 2026-08-24). Tag "Key influencers". Gave: Analyze, Explain
  by, Expand by; Key influencers and Top segments tabs; logistic regression for categorical,
  linear for numeric; measures always continuous; not with DirectQuery or live connection to
  Analysis Services; explain-by field at a finer grain errors.
- Decomposition tree visual
  https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-decomposition-tree
  fetched 2026-12-12 (last updated 2026-07-23). Tag "Decomposition tree". Gave: Analyze must be
  a measure or aggregate; AI splits High value and Low value with a light bulb; Absolute vs
  Relative analysis; locked levels; top 10 values per level, 50 levels.
- Anomaly detection
  https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-anomaly-detection
  fetched 2026-12-12 (last updated 2026-07-23). Tag "Anomaly detection". Gave: line charts with
  time series on the axis only; no legend, multiple values or secondary values; at least four
  points; sensitivity; expected range; Explain by fields; forecast and reference lines do not
  work with it.
- Overview of visualizations in Power BI
  https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualizations-overview
  fetched 2026-12-12. Tag "Visuals overview". Gave: paginated report visual for pixel-perfect,
  print-ready, multi-page tables; waterfall shows a running total of additions and subtractions;
  scatter plots two numeric values, bubble adds size; gauge shows one value against a goal; Q&A
  visual scheduled for deprecation in December 2026 (left out of questions).

## Manage and secure Power BI (MNG)

- Workspaces in Power BI
  https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-new-workspaces
  fetched 2026-12-12 (last updated 2026-08-24). Tag "Workspaces". Gave: four roles; security
  groups, distribution lists and Microsoft 365 groups can hold roles; contact list.
- Roles in workspaces in Power BI
  https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces
  fetched 2026-12-12 (last updated 2026-02-24). Tag "Workspace roles". Gave: the capability
  matrix: only Admin updates or deletes the workspace and removes users; Member adds users with
  lower permission, publishes and unpublishes the app, allows resharing; Contributor creates and
  edits content, schedules refresh, updates the app only if the Admin allows; Viewer views and
  interacts, needs Build for Analyze in Excel; Members cannot remove users or change roles.
- Publish an app in Power BI
  https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps
  fetched 2026-12-12 (last updated 2026-10-02). Tag "Apps". Gave: one app per workspace, up to
  25 audiences; workspace changes reach the app only after Update app; content added later is
  hidden by default for audiences; viewers need Pro or PPU unless the workspace is on Premium or
  F64 or larger; Build permission settings per app.
- Share Power BI reports and dashboards
  https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards
  fetched 2026-12-12 (last updated 2026-04-22). Tag "Sharing". Gave: sharer and recipient need
  Pro or PPU unless content is on capacity; reshare on by default; Build excluded by default for
  links; People in your organization links exclude guests; sharing a report gives read on its
  semantic model; hiding tables or pages is not security; direct sharing vs apps vs workspaces.
- Data refresh in Power BI
  https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data
  fetched 2026-12-12 (last updated 2026-09-18). Tag "Data refresh". Gave: only Import models
  need data refresh; gateway needed for sources Power BI cannot reach directly, not for cloud
  sources such as Azure SQL Database, and for the cloud source too when mixed in one query; one
  gateway per semantic model; personal gateway for one user; 8 a day shared, 48 on Premium, PPU
  or Fabric; 2 hours shared, 5 hours Premium; Refresh now not counted; pause after two months
  without visits.
- Configure scheduled refresh
  https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh
  fetched 2026-12-12 (last updated 2026-02-27). Tag "Scheduled refresh". Gave: schedule
  deactivated after four consecutive failures or invalid credentials; refresh starts within 15
  minutes of the slot; enterprise gateway shown only if the user is on the data source Users tab;
  personal gateway needs credentials in Data source credentials.
- Email subscriptions for reports and dashboards
  https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe?tabs=creator
  fetched 2026-12-12 (last updated 2026-10-09). Tag "Subscriptions". Gave: subscribing others
  needs Pro or PPU plus Contributor or higher; full PDF or PowerPoint attachment needs Premium or
  PPU and is reports only; frequencies including After data refresh; up to 24 subscriptions per
  item; email image uses the subscription owner's RLS view; sensitivity labels apply to
  attachments only.
- Row-level security with Power BI
  https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security
  fetched 2026-12-12 (last updated 2026-05-13). Tag "RLS". Gave: RLS applies only to Viewers;
  roles defined in Desktop with Manage roles, members assigned in the service under Security;
  USERPRINCIPALNAME returns user@domain in Desktop, USERNAME returns DOMAIN\user; Test as role;
  Microsoft 365 groups cannot be RLS members; roles are additive; RLS limits rows not columns
  (object-level security for columns); security filter flows one way unless Apply security
  filter in both directions; Analysis Services live connections are secured in the source.
- Manage an on-premises data gateway
  https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-manage
  fetched 2026-12-12 (last updated 2025-06-13). Tag "Gateway manage". Gave little beyond
  gateway admins; gateway rules come from the Data refresh page.

## Could not be confirmed (left out)

- Endorsement (promoted and certified), data alerts on dashboard tiles, dashboard creation and
  pinning rules, sensitivity label inheritance and Direct Lake details: no Microsoft Learn page
  on these was reached within the search budget. No fact on them is on the sheet.
- Group By, grouping and binning, clustering, Copilot report pages and narratives, paginated
  report authoring, export settings and Selection pane grouping beyond tab order: not fetched,
  left out.
- Count-function blank behaviour and auto date/time defaults: only in fetch summaries from
  general knowledge, not on the pages, so left out.

## Left out on purpose

- Fees, Copilot features marked retiring or preview, the Q&A visual (deprecation scheduled
  December 2026), capacity SKU sizes beyond F64, and any limit Microsoft marks preview.

## Score interpretation checked 2026-12-14

[Microsoft exam scoring](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports) explains why a scaled score cannot be read as a percentage correct. The practice target belongs to Tigertest.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://learn.microsoft.com/en-us/dax/removefilters-function-dax

https://learn.microsoft.com/en-us/dax/allexcept-function-dax

https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive

https://learn.microsoft.com/en-us/power-bi/guidance/report-page-tooltips

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/dax/calculate-function-dax
  PL300-DAX-001, PL300-DAX-003

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/dax/removefilters-function-dax
  PL300-DAX-003

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/dax/allexcept-function-dax
  PL300-DAX-005

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-query/data-privacy-firewall
  PL300-GET-019

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-query/power-query-query-parameters
  PL300-GET-022

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces
  PL300-MNG-006

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security
  PL300-MNG-028

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes
  PL300-RPT-003

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough
  PL300-USE-006, PL300-USE-010

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-tooltips
  PL300-USE-009

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers
  PL300-USE-012

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/dax/statistical-functions-dax
  PL300-DAX-013

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/dax/totalytd-function-dax
  PL300-DAX-016

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive
  PL300-MOD-004

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-bi/guidance/report-page-tooltips
  PL300-USE-010

- Microsoft Learn, Power BI and Power Query, read 2026-12-21. https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions
  PL300-RPT-012
