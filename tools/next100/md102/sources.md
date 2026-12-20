# Microsoft MD-102, December 20, 2026

All practice questions are original. No Microsoft assessment or practice items are used.

## Outline and format

- Study guide for Exam MD-102: Managing and Securing Microsoft 365 Endpoints by using Intune (guide), fetched 2026-12-20. October 27, 2026 skills and domain weights. https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/md-102
- Microsoft 365 Certified: Endpoint Administrator Associate - Certifications (cert), fetched 2026-12-20. 100 minutes and possible interactive components. https://learn.microsoft.com/en-us/credentials/certifications/modern-desktop/
- Exam scoring and score reports (score), fetched 2026-12-20. Passing score and scale. https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports

The official domains receive 12, 14, 9, 9 and 6 places per practice form, respectively. All five shares fall within the October ranges. Microsoft reports technical exam scores on a 1 to 1,000 scale. The practice target of 70% follows the site convention of 700 divided by 1,000. It does not predict the scaled score or imply a raw passing percentage. Microsoft does not specify a fixed item count for this sitting. The practice sets use single answers and omit interactive tasks, score scaling and labs. Legacy WIP is covered only as a troubleshooting case.

## Microsoft technical documentation

The labels below identify the sources used in facts.py. Each fact also names its section. Each citation comes from Microsoft Learn.

- identity (F001 to F001). What are Microsoft Entra registered devices? - Microsoft Entra ID, fetched 2026-12-20. Identity and automatic enrollment. https://learn.microsoft.com/en-us/entra/identity/devices/concept-device-registration
- join (F002 to F004). What is a Microsoft Entra joined device? - Microsoft Entra ID, fetched 2026-12-20. Identity and automatic enrollment. https://learn.microsoft.com/en-us/entra/identity/devices/concept-directory-join
- enrol (F005 to F009). Enable MDM automatic enrollment for Windows - Microsoft Intune, fetched 2026-12-20. Identity and automatic enrollment. https://learn.microsoft.com/en-us/intune/device-enrollment/windows/enable-automatic-mdm
- apple (F010 to F015). Set up automated device enrollment (ADE) for iOS/iPadOS - Microsoft Intune, fetched 2026-12-20. Apple and Android enrollment. https://learn.microsoft.com/en-us/intune/device-enrollment/apple/setup-automated-ios
- android (F016 to F020). Step 5 - Enroll devices in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Apple and Android enrollment. https://learn.microsoft.com/en-us/intune/device-enrollment/enroll-devices
- roles (F021 to F026). Use role-based access control (RBAC) and scope tags for distributed IT - Microsoft Intune, fetched 2026-12-20. Delegated administration and compliance. https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/scope-tags
- maa (F027 to F028). Use Multi Admin Approval in Intune - Microsoft Intune, fetched 2026-12-20. Delegated administration and compliance. https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/multi-admin-approval
- compliance (F029 to F031). Device compliance policies in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Delegated administration and compliance. https://learn.microsoft.com/en-us/intune/device-security/compliance/overview
- laps (F032 to F035). Deploy Intune Policies to Manage Windows LAPS - Microsoft Intune, fetched 2026-12-20. Delegated administration and compliance. https://learn.microsoft.com/en-us/intune/device-security/laps/deploy-policy
- ap (F036 to F039). Compare Windows Autopilot device preparation and Windows Autopilot, fetched 2026-12-20. Windows provisioning. https://learn.microsoft.com/en-us/autopilot/device-preparation/compare
- self (F040 to F043). Windows Autopilot Self-deploying Mode, fetched 2026-12-20. Windows provisioning. https://learn.microsoft.com/en-us/autopilot/self-deploying
- user (F044 to F046). Windows Autopilot User-Driven Mode, fetched 2026-12-20. Windows provisioning. https://learn.microsoft.com/en-us/autopilot/user-driven
- esp (F047 to F051). Set up the Enrollment Status Page in the admin center copy - Microsoft Intune, fetched 2026-12-20. Windows provisioning. https://learn.microsoft.com/en-us/intune/device-enrollment/windows/setup-status-page
- cloud (F052 to F055). Provisioning in Windows 365, fetched 2026-12-20. Windows provisioning. https://learn.microsoft.com/en-us/windows-365/enterprise/provisioning
- filters (F056 to F058). Create assignment filters in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Device configuration and filters. https://learn.microsoft.com/en-us/intune/fundamentals/filters/overview
- kiosk (F059 to F059). Kiosk settings for Windows in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Device configuration and filters. https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-kiosk-settings-windows
- epm (F060 to F066). Learn about using Endpoint Privilege Management with Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Privilege management and certificates. https://learn.microsoft.com/en-us/intune/epm/overview
- pki (F067 to F071). Microsoft Cloud PKI for Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Privilege management and certificates. https://learn.microsoft.com/en-us/intune/cloud-pki/
- help (F072 to F074). Use Remote Help to Assist Users Authenticated by your Organization - Microsoft Intune, fetched 2026-12-20. Support and wipe actions. https://learn.microsoft.com/en-us/intune/remote-help/
- remote (F075 to F077). Wipe devices with Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Support and wipe actions. https://learn.microsoft.com/en-us/intune/device-management/actions/wipe
- antivirus (F078 to F078). Manage antivirus settings with endpoint security policies in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Endpoint hardening. https://learn.microsoft.com/en-us/intune/device-configuration/endpoint-security/antivirus
- bit (F079 to F083). Encrypt Windows devices with BitLocker using Intune - Microsoft Intune, fetched 2026-12-20. Endpoint hardening. https://learn.microsoft.com/en-us/intune/device-configuration/endpoint-security/encrypt-bitlocker-windows
- fire (F084 to F086). Manage firewall settings with endpoint security policies in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Endpoint hardening. https://learn.microsoft.com/en-us/intune/device-configuration/endpoint-security/firewall
- asr (F087 to F089). Manage attack surface reduction settings with Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Endpoint hardening. https://learn.microsoft.com/en-us/intune/device-configuration/endpoint-security/attack-surface-reduction
- baseline (F090 to F091). Learn about Intune security baselines for Windows devices - Microsoft Intune, fetched 2026-12-20. Baselines and Defender. https://learn.microsoft.com/en-us/intune/device-security/security-baselines/overview
- mde (F092 to F093). Integrate Microsoft Defender for Endpoint with Intune for Device Compliance - Microsoft Intune, fetched 2026-12-20. Baselines and Defender. https://learn.microsoft.com/en-us/intune/device-security/microsoft-defender/overview
- appcontrol (F094 to F095). Manage Approved Apps for Windows Devices with App Control for Business Policy and Managed Installers in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Baselines and Defender. https://learn.microsoft.com/en-us/intune/device-configuration/endpoint-security/manage-app-control
- feature (F096 to F097). Manage Windows Feature Updates - Microsoft Intune, fetched 2026-12-20. Platform updates. https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-feature-updates
- rings (F098 to F100). Manage Windows Update Ring Policies - Microsoft Intune, fetched 2026-12-20. Platform updates. https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings
- update (F101 to F101). Manage Windows quality updates - Microsoft Intune, fetched 2026-12-20. Platform updates. https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-quality-updates
- do (F102 to F103). Delivery Optimization reference, fetched 2026-12-20. Platform updates. https://learn.microsoft.com/en-us/windows/deployment/do/waas-delivery-optimization-reference
- ios (F104 to F106). Configure Update Policies for Apple Devices - Microsoft Intune, fetched 2026-12-20. Platform updates. https://learn.microsoft.com/en-us/intune/device-updates/apple/
- apps (F107 to F111). Win32 App Management in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Windows app packaging and detection. https://learn.microsoft.com/en-us/intune/app-management/deployment/win32
- req (F112 to F114). Add and Assign Win32 Apps to Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Windows app packaging and detection. https://learn.microsoft.com/en-us/intune/app-management/deployment/add-win32
- delivery (F115 to F120). Assign Apps to Groups in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Distribution and quiet time. https://learn.microsoft.com/en-us/intune/app-management/deployment/assign-groups
- quiet (F121 to F122). Create Quiet Time Policies in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Distribution and quiet time. https://learn.microsoft.com/en-us/intune/app-management/protection/configure-quiet-time
- m365 (F123 to F125). Add Microsoft 365 Apps to Windows Devices Using Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Distribution and quiet time. https://learn.microsoft.com/en-us/intune/app-management/deployment/add-microsoft-365-windows
- config (F126 to F129). App Configuration Policies for Microsoft Intune - Microsoft Intune, fetched 2026-12-20. App configuration and protection. https://learn.microsoft.com/en-us/intune/app-management/configuration/overview
- mam (F130 to F133). App Protection Policies Overview - Microsoft Intune, fetched 2026-12-20. App configuration and protection. https://learn.microsoft.com/en-us/intune/app-management/protection/overview
- tunnel (F134 to F134). Learn about using Microsoft Tunnel with Mobile Application Management - Microsoft Intune, fetched 2026-12-20. App configuration and protection. https://learn.microsoft.com/en-us/intune/device-security/microsoft-tunnel/mam
- ps (F135 to F152). Add PowerShell Scripts to Windows Devices in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Automation and compliance. https://learn.microsoft.com/en-us/intune/device-management/tools/run-powershell-scripts-windows
- graph (F139 to F139). Working with Intune in Microsoft Graph - Microsoft Graph v1.0, fetched 2026-12-20. Automation and compliance. https://learn.microsoft.com/en-us/graph/api/resources/intune-graph-overview?view=graph-rest-1.0
- remediate (F140 to F141). Use Remediations to Detect and Fix Support Issues - Microsoft Intune, fetched 2026-12-20. Automation and compliance. https://learn.microsoft.com/en-us/intune/device-management/tools/deploy-remediations
- custom (F142 to F143). Use custom compliance settings in Microsoft Intune - Microsoft Intune, fetched 2026-12-20. Automation and compliance. https://learn.microsoft.com/en-us/intune/device-security/compliance/custom-settings
- startup (F144 to F145). Startup Performance Report in Endpoint Analytics - Microsoft Intune, fetched 2026-12-20. Monitoring and investigation. https://learn.microsoft.com/en-us/intune/endpoint-analytics/startup-performance
- reliable (F146 to F146). Application Reliability Report in Endpoint Analytics - Microsoft Intune, fetched 2026-12-20. Monitoring and investigation. https://learn.microsoft.com/en-us/intune/endpoint-analytics/app-reliability
- tenant (F147 to F148). About the Microsoft Intune Tenant Status Page - Microsoft Intune, fetched 2026-12-20. Monitoring and investigation. https://learn.microsoft.com/en-us/intune/governance/tenant-status
- query (F149 to F150). Device Query - Microsoft Intune, fetched 2026-12-20. Monitoring and investigation. https://learn.microsoft.com/en-us/intune/advanced-analytics/device-query
- copilot (F151 to F151). Security Copilot in Intune features overview - Microsoft Intune, fetched 2026-12-20. Monitoring and investigation. https://learn.microsoft.com/en-us/intune/copilot/
