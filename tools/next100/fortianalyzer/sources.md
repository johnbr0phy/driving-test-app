# Fortinet NSE 5 - FortiAnalyzer 7.6 Analyst

All questions are original. Tigertest used Fortinet's published objectives and product
documentation. No course quizzes, exam samples or third-party practice tests were used.

## Exam scope and version

- [Fortinet Training Institute, FortiAnalyzer Analyst](https://training.fortinet.com/local/staticpage/view.php?page=fortianalyzer_analyst_exam), fetched 2026-12-26. Available through Pearson in English and Japanese. The exam uses FortiAnalyzer 7.6, with 30 to 35 questions in 65 minutes and pass or fail scoring. The page gives no passing percentage or end date. It recommends six months to one year of experience with FortiGate and FortiAnalyzer.
- [NSE exam release notices](https://helpdesk.training.fortinet.com/support/solutions/articles/73000659982-nse-exam-release-notices-new-and-discontinued-exams), fetched 2026-12-26. The November FortiAnalyzer 7.6 Administrator listing is a separate exam. The notices do not announce retirement of the 7.6 Analyst exam.
- [NSE 5 in Security Operations](https://training.fortinet.com/local/staticpage/view.php?page=nse_5_security_operations), fetched 2026-12-26. The active exam directory includes NSE 5 FortiAnalyzer Analyst. This track uses multiple choice and drag-and-drop.
- [FortiAnalyzer 7.6.9 release notes](https://fortinetweb.s3.amazonaws.com/docs.fortinet.com/v2/attachments/9b431568-e847-11f1-831c-8acd96f18539/fortianalyzer-v7.6.9-release-notes.pdf), fetched 2026-12-26. December 17 revision. Checked changes, special notices, known issues and resolved issues for the 7.6 branch.
- [FortiAnalyzer 7.6 New Features Guide](https://fortinetweb.s3.amazonaws.com/docs.fortinet.com/v2/attachments/2a33f5f3-21d7-11ef-8c42-fa163e15d75b/FortiAnalyzer-7.6-New_Features_Guide.pdf), fetched 2026-12-26. December 1 revision. See log ingestion and parsers, automation, event handlers, incident handling, Log View and reports. Starting with 7.6.2 the GUI combines basic and correlation handlers and adds options for SIEM data.
- [FortiAnalyzer 7.6.9 Administration Guide](https://fortinetweb.s3.amazonaws.com/docs.fortinet.com/v2/attachments/9b4333c5-e847-11f1-831c-8acd96f18539/FortiAnalyzer-7.6.9-Administration_Guide.pdf), fetched 2026-12-26. November 30 revision. Cross-check for behaviour that varies by patch, including the log parser workflow, event handlers and incident reporting.
- [FortiAnalyzer 7.6.0 Administration Guide](https://fortinetweb.s3.amazonaws.com/docs.fortinet.com/v2/attachments/0c40aafe-2da3-11ef-8c42-fa163e15d75b/FortiAnalyzer-7.6.0-Administration_Guide.pdf), fetched 2026-12-26. April 2 revision. The exam specifies the 7.6 family and names this guide series. Our practice scenarios use the base release explicitly. We checked the 114 topic links below and compared them with later 7.6 guidance.
- [Fortinet, What Is a Security Operations Center?](https://www.fortinet.com/resources/cyberglossary/what-is-soc), fetched 2026-12-26. Roles, triage responsibilities and the objective of visibility across connected assets. Facts F052 and F053.
- [Fortinet, Rock the SOC 101](https://www.fortinet.com/content/dam/fortinet/assets/white-papers/security-operations.pdf), fetched 2026-12-26. Page 3 gives an example staffing model. Actual job titles and assignments vary. Fact F054.

- [FortiAnalyzer Analyst course](https://training.fortinet.com/local/staticpage/view.php?page=library_fortianalyzer-analyst), fetched 2026-12-26. The public course outline confirms practical work with FortiAI, log analysis and playbooks.

## Practice format and coverage

Fortinet gives ranges of 15-25% for features and components, 25-35% for log analysis,
25-35% for SOC operation and automation, and 20-30% for reports. Scaling the four
midpoints to 50 by largest remainder gives 10, 14, 14 and 12 questions respectively.
Each of the four practice tests uses single-answer items and reports a raw score.

## FortiAnalyzer 7.6.0 Administration Guide by topic

- "Analyzer mode", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/15523/analyzer-mode , fetched 2026-12-26. Fact F001.
- "Collector mode", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/227478/collector-mode , fetched 2026-12-26. Fact F002.
- "Analyzer and collector feature comparison", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/412125/analyzer-and-collector-feature-comparison , fetched 2026-12-26. Fact F003.
- "Analyzer collector collaboration", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/312644/analyzer-collector-collaboration , fetched 2026-12-26. Fact F004.
- "Event handlers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/444315/event-handlers , fetched 2026-12-26. Facts F005, F153, F201, F222, F225, F233.
- "Fetching logs from the collector to the analyzer", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/678977/fetching-logs-from-the-collector-to-the-analyzer , fetched 2026-12-26. Fact F006.
- "Fortianalyzer fabric", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/693311/fortianalyzer-fabric , fetched 2026-12-26. Fact F007.
- "Fortinet security fabric", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/798229/fortinet-security-fabric , fetched 2026-12-26. Fact F008.
- "Security fabric traffic log to utm log correlation", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/767294/security-fabric-traffic-log-to-utm-log-correlation , fetched 2026-12-26. Facts F009, F010, F011, F012.
- "Security fabric adoms", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/448471/security-fabric-adoms , fetched 2026-12-26. Fact F013.
- "Adding a fortigate using security fabric authorization", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/13897/adding-a-fortigate-using-security-fabric-authorization , fetched 2026-12-26. Fact F015.
- "Types of logs collected for each device", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/401159/types-of-logs-collected-for-each-device , fetched 2026-12-26. Facts F016, F035, F036, F037, F038, F122.
- "Log groups", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/274181/log-groups , fetched 2026-12-26. Facts F017, F018.
- "Analytics and archive logs", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/761825/analytics-and-archive-logs , fetched 2026-12-26. Facts F019, F020, F022, F023, F024.
- "Data policy and automatic deletion", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/531107/data-policy-and-automatic-deletion , fetched 2026-12-26. Facts F021, F025.
- "Automatic deletion", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/87802/automatic-deletion , fetched 2026-12-26. Facts F026, F027.
- "Siem log parsers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/353514/siem-log-parsers , fetched 2026-12-26. Facts F028, F029, F031, F032, F033, F034.
- "Log fetching", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/651442/log-fetching , fetched 2026-12-26. Facts F039, F040, F041, F042, F043.
- "Log forwarding", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/621804/log-forwarding , fetched 2026-12-26. Fact F044.
- "Importing a log file", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/982164/importing-a-log-file , fetched 2026-12-26. Facts F045, F047, F048.
- "Creating administrator profiles for incident event management", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/110235/creating-administrator-profiles-for-incident-event-management , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "User and endpoint id log fields", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/564377/user-and-endpoint-id-log-fields , fetched 2026-12-26. Facts F050, F051.
- "Filtering messages", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/368629/filtering-messages , fetched 2026-12-26. Facts F101, F102, F103, F104, F105, F106, F107, F108, F109, F110, F111, F112, F113, F114.
- "Viewing historical and real time logs", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/294662/viewing-historical-and-real-time-logs , fetched 2026-12-26. Fact F115.
- "Viewing raw and formatted logs", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/70936/viewing-raw-and-formatted-logs , fetched 2026-12-26. Fact F116.
- "Custom views", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/199356/custom-views , fetched 2026-12-26. Fact F117.
- "Log view and log quota management", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/584585/log-view-and-log-quota-management , fetched 2026-12-26. Facts F119, F121.
- "Log browse", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/355632/log-browse , fetched 2026-12-26. Fact F120.
- "Logs used for fortiview", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/489325/logs-used-for-fortiview , fetched 2026-12-26. Fact F123.
- "Fortiview", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/45892/fortiview , fetched 2026-12-26. Fact F124.
- "Enabling and disabling fortiview", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/875192/enabling-and-disabling-fortiview , fetched 2026-12-26. Facts F125, F126.
- "Viewing related logs", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/248128/viewing-related-logs , fetched 2026-12-26. Fact F127.
- "Exporting filtered summaries", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/484999/exporting-filtered-summaries , fetched 2026-12-26. Facts F128, F129, F130.
- "Creating custom views for fortiview", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/481311/creating-custom-views-for-fortiview , fetched 2026-12-26. Fact F131.
- "Customizing the monitors dashboard", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/711505/customizing-the-monitors-dashboard , fetched 2026-12-26. Facts F132, F133.
- "Monitors", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/790216/monitors , fetched 2026-12-26. Fact F134.
- "Viewing fortiview dashboards", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/570191/viewing-fortiview-dashboards , fetched 2026-12-26. Facts F135, F136, F137.
- "Local threat research", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/547200/local-threat-research , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "Fortiview monitors", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/855747/fortiview-monitors , fetched 2026-12-26. Fact F139.
- "Understanding ioc entries", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/836076/understanding-ioc-entries , fetched 2026-12-26. Facts F140, F141, F148.
- "Viewing indicators of compromise", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/137635/viewing-indicators-of-compromise , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "Managing an ioc rescan policy", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/523678/managing-an-ioc-rescan-policy , fetched 2026-12-26. Facts F144, F145, F147, F151, F152.
- "Working with ioc information", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/97767/working-with-ioc-information , fetched 2026-12-26. Fact F149.
- "Acknowledging events", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/279730/acknowledging-events , fetched 2026-12-26. Fact F154.
- "All events", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/406975/all-events , fetched 2026-12-26. Fact F155.
- "Filtering events", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/850086/filtering-events , fetched 2026-12-26. Fact F156.
- "Understanding event statuses", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/337904/understanding-event-statuses , fetched 2026-12-26. Facts F157, F158, F159.
- "Default event views", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/172764/default-event-views , fetched 2026-12-26. Facts F160, F161.
- "Event monitor", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/411889/event-monitor , fetched 2026-12-26. Fact F162.
- "Mitre att ck", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/93928/mitre-att-ck , fetched 2026-12-26. Facts F163, F164, F165, F166.
- "Threat hunting", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/953598/threat-hunting , fetched 2026-12-26. Facts F167, F168, F169.
- "Outbreak alerts", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/658619/outbreak-alerts , fetched 2026-12-26. Facts F171, F172, F173.
- "Log insert lag time widget", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/29774/log-insert-lag-time-widget , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "Dashboards", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/880941/dashboards , fetched 2026-12-26. Fact F176.
- "Log storage information", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/62269/log-storage-information , fetched 2026-12-26. Facts F177, F178.
- "Enabling event handlers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/57329/enabling-event-handlers , fetched 2026-12-26. Fact F202.
- "Cloning event handlers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/267320/cloning-event-handlers , fetched 2026-12-26. Fact F203.
- "Managing event handlers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/637987/managing-event-handlers , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "Resetting predefined event handlers to factory defaults", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/685612/resetting-predefined-event-handlers-to-factory-defaults , fetched 2026-12-26. Fact F205.
- "Importing and exporting event handlers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/422869/importing-and-exporting-event-handlers , fetched 2026-12-26. Facts F206, F207.
- "Creating a custom event handler", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/348606/creating-a-custom-event-handler , fetched 2026-12-26. Facts F208, F209, F210, F211, F212, F213, F214, F215, F216, F217, F218.
- "Using the generic text filter", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/157132/using-the-generic-text-filter , fetched 2026-12-26. Facts F219, F220, F221.
- "Predefined event handlers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/778986/predefined-event-handlers , fetched 2026-12-26. Fact F223.
- "Creating a custom correlation handler", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/199291/creating-a-custom-correlation-handler , fetched 2026-12-26. Facts F226, F227, F228, F229, F230.
- "Predefined correlation handlers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/143602/predefined-correlation-handlers , fetched 2026-12-26. Fact F231.
- "Creating data selectors", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/910266/creating-data-selectors , fetched 2026-12-26. Facts F232, F235.
- "Assigning subnet filters to event handlers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/161007/assigning-subnet-filters-to-event-handlers , fetched 2026-12-26. Facts F236, F237.
- "Creating notification profiles", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/285829/creating-notification-profiles , fetched 2026-12-26. Facts F238, F286.
- "Raising an incident", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/347975/raising-an-incident , fetched 2026-12-26. Fact F239.
- "Managing incidents", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/641926/managing-incidents , fetched 2026-12-26. Fact F240.
- "Analyzing an incident", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/813113/analyzing-an-incident , fetched 2026-12-26. Facts F243, F244, F246, F267, F359, F362.
- "Configuring incident settings", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/676433/configuring-incident-settings , fetched 2026-12-26. Fact F245.
- "Managing indicators", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/254348/managing-indicators , fetched 2026-12-26. Facts F247, F253.
- "Indicator enrichment", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/646282/indicator-enrichment , fetched 2026-12-26. Facts F248, F249, F250, F251, F252.
- "Playbook triggers and tasks", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/592522/playbook-triggers-and-tasks , fetched 2026-12-26. Facts F255, F256, F257, F258, F284.
- "Configuring tasks using variables", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/763118/configuring-tasks-using-variables , fetched 2026-12-26. Facts F259, F260, F261.
- "Playbook monitor", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/539412/playbook-monitor , fetched 2026-12-26. Fact F262.
- "Importing and exporting playbooks", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/949810/importing-and-exporting-playbooks , fetched 2026-12-26. Facts F264, F265.
- "Playbooks", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/28682/playbooks , fetched 2026-12-26. Fact F266.
- "Configuring connectors for automation", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/768287/configuring-connectors-for-automation , fetched 2026-12-26. Facts F268, F269, F270, F271, F272, F273, F275.
- "Active connectors", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/885830/active-connectors , fetched 2026-12-26. Fact F280.
- "Using the automation stitch for event handlers", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/433192/using-the-automation-stitch-for-event-handlers , fetched 2026-12-26. Facts F276, F277, F278, F279.
- "Fortiai", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/439379/fortiai , fetched 2026-12-26. Facts F281, F282.
- "Using fortiai", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/541468/using-fortiai , fetched 2026-12-26. Facts F283, F285.
- "Enabling administrator access to fortiai", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/653211/enabling-administrator-access-to-fortiai , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "How charts and macros extract data from logs", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/549259/how-charts-and-macros-extract-data-from-logs , fetched 2026-12-26. Fact F301.
- "Logs used for reports", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/94419/logs-used-for-reports , fetched 2026-12-26. Facts F302, F303.
- "Predefined reports templates charts and macros", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/616445/predefined-reports-templates-charts-and-macros , fetched 2026-12-26. Fact F304.
- "Creating reports from report templates", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/140901/creating-reports-from-report-templates , fetched 2026-12-26. Fact F305.
- "Managing charts", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/843184/managing-charts , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "Managing datasets", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/311291/managing-datasets , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "Managing report templates", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/649280/managing-report-templates , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "Creating report templates", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/222636/creating-report-templates , fetched 2026-12-26. Fact F309.
- "Creating charts", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/90532/creating-charts , fetched 2026-12-26. Fact F310.
- "Creating charts with chart builder", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/16579/creating-charts-with-chart-builder , fetched 2026-12-26. Fact F311.
- "Creating datasets", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/495456/creating-datasets , fetched 2026-12-26. Facts F312, F313.
- "Viewing the sql query of an existing dataset", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/766378/viewing-the-sql-query-of-an-existing-dataset , fetched 2026-12-26. Fact F314.
- "Sql query functions", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/175391/sql-query-functions , fetched 2026-12-26. Facts F315, F316.
- "Reports settings tab", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/227385/reports-settings-tab , fetched 2026-12-26. Facts F319, F320, F321, F322, F324, F337.
- "Creating reports without using a template", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/387553/creating-reports-without-using-a-template , fetched 2026-12-26. Fact F325.
- "Filtering report output", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/128025/filtering-report-output , fetched 2026-12-26. Facts F326, F327, F328, F329, F330.
- "Creating output profiles", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/108255/creating-output-profiles , fetched 2026-12-26. Facts F331, F332, F333.
- "Managing report schedules", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/167495/managing-report-schedules , fetched 2026-12-26. Facts F334, F335.
- "Auto generated reports", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/601818/auto-generated-reports , fetched 2026-12-26. Fact F336.
- "How auto cache works", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/384416/how-auto-cache-works , fetched 2026-12-26. Facts F338, F339, F340, F341.
- "Enabling auto cache", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/86926/enabling-auto-cache , fetched 2026-12-26. Read; no fact kept after the fact gate.
- "Grouping reports", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/56585/grouping-reports , fetched 2026-12-26. Facts F343, F344, F345, F346.
- "Importing and exporting reports", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/490181/importing-and-exporting-reports , fetched 2026-12-26. Facts F347, F348, F349.
- "How adoms affect reports", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/392032/how-adoms-affect-reports , fetched 2026-12-26. Facts F350, F351.
- "Managing reports", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/976863/managing-reports , fetched 2026-12-26. Fact F352.
- "Report guidance", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/385104/report-guidance , fetched 2026-12-26. Fact F353.
- "Retrieving report diagnostic logs", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/477457/retrieving-report-diagnostic-logs , fetched 2026-12-26. Fact F356.
- "Reports", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/136416/reports , fetched 2026-12-26. Fact F358.
- "Adding reports to an incident", https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/991884/adding-reports-to-an-incident , fetched 2026-12-26. Fact F360.

## Limits

The practice questions cover the Analyst objectives. They omit pricing and booking
policies, administrator tasks such as firmware upgrades and RAID, and per-licence quotas.
The training page names the 7.6 family without prescribing a patch. Questions name
the version for reproducibility. Check the documentation for the installed release
before applying a procedure to a live deployment.

```source-review
[
  {
    "kind": "exam",
    "topic": "Availability, format, languages and topic weights",
    "authority": "https://training.fortinet.com/local/staticpage/view.php?page=fortianalyzer_analyst_exam",
    "crossCheck": "https://helpdesk.training.fortinet.com/support/solutions/articles/73000659982-nse-exam-release-notices-new-and-discontinued-exams",
    "edition": "Fortinet NSE 5 - FortiAnalyzer 7.6 Analyst",
    "checked": "2026-12-26",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The active Training Institute listing specifies the 7.6 exam and gives no transition date. The separate Administrator announcement does not supersede the Analyst listing."
  },
  {
    "kind": "product",
    "topic": "Features, Security Fabric, log collection, storage, parsing and normalization",
    "authority": "https://fortinetweb.s3.amazonaws.com/docs.fortinet.com/v2/attachments/0c40aafe-2da3-11ef-8c42-fa163e15d75b/FortiAnalyzer-7.6.0-Administration_Guide.pdf",
    "crossCheck": "https://fortinetweb.s3.amazonaws.com/docs.fortinet.com/v2/attachments/2a33f5f3-21d7-11ef-8c42-fa163e15d75b/FortiAnalyzer-7.6-New_Features_Guide.pdf",
    "edition": "FortiAnalyzer 7.6.0",
    "checked": "2026-12-26",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Fortinet names the 7.6 family without a patch adoption date. Exercises use the 7.6.0 guide for log ingestion and parser behaviour. Later parser updates are outside those scenarios."
  },
  {
    "kind": "guidance",
    "topic": "SOC responsibilities, roles and objectives",
    "authority": "https://www.fortinet.com/resources/cyberglossary/what-is-soc",
    "crossCheck": "https://www.fortinet.com/content/dam/fortinet/assets/white-papers/security-operations.pdf",
    "edition": "Fortinet SOC guidance",
    "checked": "2026-12-26",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current SOC glossary describes analyst triage and the visibility objective. The white paper illustrates a possible distribution of responsibilities. Neither specifies a mandatory effective date."
  },
  {
    "kind": "product",
    "topic": "Log analysis, FortiView, events and incident investigation",
    "authority": "https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/248128/viewing-related-logs",
    "crossCheck": "https://fortinetweb.s3.amazonaws.com/docs.fortinet.com/v2/attachments/9b4333c5-e847-11f1-831c-8acd96f18539/FortiAnalyzer-7.6.9-Administration_Guide.pdf",
    "edition": "FortiAnalyzer 7.6.0",
    "checked": "2026-12-26",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Analyst outline gives no patch adoption schedule. The 7.6.0 guide governs practice, including filters, log views and investigation workflows. The later guide was checked for changes to incident reporting and filters."
  },
  {
    "kind": "product",
    "topic": "SOC automation, handlers, indicators, connectors and playbooks",
    "authority": "https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/444315/event-handlers",
    "crossCheck": "https://fortinetweb.s3.amazonaws.com/docs.fortinet.com/v2/attachments/2a33f5f3-21d7-11ef-8c42-fa163e15d75b/FortiAnalyzer-7.6-New_Features_Guide.pdf",
    "edition": "FortiAnalyzer 7.6.0",
    "checked": "2026-12-26",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The outline names 7.6 without an adoption date for any update. Questions use 7.6.0 handler rules. The 7.6.2 changes to the editor and SIEM support do not apply to these scenarios."
  },
  {
    "kind": "product",
    "topic": "Report creation, scheduling, datasets, delivery and troubleshooting",
    "authority": "https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/384416/how-auto-cache-works",
    "crossCheck": "https://fortinetweb.s3.amazonaws.com/docs.fortinet.com/v2/attachments/9b431568-e847-11f1-831c-8acd96f18539/fortianalyzer-v7.6.9-release-notes.pdf",
    "edition": "FortiAnalyzer 7.6.0",
    "checked": "2026-12-26",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The base guide governs practice. No patch adoption date is specified. The later release notes and patch guide were checked for changes to caching, output and report generation."
  }
]
```
