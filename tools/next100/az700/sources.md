# Microsoft AZ-700, Azure Network Engineer Associate

All questions are original. This independent English practice bank covers Azure networking skills. It has no Microsoft sponsorship or endorsement. The author used public objectives and product documentation. No sample questions, assessments, exam items, candidate recollections, dumps, labs, screenshots, logos or commercial question material were used.

## Exam, current outline and format

- GUIDE [Study guide for Exam AZ-700: Designing and Implementing Microsoft Azure Networking Solutions](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-700), fetched 2026-12-30. English outline, effective date, weights, change log, passing score and links to Azure documentation.
- CREDENTIAL [Microsoft Certified: Azure Network Engineer Associate - Certifications](https://learn.microsoft.com/en-us/credentials/certifications/azure-network-engineer-associate/), fetched 2026-12-30. Current credential, exam duration, interaction, language availability and delivery.
- RETIRED [Exam and assessment lab retirement](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams), fetched 2026-12-30. Exam retirement dates.
- RETCRED [Credential retirement](https://learn.microsoft.com/en-us/credentials/support/credential-retirement), fetched 2026-12-30. Certification sunset list.
- INDEX [Browse Credentials](https://learn.microsoft.com/en-us/credentials/browse/), fetched 2026-12-30. Microsoft Credentials directory.
- CREDLIST [Professional and Technical Credentials and Certifications](https://learn.microsoft.com/en-us/credentials/), fetched 2026-12-30. Certification route and candidate resources.
- FORMAT [Exam duration and exam experience](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience), fetched 2026-12-30. Exam timings and policy on disclosure of item types.
- SCORING [Exam scoring and score reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports), fetched 2026-12-30. Technical score scale and interpretation.

The Azure Network Engineer Associate credential remains available for scheduling. The AZ-700 exam URL resolves to this credential. Its July 29, 2026 page and the study guide agree on all five skill areas. The guide's **Skills measured as of July 27, 2026** and change log govern this English build. The log flags minor revisions to addressing, monitoring and network security groups. Searches of Microsoft Learn for AZ-700, skills measured, updated, retirement and effective dates found the same guide. The linked Microsoft Learn community blog refused access. The guide's own change log, current schedule and both live retirement lists supplied the version and transition checks. Neither retirement list names AZ-700 or this certification among the scheduled 2027 retirements as of the check. Recheck those lists and the English guide before use after any later change.

The individual credential page specifies a proctored assessment with 100 minutes and possible interactive components. The experience page withholds the exact item mix. Microsoft reports technical exam scores from 1 to 1,000 with 700 required to pass. It publishes no equivalent raw percentage for AZ-700. The four untimed 50-item Tigertest forms show raw scores, with one answer per item. They do not simulate Microsoft's scoring, labs, item mix, count or test environment. No booking fee or prediction of success is given.

The five ranges in outline order are 25-30%, 20-25%, 15-20%, 10-15% and 15-20%. The midpoints total 97.5. Normalizing to 50 items and assigning the remaining places by largest remainder yields 14, 12, 9, 6 and 9 items. The 16 objectives in topics.json each appear on each form. Their individual allocations are practice design choices. Coverage samples the published tasks within each group. It does not promise a question on each illustration in the guide.

## Rights and use

- SECURITY [Exam and assessment security policies](https://learn.microsoft.com/en-us/credentials/support/exam-and-assessment-lab-security-policies), fetched 2026-12-30. Confidentiality and prohibited materials.
- AGREEMENT [Microsoft Certification Exam - Candidate Agreement](https://learn.microsoft.com/en-us/credentials/support/certification-exam-candidate-agreement), fetched 2026-12-30. Exam content restrictions.
- BRANDS [Trademark and Brand Guidelines](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks), fetched 2026-12-30. Microsoft trademark attribution and independent use.
- TERMS [Terms of Use](https://learn.microsoft.com/en-us/legal/termsofuse), fetched 2026-12-30. General limitations and separate documentation licenses.
- DOCSREAD [Microsoft Azure Documentation repository introduction](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/README.md), fetched 2026-12-30. Official open-source Azure documentation repository.
- LICENSE [MicrosoftDocs/azure-docs, repository license](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/LICENSE), fetched 2026-12-30. Terms for Microsoft's public Azure documentation.
- LICENSEBRIEF [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/), fetched 2026-12-30. Credit and indication of changes.
- DSOURCE [MicrosoftDocs/azure-docs, virtual network traffic routing source](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/virtual-network/virtual-networks-udr-overview.md), fetched 2026-12-30. Azure routing document, matching the published November 24, 2026 revision.

The Azure product documentation below is by **Microsoft and the MicrosoftDocs/azure-docs contributors**, copyright Microsoft and contributors. Each product page used in the fact sheet links to its source in that repository. The repository publishes its documentation under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The short summaries in facts.py condense, rephrase and select rules from those linked articles. The scenarios, choices and explanations apply those rules to original situations. Microsoft and contributors have not approved these changes. The documentation license does not apply to exams, logos or credential materials. Microsoft's general terms recognize separate documentation licenses. Credential pages are used to identify factual scope and format only. Defender-specific articles outside the verified documentation repository were left out of the fact sheet.

Microsoft, Azure, ExpressRoute and Microsoft Entra are trademarks of the Microsoft group of companies.

## Product changes and scope

- LC26 [Ending Support in 2026 - Microsoft Lifecycle](https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2026), fetched 2026-12-30. Product changes in 2026 including Application Gateway v1.
- LIFECYCLES [Ending Support in 2027 - Microsoft Lifecycle](https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2027), fetched 2026-12-30. Additional Azure changes in 2027, including Front Door classic and legacy WAF configuration.
- IPCHANGE [Upgrade Basic Public IP Address to Standard SKU in Azure](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-basic-upgrade-guidance), fetched 2026-12-30. Basic public IPv4 retirement and Cloud Services exception.
- RETLB [Upgrade from Basic Load Balancer](https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-basic-upgrade-guidance), fetched 2026-12-30. Basic Load Balancer retirement and exceptions.
- LB [Azure Load Balancer SKUs](https://learn.microsoft.com/en-us/azure/load-balancer/skus), fetched 2026-12-30. Supported Standard and Gateway tiers.
- DEFCHANGE [Default Outbound Access in Azure - Azure Virtual Network](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access), fetched 2026-12-30. API-dependent change in the default for new subnets, with existing networks unaffected.
- NEWSNET [What is Azure Virtual Network?](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview), fetched 2026-12-30. VNet capabilities and older generic outbound-access description.
- DNS2 [Azure DNS Overview: Hosting and Resolution](https://learn.microsoft.com/en-us/azure/dns/dns-overview), fetched 2026-12-30. DNS services and hybrid name resolution.
- PZONE [Azure Private DNS: Secure DNS for Virtual Networks](https://learn.microsoft.com/en-us/azure/dns/private-dns-overview), fetched 2026-12-30. Private DNS link registration behavior.
- RS2 [Azure Route Server frequently asked questions](https://learn.microsoft.com/en-us/azure/route-server/route-server-faq), fetched 2026-12-30. Route Server route exchange and failover.
- DDOSO [Azure DDoS Protection Overview](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview), fetched 2026-12-30. Network Protection benefits.
- SSTP [SSTP protocol retirement and connections migration - Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/ikev2-openvpn-from-sstp), fetched 2026-12-30. Dated SSTP end of enablement and end of support for connections on existing gateways.
- NEWVPN [What's new in Azure VPN Gateway?](https://learn.microsoft.com/en-us/azure/vpn-gateway/whats-new), fetched 2026-12-30. Gateway SKU and client retirements.
- P2SC [Configure VPN gateway for P2S certificate authentication: Azure portal - Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-certificate-gateway), fetched 2026-12-30. Point-to-site gateway type and supported authentication.
- EXPRESSBGP [Azure ExpressRoute: Routing requirements](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-routing), fetched 2026-12-30. Peering and prefix limits.
- ERFILTER [Configure route filters for Microsoft peering](https://learn.microsoft.com/en-us/azure/expressroute/how-to-routefilter-portal), fetched 2026-12-30. Route filter requirements.
- WANUPDATES [What's new in Azure Virtual WAN?](https://learn.microsoft.com/en-us/azure/virtual-wan/whats-new), fetched 2026-12-30. Recent changes, preview features, known limitations and client retirement notices.
- LBRULE [Azure Load Balancer Components Overview](https://learn.microsoft.com/en-us/azure/load-balancer/components), fetched 2026-12-30. Load balancer frontend and rule functions.
- AGVER [What is Azure Application Gateway v2?](https://learn.microsoft.com/en-us/azure/application-gateway/overview-v2), fetched 2026-12-30. Application Gateway v2 scaling and v1 retirement.
- AFDFAQ [Azure Front Door Frequently Asked Questions (FAQ)](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-faq), fetched 2026-12-30. Front Door tiers and origin selection.
- PRIVLINK [What is Azure Private Link?](https://learn.microsoft.com/en-us/azure/private-link/private-link-overview), fetched 2026-12-30. Service provider and consumer connectivity.
- SEFAQ [Use private endpoints - Azure Storage](https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints), fetched 2026-12-30. Storage private endpoint addressing and public access behavior.
- SECUR [What is Azure Virtual Network Manager?](https://learn.microsoft.com/en-us/azure/virtual-network-manager/overview), fetched 2026-12-30. Virtual Network Manager grouping and security configurations.
- WATCHER [NSG Flow Logs Overview - Azure Network Watcher](https://learn.microsoft.com/en-us/azure/network-watcher/nsG-flow-logs-overview), fetched 2026-12-30. NSG flow log retirement and replacement.
- FWA [Azure Firewall FAQ](https://learn.microsoft.com/en-us/azure/firewall/firewall-faq), fetched 2026-12-30. Firewall rule collection order.
- FWMGR [What is Azure Firewall Manager?](https://learn.microsoft.com/en-us/azure/firewall-manager/overview), fetched 2026-12-30. Secured virtual hub and VNet policy scope.
- WAG [Upgrade WAF policies for Azure Application Gateway](https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/migrate-policy), fetched 2026-12-30. Application Gateway WAF policy distinction.
- FDWAF [Policy Settings for Web Application Firewall in Azure Front Door](https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/waf-front-door-policy-settings), fetched 2026-12-30. Front Door policy settings and redirect scope.

Product scope is the Azure public cloud and current generally available behavior. Existing apex alias compatibility with Traffic Manager is separate from the current recommendation for Linked Records on new deployments. The date on each document is its stated revision, not a claim that every feature took effect on that day. No common start date applies to rolling documentation. Read service-specific qualifications with each rule. Omit migrations and retired or preview features, including Basic public IP and Load Balancer, legacy VPN gateway SKUs, SSTP transition questions, Application Gateway v1, legacy WAF configuration, Front Door classic, inbound NAT pools v1, NSG flow logs, preview forwarding options and preview Private Link designs. The retirement pages note exceptions for Cloud Services Extended Support. No questions depend on those exceptions. Use current Standard and Premium Front Door, supported v2 application gateways and WAF policies, and VNet flow logs. The March 31, 2027 lifecycle entries for Front Door classic and the old WAF configuration and the September 30, 2027 retirements for NSG flow logs and VM scale set inbound NAT pools concern features outside the bank. The SSTP notice ends support for enabling that protocol on August 31, 2026 and for existing connections on March 31, 2027. No known scheduled change invalidated the retained content at review.

The Firewall Policy processing example in FW depicts parent DNAT collections in the inherited order. FWMANAGER explicitly says NAT collections do not pass to child policies. This bank excludes parent NAT inheritance and tests processing order among applicable collections only. Parent and child priority comparisons use network rules. Front Door managed WAF rules require Premium, and the relative order of custom rules and the Default Rule Set does not describe HTTP DDoS rules.

## Microsoft Azure product documentation

Document keys in facts.py and keysources.json identify these articles. Section titles locate the rules within the dated versions. The bibliography also lists the comparison pages checked for changes.


### IP addressing and subnets

- IP [Azure Virtual Network FAQ](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq), fetched 2026-12-30. Article date 2026-07-08. IP addressing and subnets, DNS, VNet connectivity and routing (F001, F002, F003, F004, F005, F006, F019, F020, F039, F040, F041, F042, F043).
- DELEGATE [Subnet Delegation in Azure Virtual Network](https://learn.microsoft.com/en-us/azure/virtual-network/subnet-delegation-overview), fetched 2026-12-30. Article date 2025-07-28. IP addressing and subnets (F007, F008, F009).
- IPPREFIX [Azure Public IP address prefix - Azure Virtual Network](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-address-prefix), fetched 2026-12-30. Article date 2026-10-14. IP addressing and subnets (F010, F011, F012, F013, F014).
- PUBIP [Public IP addresses in Azure - Azure Virtual Network](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-addresses), fetched 2026-12-30. Article date 2025-02-04. IP addressing and subnets (F015).
- BYO [Custom IP address prefix (BYOIP) - Azure Virtual Network](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/custom-ip-address-prefix), fetched 2026-12-30. Article date 2024-08-05. IP addressing and subnets (F016, F017, F018).

### DNS

- DNS [DNS Zones and Records Overview](https://learn.microsoft.com/en-us/azure/dns/dns-zones-records), fetched 2026-12-30. Article date 2025-12-18. DNS (F021, F022, F023, F024, F025).
- ALIAS [Alias records overview - Azure DNS](https://learn.microsoft.com/en-us/azure/dns/dns-alias), fetched 2026-12-30. Article date 2026-10-05. DNS (F026, F027).
- PRDNS [What is a virtual network link subresource of Azure DNS private zones](https://learn.microsoft.com/en-us/azure/dns/private-dns-virtual-network-links), fetched 2026-12-30. Article date 2024-05-15. DNS (F028, F029, F030).
- RESOLVER [Azure DNS Private Resolver endpoints and rulesets](https://learn.microsoft.com/en-us/azure/dns/private-resolver-endpoints-rulesets), fetched 2026-12-30. Article date 2025-03-21. DNS (F031, F032, F033, F034, F035, F036, F037, F038).

### VNet connectivity and routing

- PEER [Azure Virtual Network Peering](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview), fetched 2026-12-30. Article date 2026-11-03. VNet connectivity and routing (F044, F045, F046, F047).
- ROUTE [Azure virtual network traffic routing](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview), fetched 2026-12-30. Article date 2026-11-24. VNet connectivity and routing (F048, F049, F050, F051, F052, F053, F054, F056, F057, F058, F059, F060, F061).
- VPNFORCE [About forced tunneling for site-to-site - Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/about-site-to-site-tunneling), fetched 2026-12-30. Article date 2025-03-31. VNet connectivity and routing (F055).
- VNM [Connectivity Configurations in Azure Virtual Network Manager](https://learn.microsoft.com/en-us/azure/virtual-network-manager/concept-connectivity-configuration), fetched 2026-12-30. Article date 2026-09-16. VNet connectivity and routing (F062, F063, F064).
- RS [What is Azure Route Server?](https://learn.microsoft.com/en-us/azure/route-server/overview), fetched 2026-12-30. Article date 2025-09-17. VNet connectivity and routing (F065).
- NAT [What Is Azure NAT Gateway?](https://learn.microsoft.com/en-us/azure/nat-gateway/nat-overview), fetched 2026-12-30. Article date 2026-10-29. VNet connectivity and routing (F066, F067, F068, F069, F070).

### Monitoring

- MONITOR [Azure Network Watcher Overview](https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-overview), fetched 2026-12-30. Article date 2026-02-25. Monitoring (F071, F073, F075, F077).
- NSGDIAG [NSG Diagnostics Overview - Azure Network Watcher](https://learn.microsoft.com/en-us/azure/network-watcher/nsg-diagnostics-overview), fetched 2026-12-30. Article date 2026-02-25. Monitoring (F072).
- CONNTR [Connection Troubleshoot Overview - Azure Network Watcher](https://learn.microsoft.com/en-us/azure/network-watcher/connection-troubleshoot-overview), fetched 2026-12-30. Article date 2026-04-08. Monitoring (F074).
- VPNTR [VPN Troubleshoot Overview - Azure Network Watcher](https://learn.microsoft.com/en-us/azure/network-watcher/vpn-troubleshoot-overview), fetched 2026-12-30. Article date 2025-09-23. Monitoring (F076).
- CONN [Connection Monitor Overview - Azure Network Watcher](https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview), fetched 2026-12-30. Article date 2026-11-06. Monitoring (F078, F079, F080, F081, F082, F083).
- DDOS [About Azure DDoS Protection Tier Comparison](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-sku-comparison), fetched 2026-12-30. Article date 2026-10-29. Monitoring (F084, F085, F086).
- MNETALT [Network Insights](https://learn.microsoft.com/en-us/azure/network-watcher/network-insights-overview), fetched 2026-12-30. Article date 2026-02-25. Monitoring (F087).

### Site-to-site VPN

- S2S [Design highly available gateway connectivity - Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-highlyavailable), fetched 2026-12-30. Article date 2025-03-31. Site-to-site VPN (F089, F090, F091, F092, F093).
- VPN [Azure VPN Gateway configuration settings](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings), fetched 2026-12-30. Article date 2025-03-31. Site-to-site VPN (F095, F096, F097, F098, F099, F100, F101).
- VPNIKE [Configure custom IPsec/IKE connection policies for S2S VPN & VNet-to-VNet: Azure portal - Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/ipsec-ike-policy-howto), fetched 2026-12-30. Article date 2024-12-02. Site-to-site VPN (F102, F103).
- VPNBGP [About BGP with VPN Gateway - Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-bgp-overview), fetched 2026-12-30. Article date 2025-03-31. Site-to-site VPN (F104).
- VPNFAQ [Azure VPN Gateway FAQ](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq), fetched 2026-12-30. Article date 2026-06-04. Site-to-site VPN, Point-to-site VPN (F105, F106, F107, F118, F119, F120).

### Point-to-site VPN

- P2S [About Azure Point-to-Site VPN connections - Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-about), fetched 2026-12-30. Article date 2026-08-17. Point-to-site VPN (F108, F109, F110, F112, F113, F114, F115, F116).
- RADIUS [Connect to a virtual network using P2S and RADIUS authentication - PowerShell - Azure VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-how-to-radius-ps), fetched 2026-12-30. Article date 2026-06-09. Point-to-site VPN (F117).

### ExpressRoute

- ERCONN [Azure ExpressRoute: Connectivity models](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-connectivity-models), fetched 2026-12-30. Article date 2026-08-27. ExpressRoute (F121, F122).
- ER [Azure ExpressRoute Overview: Connect over a private connection](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction), fetched 2026-12-30. Article date 2026-08-27. ExpressRoute (F123, F124, F125).
- ERPEER [Azure ExpressRoute: circuits and peering](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-circuit-peerings), fetched 2026-12-30. Article date 2026-08-27. ExpressRoute (F126, F127, F128, F129, F130, F131).
- ERRES [Design and architect Azure ExpressRoute for resiliency](https://learn.microsoft.com/en-us/azure/expressroute/design-architecture-for-resiliency), fetched 2026-12-30. Article date 2026-03-12. ExpressRoute (F132, F133, F134).
- ERBF [Azure ExpressRoute: Configure BFD](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-bfd), fetched 2026-12-30. Article date 2026-03-12. ExpressRoute (F135, F136).
- ERFAST [Azure ExpressRoute FastPath: Features, availability, and limitations](https://learn.microsoft.com/en-us/azure/expressroute/about-fastpath), fetched 2026-12-30. Article date 2026-06-15. ExpressRoute (F137, F138, F139).
- ERFAQ [FAQ - Azure ExpressRoute](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-faqs), fetched 2026-12-30. Article date 2026-03-31. ExpressRoute (F140, F141, F142, F143).
- ERENC [About encryption for Azure ExpressRoute](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption), fetched 2026-12-30. Article date 2025-01-31. ExpressRoute (F144).

### Virtual WAN

- WAN [Azure Virtual WAN Overview](https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about), fetched 2026-12-30. Article date 2025-03-26. Virtual WAN (F145, F146, F147, F149).
- WANSKU [About gateway settings for Virtual WAN - Azure Virtual WAN](https://learn.microsoft.com/en-us/azure/virtual-wan/gateway-settings), fetched 2026-12-30. Article date 2025-03-26. Virtual WAN (F150).
- WANROUTE [About virtual hub routing - Azure Virtual WAN](https://learn.microsoft.com/en-us/azure/virtual-wan/about-virtual-hub-routing), fetched 2026-12-30. Article date 2024-12-10. Virtual WAN (F152, F153, F154, F155, F156, F157, F158, F159).
- WANINTENT [How to configure Virtual WAN Hub routing policies - Azure Virtual WAN](https://learn.microsoft.com/en-us/azure/virtual-wan/how-to-routing-policies), fetched 2026-12-30. Article date 2026-08-27. Virtual WAN (F160, F161).

### Load Balancer and Traffic Manager

- LBPROBE [Azure Load Balancer health probes](https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview), fetched 2026-12-30. Article date 2026-09-04. Load Balancer and Traffic Manager (F162, F163, F164).
- LBMODE [Azure Load Balancer distribution modes](https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts), fetched 2026-12-30. Article date 2026-05-19. Load Balancer and Traffic Manager (F165, F166).
- LBOUT [Outbound Rules for Azure Load Balancer](https://learn.microsoft.com/en-us/azure/load-balancer/outbound-rules), fetched 2026-12-30. Article date 2026-01-08. Load Balancer and Traffic Manager (F167, F168).
- GWLB [Gateway load balancer - Azure Load Balancer](https://learn.microsoft.com/en-us/azure/load-balancer/gateway-overview), fetched 2026-12-30. Article date 2026-07-17. Load Balancer and Traffic Manager (F169).
- CROSS [Global load balancer - Azure Load Balancer](https://learn.microsoft.com/en-us/azure/load-balancer/cross-region-overview), fetched 2026-12-30. Article date 2026-07-07. Load Balancer and Traffic Manager (F170, F171, F173).
- LBNAT [Inbound NAT rules - Azure Load Balancer](https://learn.microsoft.com/en-us/azure/load-balancer/inbound-nat-rules), fetched 2026-12-30. Article date 2026-01-07. Load Balancer and Traffic Manager (F172).
- TM [Traffic Manager Routing Methods](https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-routing-methods), fetched 2026-12-30. Article date 2025-12-29. Load Balancer and Traffic Manager (F174, F175, F177, F178).
- TMFAQ [Azure Traffic Manager - FAQ](https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-faqs), fetched 2026-12-30. Article date 2026-11-06. Load Balancer and Traffic Manager (F176).

### Application Gateway

- AG [Application gateway components](https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-components), fetched 2026-12-30. Article date 2026-09-04. Application Gateway (F179, F180).
- AGHEALTH [Health monitoring overview for Azure Application Gateway](https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-probe-overview), fetched 2026-12-30. Article date 2026-08-03. Application Gateway (F181, F182, F183, F184, F185, F186, F187).
- AGSET [Azure Application Gateway Backend Settings configuration](https://learn.microsoft.com/en-us/azure/application-gateway/configuration-http-settings), fetched 2026-12-30. Article date 2026-09-04. Application Gateway (F188, F189, F190, F191, F192).
- AGAUTO [Scaling and Zone-redundant Application Gateway v2](https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-autoscaling-zone-redundant), fetched 2026-12-30. Article date 2026-11-25. Application Gateway (F193, F194).
- AGREW [Rewrite HTTP headers and URL with Azure Application Gateway](https://learn.microsoft.com/en-us/azure/application-gateway/rewrite-http-headers-url), fetched 2026-12-30. Article date 2026-08-18. Application Gateway (F195).

### Front Door

- FD [Routing Architecture - Azure Front Door](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-routing-architecture), fetched 2026-12-30. Article date 2026-02-24. Front Door (F196, F197, F198).
- AFDTLS [TLS encryption - Azure Front Door](https://learn.microsoft.com/en-us/azure/frontdoor/end-to-end-tls), fetched 2026-12-30. Article date 2026-12-11. Front Door (F199).
- FDMETHOD [Traffic Routing Methods for Origins - Azure Front Door](https://learn.microsoft.com/en-us/azure/frontdoor/routing-methods), fetched 2026-12-30. Article date 2026-08-28. Front Door (F200, F201).
- FDCACHE [Caching - Azure Front Door](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-caching), fetched 2026-12-30. Article date 2025-09-25. Front Door (F202, F203, F205, F206).
- AFDHEALTH [Health Probes - Azure Front Door](https://learn.microsoft.com/en-us/azure/frontdoor/health-probes), fetched 2026-12-30. Article date 2026-11-05. Front Door (F207, F208).
- FDPRIV [Secure your Origin with Private Link in Azure Front Door Premium](https://learn.microsoft.com/en-us/azure/frontdoor/private-link), fetched 2026-12-30. Article date 2025-09-24. Front Door (F209, F210, F211).
- FDREW [URL Rewrite - Azure Front Door](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-url-rewrite), fetched 2026-12-30. Article date 2024-08-12. Front Door (F212).

### Private Link and private endpoints

- PE [What is a private endpoint? - Azure Private Link](https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview), fetched 2026-12-30. Article date 2026-08-11. Private Link and private endpoints (F213, F214, F215, F216, F217, F218, F219, F220, F221).
- PEPOL [Manage network policies for private endpoints - Azure Private Link](https://learn.microsoft.com/en-us/azure/private-link/disable-private-endpoint-network-policy), fetched 2026-12-30. Article date 2025-03-25. Private Link and private endpoints (F222, F223).
- PLS [What is Azure Private Link service?](https://learn.microsoft.com/en-us/azure/private-link/private-link-service-overview), fetched 2026-12-30. Article date 2026-08-10. Private Link and private endpoints (F224, F225, F226, F227, F228, F229, F230, F231).
- PEDNS [Azure Private Endpoint DNS Integration Scenarios](https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns-integration), fetched 2026-12-30. Article date 2025-06-25. Private Link and private endpoints (F232, F233, F234, F235).

### Service endpoints

- SE [Azure virtual network service endpoints](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview), fetched 2026-12-30. Article date 2026-07-08. Service endpoints (F236, F237, F238, F239, F240).
- STSEC [Firewall rules and network access for Azure Blob, Data Lake, Queue, and Table Storage](https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security), fetched 2026-12-30. Article date 2026-11-29. Service endpoints (F241, F242).
- SEPOL [Azure virtual network service endpoint policies](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoint-policies-overview), fetched 2026-12-30. Article date 2024-04-16. Service endpoints (F243, F244, F245, F246, F247).

### Network security groups

- NSG [Azure network security groups overview](https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview), fetched 2026-12-30. Article date 2025-07-15. Network security groups (F248, F249, F250, F251, F252, F253).
- NSGFLOW [How Network Security Groups Filter Network Traffic in Azure](https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works), fetched 2026-12-30. Article date 2025-07-28. Network security groups (F254, F256, F257).
- IPFLOW [IP Flow Verify Overview - Azure Network Watcher](https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview), fetched 2026-12-30. Article date 2025-09-23. Network security groups (F258).
- ASG [Azure Application Security Groups Overview](https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups), fetched 2026-12-30. Article date 2025-07-25. Network security groups (F259).
- BAST [Configure NSG rules for Azure Bastion](https://learn.microsoft.com/en-us/azure/bastion/bastion-nsg), fetched 2026-12-30. Article date 2026-02-24. Network security groups (F260).
- ADMIN [Security admin rules in Azure Virtual Network Manager](https://learn.microsoft.com/en-us/azure/virtual-network-manager/concept-security-admins), fetched 2026-12-30. Article date 2026-01-09. Network security groups (F261).
- VLOGS [Virtual Network Flow Logs - Azure Network Watcher](https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-overview), fetched 2026-12-30. Article date 2026-02-10. Network security groups (F262, F263, F264).

### Firewall and Firewall Manager

- FW [Azure Firewall rule processing logic](https://learn.microsoft.com/en-us/azure/firewall/rule-processing), fetched 2026-12-30. Article date 2026-03-23. Firewall and Firewall Manager (F265, F266, F267, F269, F270, F271, F272, F273).
- FWMANAGER [Azure Firewall Manager policy overview](https://learn.microsoft.com/en-us/azure/firewall-manager/policy-overview), fetched 2026-12-30. Article date 2025-07-09. Firewall and Firewall Manager (F268, F274, F275, F276).
- FWDNS [Azure Firewall DNS settings](https://learn.microsoft.com/en-us/azure/firewall/dns-settings), fetched 2026-12-30. Article date 2026-02-05. Firewall and Firewall Manager (F277, F278, F279).
- FWFEATURES [Azure Firewall features by SKU](https://learn.microsoft.com/en-us/azure/firewall/features-by-sku), fetched 2026-12-30. Article date 2026-11-04. Firewall and Firewall Manager (F280, F281).

### Web Application Firewall

- WAFPOL [WAF Policy Overview](https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/policy-overview), fetched 2026-12-30. Article date 2026-02-25. Web Application Firewall (F282, F283).
- WAFCUSTOM [Azure Web Application Firewall (WAF) v2 Custom Rules on Application Gateway](https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/custom-waf-rules-overview), fetched 2026-12-30. Article date 2026-12-17. Web Application Firewall (F284, F285, F286, F287, F288, F289, F290).
- WAF [What Is Azure Web Application Firewall on Azure Application Gateway?](https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/ag-overview), fetched 2026-12-30. Article date 2026-04-30. Web Application Firewall (F291, F292).
- WAFD [What Is Azure Web Application Firewall on Azure Front Door?](https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview), fetched 2026-12-30. Article date 2026-10-22. Web Application Firewall (F293, F294, F295, F296, F297).

## Edition checks

```source-review
[
  {
    "kind": "exam",
    "topic": "AZ-700 English, global scope and format",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-700",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/azure-network-engineer-associate/",
    "edition": "English AZ-700 skills measured July 27, 2026",
    "checked": "2026-12-30",
    "effective": "2026-07-27",
    "outcome": "confirmed",
    "finding": "Credential and dated change log retain five domains. Microsoft gives 100 minutes, allows interactive components and sets a scaled pass score of 700. The retirement lists show no scheduled end to AZ-700."
  },
  {
    "kind": "exam",
    "topic": "Exam delivery and scoring",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience",
    "edition": "Microsoft technical certification scoring and experience pages",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current scoring guide covers technical exams. The experience guide withholds precise item types. These practice forms use single answers and raw scores."
  },
  {
    "kind": "product",
    "topic": "Addressing, subnets and public IP prefixes",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-basic-upgrade-guidance",
    "edition": "Azure public cloud, IP 2026-07-08 with IPCHANGE 2026-09-05",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use current Resource Manager VNet address restrictions, service delegation and Standard public address rules. Basic IP retirement excludes certain older services, which are outside this bank."
  },
  {
    "kind": "product",
    "topic": "Public DNS and aliases",
    "authority": "https://learn.microsoft.com/en-us/azure/dns/dns-zones-records",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/dns/dns-overview",
    "edition": "Azure public cloud, DNS 2025-12-18 with DNS2 2026-07-28",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The public service still manages names by record set. The alias article separately covers valid apex targets."
  },
  {
    "kind": "product",
    "topic": "Private resolver and zones",
    "authority": "https://learn.microsoft.com/en-us/azure/dns/private-resolver-endpoints-rulesets",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/dns/private-dns-overview",
    "edition": "Azure public cloud, RESOLVER 2025-03-21 with PZONE 2025-12-16",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The private zone guide confirms VNet links and optional registration. The resolver article distinguishes forwarding links and zone links."
  },
  {
    "kind": "product",
    "topic": "Route selection, service chaining and peering",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview",
    "edition": "Azure public cloud, ROUTE 2026-11-24 with PEER 2026-11-03",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use ordinary route precedence subject to preferred system routes. Peering documentation confirms NVA next hops and post-resize synchronization. Omit preview features."
  },
  {
    "kind": "product",
    "topic": "Managed VNet connectivity",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-network-manager/concept-connectivity-configuration",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-network-manager/overview",
    "edition": "Azure public cloud, VNM 2026-09-16 with SECUR 2026-07-29",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Network Manager uses groups to deploy connectivity and security settings. Limit direct connectivity to the eligible group and region."
  },
  {
    "kind": "product",
    "topic": "Route Server",
    "authority": "https://learn.microsoft.com/en-us/azure/route-server/overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/route-server/route-server-faq",
    "edition": "Azure public cloud, RS 2025-09-17 with RS2 2025-09-17",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The FAQ confirms a BGP exchange and propagation role. No claim of forwarding the data traffic through Route Server."
  },
  {
    "kind": "product",
    "topic": "Network Watcher, Network Insights and Connection Monitor",
    "authority": "https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/network-watcher/network-insights-overview",
    "edition": "Azure public cloud, MONITOR 2026-02-25 with MNETALT 2026-02-25",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Network Insights includes resource workbooks and access to diagnostic tools. The current Network Watcher overview distinguishes continuous and point-in-time testing."
  },
  {
    "kind": "product",
    "topic": "DDoS protection",
    "authority": "https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-sku-comparison",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview",
    "edition": "Azure public cloud, DDOS 2026-10-29 with DDOSO 2026-10-21",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The tier comparison reserves Rapid Response for Network Protection. Exclude preview coverage of new gateway resources."
  },
  {
    "kind": "product",
    "topic": "Site-to-site VPN, BGP and forced tunneling",
    "authority": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/vpn-gateway/whats-new",
    "edition": "Azure public cloud, VPN 2025-03-31 with NEWVPN 2026-05-26",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use current route-based gateway features, the high availability guidance and gateway subnet conditions. Exclude legacy and non-AZ SKU scenarios."
  },
  {
    "kind": "product",
    "topic": "Point-to-site clients and authentication",
    "authority": "https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-about",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-certificate-gateway",
    "edition": "Azure public cloud, P2S 2026-08-17 with P2SC 2025-03-10",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both sources require route-based service. The current overview and FAQ distinguish certificate, RADIUS and Entra requirements. Exclude retiring clients."
  },
  {
    "kind": "product",
    "topic": "ExpressRoute peering, BGP and tiers",
    "authority": "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-circuit-peerings",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-routing",
    "edition": "Azure public cloud, ERPEER 2026-08-27 with EXPRESSBGP 2026-08-27",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Peering tables and routing guidance agree on private and Microsoft domains and advertised prefix limits. The FAQ and route filter configuration require filters for new Microsoft peering."
  },
  {
    "kind": "product",
    "topic": "ExpressRoute deployment and redundancy",
    "authority": "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/expressroute/design-architecture-for-resiliency",
    "edition": "Azure public cloud, ER 2026-08-27 with ERRES 2026-03-12",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current design guide distinguishes a redundant circuit from two-location maximum resiliency and Metro. FastPath and BFD pages qualify performance and support."
  },
  {
    "kind": "product",
    "topic": "Virtual WAN, gateway scale and routing intent",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-wan/about-virtual-hub-routing",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-wan/whats-new",
    "edition": "Azure public cloud, WANROUTE 2024-12-10 with WANUPDATES 2026-05-27",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The hub guide and release notes retain connection routing. Exclude preview policies and special same-region Storage paths. The routing intent guide governs its prerequisites."
  },
  {
    "kind": "product",
    "topic": "Load balancing, probes and NAT",
    "authority": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/load-balancer/skus",
    "edition": "Azure public cloud, LBPROBE 2026-09-04 with LB 2024-06-27",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use current Standard and Gateway features. Exclude retired Basic and retiring inbound NAT pools. Inbound NAT v2 handles backend pool port mappings."
  },
  {
    "kind": "product",
    "topic": "Traffic Manager",
    "authority": "https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-routing-methods",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-faqs",
    "edition": "Azure public cloud, TM 2025-12-29 with TMFAQ 2026-11-06",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use DNS routing policies. EDNS Client Subnet can supplement resolver information, so source-only decisions exclude that extension."
  },
  {
    "kind": "product",
    "topic": "Application Gateway",
    "authority": "https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-probe-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/application-gateway/overview-v2",
    "edition": "Azure public cloud, AGHEALTH 2026-08-03 with AGVER 2026-09-10",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current v2 scaling and backend settings govern. Omit v1, Basic and rule types marked preview."
  },
  {
    "kind": "product",
    "topic": "Front Door origins, caching and rules",
    "authority": "https://learn.microsoft.com/en-us/azure/frontdoor/routing-methods",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/frontdoor/front-door-faq",
    "edition": "Azure public cloud, FDMETHOD 2026-08-28 with AFDFAQ 2026-11-02",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use Standard and Premium routing. Published origin priorities, private connectivity, health probes and cache controls apply to modern profiles. Omit classic."
  },
  {
    "kind": "product",
    "topic": "Private endpoints and DNS",
    "authority": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints",
    "edition": "Azure public cloud, PE 2026-08-11 with SEFAQ 2025-07-08",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The storage guide confirms separate targets and the need to restrict public access separately. DNS and network policy pages control how a private address is used."
  },
  {
    "kind": "product",
    "topic": "Private Link service",
    "authority": "https://learn.microsoft.com/en-us/azure/private-link/private-link-service-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/private-link/private-link-overview",
    "edition": "Azure public cloud, PLS 2026-08-10 with PRIVLINK 2026-07-08",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The overview confirms the load-balancer design and support across tenants. Omit preview Direct Connect and preview IPv6."
  },
  {
    "kind": "product",
    "topic": "Service endpoints and storage policies",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security",
    "edition": "Azure public cloud, SE 2026-07-08 with STSEC 2026-11-29",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the current Storage network rules and endpoint policy guides. Distinguish Microsoft.Storage.Global from other service endpoint scopes."
  },
  {
    "kind": "product",
    "topic": "NSG, ASG, Bastion and security admin rules",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works",
    "edition": "Azure public cloud, NSG 2025-07-15 with NSGFLOW 2025-07-28",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Filtering guidance confirms subnet and NIC evaluation and flow checks. Apply separate security admin rule precedence before NSGs."
  },
  {
    "kind": "product",
    "topic": "VNet logging",
    "authority": "https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/network-watcher/nsG-flow-logs-overview",
    "edition": "Azure public cloud, VLOGS 2026-02-10 with WATCHER 2025-12-18",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The NSG flow log notice directs implementations to virtual network flow logs. Use established VNet flow fields and exclude preview additions."
  },
  {
    "kind": "product",
    "topic": "Azure Firewall processing, DNS and tiers",
    "authority": "https://learn.microsoft.com/en-us/azure/firewall/rule-processing",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/firewall/firewall-faq",
    "edition": "Azure public cloud, FW 2026-03-23 with FWA 2026-10-14",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both documents put DNAT before network and application collections. DNS guidance covers FQDN filtering and the feature matrix distinguishes tiers."
  },
  {
    "kind": "product",
    "topic": "Firewall Manager and policy inheritance",
    "authority": "https://learn.microsoft.com/en-us/azure/firewall-manager/policy-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/firewall-manager/overview",
    "edition": "Azure public cloud, FWMANAGER 2025-07-09 with FWMGR 2024-02-26",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use Firewall Policy across supported hub architectures. The policy guide distinguishes regional inheritance from cross-region assignment."
  },
  {
    "kind": "product",
    "topic": "Application Gateway WAF v2 policies and custom rules",
    "authority": "https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/policy-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/migrate-policy",
    "edition": "Azure public cloud, WAFPOL 2026-02-25 with WAG 2023-05-18",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use policy-based configuration, including site and URI scope. Exclude the legacy gateway WAF configuration listed for retirement."
  },
  {
    "kind": "product",
    "topic": "Front Door WAF",
    "authority": "https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/waf-front-door-policy-settings",
    "edition": "Azure public cloud, WAFD 2026-10-22 with FDWAF 2026-09-01",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The policy settings page confirms redirect scope. Keep custom and default rule sets distinct. Exclude preview controls and make no universal ordering claim for other rule sets."
  },
  {
    "kind": "product",
    "topic": "Explicit outbound connectivity",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/nat-gateway/nat-overview",
    "edition": "Azure public cloud, DEFCHANGE 2026-07-24 with NAT 2026-10-29",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "resolved",
    "finding": "The general VNet overview describes default Internet access too broadly. The outbound change page specifies private subnets by default for the API released after March 31, 2026, with existing networks unaffected. Test explicit NAT behavior without assuming a universal default.",
    "conflict": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview"
  }
]
```
