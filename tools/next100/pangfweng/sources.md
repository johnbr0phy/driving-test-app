# Sources: Palo Alto Networks Certified Next-Generation Firewall Engineer (pangfweng)

Every question in this bank is original, written by Tigertest from the documents below. No official
sample, past or commercial practice question was read or used, even reworded.

## Outline (blueprint)
- Palo Alto Networks, certification page "Palo Alto Networks Certified Next-Generation Firewall Engineer",
  https://paloaltonetworks.com/services/education/palo-alto-networks-ngfw-engineer , fetched 2026-12-12.
  Gave: level Specialist, platform Network Security; audience; objectives (PAN-OS networking, device
  settings, integration and automation, objects, policies, management and operation); recommended
  training EDU-210 and Panorama: NGFW Management; links to datasheet, handbook, FAQ. No retirement or
  replacement notice on the page.
- Palo Alto Networks, "NGFW Engineer" certification datasheet (revision November 2025),
  https://www.paloaltonetworks.com/content/dam/pan/en_US/assets/pdf/datasheets/education/ngfw-engineer-datasheet.pdf ,
  fetched 2026-12-12. Gave the blueprint: 1 PAN-OS Networking Configuration 40% (interfaces: Layer 2,
  Layer 3, virtual wire, tunnel, aggregate Ethernet, management; zones; HA: active/active,
  active/passive, link and path monitoring; routing: dynamic protocols, redistribution, route
  monitoring, Advanced Routing Engine; GlobalProtect: portals, gateways, authentication, split
  tunneling; tunnels: IPSec, quantum-resistant cryptography, GRE). 2 PAN-OS Device Setting
  Configuration 40% (authentication roles, profiles, sequences; virtual systems; logging: Strata
  Logging Service, log forwarding, log collectors and collector groups; PAN-OS software updates;
  certificates: PKI, SSL/TLS profiles, decryption certificates, certificate profiles; User-ID on
  premises and Cloud Identity Engine: group mapping, user-to-IP mapping, redistribution; web proxy).
  3 Integration and Automation 20% (deployment options PA-Series, VM-Series, CN-Series, Cloud NGFW,
  AI Runtime Security; APIs; Kubernetes, hypervisors, cloud providers, Terraform, Ansible; Panorama
  templates, device groups, pre and post rules; ACC and custom reports). Recommended 2 to 3 years in
  IT security, 2 with PAN NGFW. English only; 30-minute extension in non-English-speaking countries.

## Format
- Palo Alto Networks Certification Handbook (footer NOV2026),
  https://www.paloaltonetworks.com/content/dam/pan/en_US/assets/pdf/ebooks/panw-certification-handbook.pdf ,
  fetched 2026-12-12. Gave: pass point 860 on a 300 to 1000 scale for all PAN certification exams;
  unscored pretest items, not marked; Pearson test centres; English; retakes after 15, 30, 90 days;
  certification valid two years; provisional pass or fail on the score report.
- Palo Alto Networks Certification Program FAQ (footer NOV2026),
  https://www.paloaltonetworks.com/content/dam/pan/en_US/assets/pdf/datasheets/education/certification-faq.pdf ,
  fetched 2026-12-12. Gave: the same retake waits, 18 months before retaking a passed exam, two-year
  validity, recertify by retaking in the 6 months before expiry, vouchers from the Pearson store.
- Pearson VUE, Palo Alto Networks page, https://www.pearsonvue.com/us/en/paloaltonetworks.html ,
  fetched 2026-12-12. Lists "Next-Gen Firewall Engineer" under Network Security, Specialist. Time
  shown by Pearson is the whole appointment (NDA, exam, survey).

## Product documentation (TechDocs)
All pages below are Palo Alto Networks TechDocs (docs.paloaltonetworks.com), fetched 2026-12-12.

### High availability
- "HA Links and Backup Links" (PAN-OS 11.1 admin guide; redirects to the NGFW Administration guide),
  https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/high-availability/ha-concepts/ha-links-and-backup-links
  Gave: HA1 control link (Layer 3, hellos, heartbeats, config sync; TCP 28769 and 28260 clear text, 28 for SSH),
  HA2 data link (sessions, forwarding tables, IPSec SAs, ARP; Layer 2; IP protocol 99 or UDP 29281), backup
  link rules (other subnet, separate ports), heartbeat backup on MGT, HA3 (active/active only, Layer 2,
  MAC-in-MAC, jumbo frames, no backup link; aggregate group for redundancy), HA4 for clusters.
- "HA Modes", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/administration/high-availability/ha-modes.html
  Gave: active/passive in virtual wire, Layer 2, Layer 3; active/active only virtual wire and Layer 3;
  no DHCP client in active/active; only active-primary is DHCP relay; active/active does not load-balance.
- "Failover", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/administration/high-availability/failover.html
  Gave: heartbeat (ICMP over control link) and hello, link monitoring (link groups, any or all), path
  monitoring (destination IP groups, path groups per virtual wire, VLAN, virtual router), defaults,
  "last device standing", Flap Max and the suspended state.
- "Configure Active/Passive HA", https://docs.paloaltonetworks.com/ngfw/administration/high-availability/set-up-activepassive-ha/configure-activepassive-ha
  Gave: group ID, lower priority value wins, tie broken by lowest HA1 MAC, preemption on both peers,
  passive link state shutdown (default) or auto, timer profiles Recommended, Aggressive, Advanced,
  heartbeat backup needs ping on MGT, HA2 keep-alive log-only action, verification on the Dashboard widget.
- "Configure Active/Active HA", https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/high-availability/set-up-activeactive-ha/configure-activeactive-ha
  Gave: device ID 0 and 1, session owner (First Packet recommended, or Primary Device), session setup
  (IP Modulo, IP Hash, Primary Device, First Packet), floating IP and ARP load sharing, tentative hold
  time, VR Sync only with static routing, QoS Sync.

### GlobalProtect
- "GlobalProtect Portals Agent Authentication Tab" (web interface help 11.1),
  https://docs.paloaltonetworks.com/ngfw/help/11-1/globalprotect/network-globalprotect-portals/globalprotect-portals-agent-configuration-tab/globalprotect-portals-agent-authentication-tab
  Gave: client certificate source (None, SCEP, Local), Save User Credentials choices, authentication
  override cookies (generate, accept, lifetime, same certificate on portal and gateways), components
  that require dynamic passwords.
- "Client Settings Tab" (GlobalProtect gateways, web interface help),
  https://docs.paloaltonetworks.com/ngfw/help/10-2/globalprotect/network-globalprotect-gateways/globalprotect-gateways-agent-tab/client-settings-tab
  Gave: config selection by source user, OS and source address; Framed-IP-Address and authentication
  server IP pool; IP pool; include and exclude access routes; No direct access to local network;
  include and exclude domains and client application process names; DNS server and suffix.
- "Remote Access VPN with Pre-Logon" (GlobalProtect administration),
  https://docs.paloaltonetworks.com/globalprotect/administration/globalprotect-quick-configs/remote-access-vpn-with-pre-logon
  Gave: pre-logon authenticates the endpoint with a machine certificate; pre-logon user in policy;
  Windows renames the tunnel and macOS rebuilds it; certificate profile Username Field None;
  pre-logon agent config listed first; SSO or saved credentials.

### Quantum-resistant IKEv2
- "Configure Post-Quantum IKEv2 VPNs with RFC 8784 PPKs",
  https://docs.paloaltonetworks.com/network-security/quantum-security/administration/configure-quantum-resistant-ikev2-vpns/configure-post-quantum-ikev2-vpns
  Gave: PAN-OS 11.1 minimum, IKEv2 needed, Key ID plus secret shared out of band, only the Key ID is
  sent, up to 10 PPKs per gateway, random pick among active ones, Preferred (default) or Mandatory.
- "Configure Post-Quantum IKEv2 VPNs with RFC 9242 and RFC 9370 Hybrid Keys",
  https://docs.paloaltonetworks.com/network-security/quantum-security/administration/configure-quantum-resistant-ikev2-vpns/configure-post-quantum-ikev2-vpns-with-rfc-9242-and-rfc-9370-hybrid-keys
  Gave: PAN-OS 11.2 minimum, up to seven additional key exchange rounds, hybrid key, IKEv2
  fragmentation, rounds set in the IKE and IPSec Crypto profiles, one KEM per IPSec round, can be
  combined with PPKs, "Block IKEv2 if vulnerable cipher is used".

### User-ID and Cloud Identity Engine
- "Configure Data Redistribution",
  https://docs.paloaltonetworks.com/ngfw/administration/user-id/deploy-user-id-in-a-large-scale-network/redistribute-user-mappings-and-authentication-timestamps/configure-user-id-redistribution
  Gave: five data types, agents (firewall, Panorama, Windows User-ID agent), port 5007, collector name
  and pre-shared key, UID Agent service route, Interface Management Profile with User-ID, include and
  exclude networks. Hop limits were garbled in the reading and are not used.
- "Group Mapping", https://docs.paloaltonetworks.com/ngfw/administration/user-id/user-id-concepts/group-mapping
  Gave: LDAP server profile then group mapping; SAML, RADIUS, TACACS+ assertions do not fill the group
  table; custom groups by LDAP filter; unsupported directories through the XML API.
- "Identify Users and Devices with Cloud Identity Engine",
  https://docs.paloaltonetworks.com/identity/cloud-identity-engine/identify-users-and-devices-with-cie
  Gave: Directory Sync, Cloud Identity Agent for on-premises directories (no inbound ports on domain
  controllers), API or SCIM for cloud identity providers, User Context for redistribution.

### Routing (Advanced Routing Engine)
- "Create RIPv2 Routing Profiles" (PAN-OS 11.1 networking admin, Advanced Routing),
  https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-networking-admin/advanced-routing/enable-advanced-routing
  Gave: RIPv2 profile types and timers, redistribution sources, route map Set metric overrides the
  redistribution profile metric, profiles shared by logical routers.
- "Configure OSPFv2 on an Advanced Routing Engine" (PAN-OS 10.2 networking admin),
  https://docs.paloaltonetworks.com/pan-os/10-2/pan-os-networking-admin/advanced-routing/configure-ospfv2-on-an-advanced-routing-engine
  Gave: area types, no-summary, default information originate only in NSSA, link types (p2mp needs
  manual neighbours), priority 0, MTU Ignore, Passive, interface profiles override area or global
  ones, virtual link, graceful restart, RIB filter, BFD inheritance.
- "Network > Routing > Logical Routers > BGP" (web interface help 10.2),
  https://docs.paloaltonetworks.com/pan-os/10-2/pan-os-web-interface-help/network/network-routing-logical-routers/network-routing-logical-routers-bgp
  Gave: Install Route off by default, Fast Failover, Enforce First AS, Graceful Shutdown, Always
  Compare MED, Multi Hop TTL, peer Inherit, Passive, sender side loop detection, Always Advertise
  Network Route, Backdoor, redistribution profile sources, Summary Only and Suppress Map, AS Set.

### Authentication, admin roles, virtual systems
- "Configure an Authentication Profile and Sequence" (PAN-OS 10.1 admin; checked as current behaviour),
  https://docs.paloaltonetworks.com/pan-os/10-1/pan-os-admin/authentication/configure-an-authentication-profile-and-sequence
  Gave: sequence order, no MFA or SAML profiles in a sequence, Exit the sequence on failed
  authentication, Use domain to determine authentication profile, Allow List empty by default,
  username modifiers, Kerberos SSO fallback and keytab, MFA factor order, where admin profiles go.
- "Device > Admin Roles" (web interface help 10.1),
  https://docs.paloaltonetworks.com/pan-os/10-1/pan-os-web-interface-help/device/device-admin-roles
  Gave: Device or Virtual System scope, tabs, access levels, CLI roles, what a vsys role cannot see,
  the three FIPS-CC roles.
- "External Zone" (PAN-OS 10.1 admin, Communication Between Virtual Systems),
  https://docs.paloaltonetworks.com/pan-os/10-1/pan-os-admin/virtual-systems/communication-between-virtual-systems/inter-vsys-traffic-that-remains-within-the-firewall/external-zone
  Gave: one external zone per vsys, visible virtual systems, rules trust to external and external to
  trust, no rule between the external zones, two sessions, next-vr static routes, no interfaces.
- "Configure a Shared Gateway" (PAN-OS 11.0 admin),
  https://docs.paloaltonetworks.com/pan-os/11-0/pan-os-admin/virtual-systems/configure-a-shared-gateway
  Gave: only that a shared gateway is one Internet-facing interface with a routable address shared by
  several virtual systems. Too thin for more than one fact.
- "Configure Administrative Access Per Virtual System or Firewall" (PAN-OS 10.1 admin),
  https://docs.paloaltonetworks.com/pan-os/10-1/pan-os-admin/virtual-systems/customize-service-routes-for-a-virtual-system/configure-administrative-access-per-virtual-system-or-firewall
  Gave: superuser needed, Role Based administrator type, vsys role reaches only Device > Setup >
  Services > Virtual Systems.

### Logging and Panorama
- "Configure Log Forwarding to Panorama" (Panorama administration),
  https://docs.paloaltonetworks.com/panorama/administration/manage-log-collection/configure-log-forwarding-to-panorama
  Gave: device group for the Log Forwarding profile and template for log settings; which log types use
  a profile on rules and which use Device > Log Settings; Threat and WildFire logs need a profile on
  the rule; session start or end; PA-7000 Log Card interface; correlation logs; push to collector group.
- "Device Group Policies" / Device Groups (Panorama 10.2 admin; redirects to current),
  https://docs.paloaltonetworks.com/panorama/10-2/panorama-admin/panorama-overview/centralized-firewall-configuration-and-update-management/device-groups/device-group-policies
  Gave: rule evaluation order, four hierarchy levels, pre-rules highest level first and post-rules
  lowest level first, default rule overrides, targets, object inheritance and precedence, unused
  shared objects.
- "Start Sending Logs to Strata Logging Service",
  https://docs.paloaltonetworks.com/content/techdocs/en_US/strata-logging-service/activation-and-onboarding/start-sending-logs
  Gave: Cloud Logging forward method on profile and log settings, Panorama's own logs cannot go to
  the service, enhanced application logs, show logging-status, PA-7000 system logs need the LFC.
- Panorama 11.0 "Use Device Groups to Push Policy Rules" URL now lands on the Panorama home page; nothing used.

### Certificates and decryption
- "Keys and Certificates for Decryption Policies" (PAN-OS 11.1 admin),
  https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/decryption/decryption-concepts/keys-and-certificates-for-decryption-policies
  Gave: Forward Trust and Forward Untrust use, inbound inspection certificates and chained
  intermediate, HSM storage, revocation checking off by default, expired CA in chain.
- "Configure SSL Forward Proxy" (Decryption administration),
  https://docs.paloaltonetworks.com/network-security/decryption/administration/enabling-decryption/configure-ssl-forward-proxy
  Gave: interface types, enterprise CA signed subordinate CA, self-signed root with a subordinate per
  firewall, distribution to clients, Forward Untrust never trusted by clients, key size default,
  GlobalProtect portal distribution, PEM export without the private key.

### Web proxy
- "Configure Transparent Proxy" (NGFW networking administration),
  https://docs.paloaltonetworks.com/ngfw/networking/dns/configure-a-web-proxy/configure-transparent-proxy
  Gave: client unaware, inline, no WCCP, no extra authentication, Web Proxy license, loopback as
  upstream interface and Proxy IP, DNS proxy with primary and secondary servers, DNAT to proxy IP
  port 8080 placed before the SNAT rule, decryption with proxy zone as source, SNI mismatch option.

### API
- "Get Started with the PAN-OS XML API" (PAN-OS 11.1 API guide),
  https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-panorama-api/get-started-with-the-pan-os-xml-api
  Gave: keygen first; self-signed certificate means cURL needs -k.
- "Configure a Collector Group" (Panorama administration),
  https://docs.paloaltonetworks.com/content/techdocs/en_US/panorama/administration/manage-log-collection/manage-collector-groups/configure-a-collector-group.html
  Gave: up to 16 Log Collectors of one model, log redundancy (two copies, half the storage and rate,
  same number of disks), preference list order, oldest logs deleted when full, logs dropped without a
  preference list in Management Only mode.
- "Templates and Template Stacks" (Panorama getting started),
  https://docs.paloaltonetworks.com/content/techdocs/en_US/panorama/getting-started/panorama-overview/centrally-manage-firewall-configuration-and-updates-with-panorama/templates-and-template-stacks.html
  Gave: Network and Device tabs, stack priority top to bottom, variables and inheritance, local
  override and force template values, modes a template cannot set, non-matching modes in one stack.

### Interfaces and zones (NGFW Networking Administration)
- "Configure Interfaces", https://docs.paloaltonetworks.com/ngfw/administration/set-up-firewalls/routing-and-interfaces/configure-interfaces
  Gave: the interface types and the list of child pages.
- "Virtual Wire Interfaces", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/configure-interfaces/virtual-wire-interfaces.html
  Gave: no MAC or IP address, no Interface Management profile, untagged traffic (tag 0) by default,
  subinterfaces by VLAN tag or tag plus IP classifier, LACP passes through only when not aggregated,
  same speed and duplex, copper with fibre, non-IP traffic forwarded by default, LLDP.
- "Layer 2 Interfaces", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/configure-interfaces/layer-2-interfaces.html
  Gave: switching by MAC address; PVST+ BPDU rewrite. Thin: VLAN objects and VLAN interfaces not read.
- "Layer 3 Interfaces", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/configure-interfaces/layer-3-interfaces.html
  Gave: router needed first; duplicate IP address support rules (Advanced Routing Engine, different
  logical routers, commit and reboot, not in active/active HA).
- "Configure an Aggregate Interface Group", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/configure-interfaces/configure-an-aggregate-interface-group.html
  Gave: eight members, same bandwidth and type, LACP Passive default and Active, Slow 30 s and Fast 1 s,
  Fast Failover, system priority, Max Ports, Same System MAC, Enable in HA Passive State.
- "Use Interface Management Profiles to Restrict Access", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/configure-interfaces/use-interface-management-profiles-to-restrict-access.html
  Gave: services, interface types, empty permitted list, no profile means all access denied, MGT needs none.
- "Create a Zone", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/administration/set-up-firewalls/zone-protection-and-dos-protection/create-a-zone.html
  and "Configure Interfaces and Zones" (PAN-OS 11.1 admin),
  https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/getting-started/segment-your-network-using-interfaces-and-zones/configure-interfaces-and-zones.html
  Gave: default virtual wire on ethernet1/1 and 1/2, Packet Buffer Protection on by default on the
  ingress zone, User-ID ACL off by default.

### Advanced Routing (current pages)
- "Advanced Routing", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/advanced-routing.html
- "Enable Advanced Routing", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/advanced-routing/enable-advanced-routing.html
  Gave: one engine active at a time, commit and reboot, migration script (Yes, Skip, Cancel), Panorama
  template needs commit, push and reboot, legacy config pushed to unsupported firewalls.
- "Configure a Logical Router", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/advanced-routing/configure-a-logical-router.html
  Gave: no default logical router, one hop between logical routers, one logical router per interface,
  default administrative distances, ECMP (up to four paths, default 2, Balanced Round Robin default,
  Symmetric Return, Strict Source Path), vsys assignment.

### GlobalProtect app settings
- "GlobalProtect Portals Agent App Tab" (web interface help 12.1),
  https://docs.paloaltonetworks.com/ngfw/help/12-1/globalprotect/network-globalprotect-portals/globalprotect-portals-agent-configuration-tab/globalprotect-portals-agent-app-tab
  Gave: connect methods and mobile fallbacks, Allow User to Disable choices, Enforce GlobalProtect
  Connection, Captive Portal Exception Timeout, Pre-Logon Tunnel Rename Timeout values, advanced
  internal host detection, split-tunnel option, Resolve All FQDNs setting, restoration timeout.

### Certificates (current pages)
- "Generate a Certificate", https://docs.paloaltonetworks.com/ngfw/administration/certificate-management/obtain-certificates/generate-certificate
- "Keys and Certificates", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/administration/certificate-management/keys-and-certificates.html
  Gave: uses per feature, chained inbound certificate order, master key and HSM wrapping key, Trusted
  Root CA in the template and not the stack.
- "Configure a Certificate Profile", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/administration/certificate-management/configure-certificate-profile.html
  Gave: OCSP before CRL, timeout rule, the four block options, default OCSP responder from AIA.
- "Configure an SSL/TLS Service Profile", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/administration/certificate-management/configure-ssl-tls-service-profile.html
  Gave: services that use it, TLSv1.3 only for management, GlobalProtect and Authentication Portal,
  signed certificates only.
- "Configure an SSH Service Profile", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/administration/certificate-management/configure-ssh-service-profile.html
  Gave: management and HA profiles, restart of the SSH service after commit, active sessions unchanged.

### Web proxy (more)
- "Configure Explicit Proxy", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/dns/configure-a-web-proxy/configure-explicit-proxy.html
- "Configure Authentication for Explicit Web Proxy", https://docs.paloaltonetworks.com/content/techdocs/en_US/ngfw/networking/dns/configure-a-web-proxy/configure-authentication-for-explicit-web-proxy.html
  Gave: client-facing interface IP as Proxy IP, PAC file, decryption rule source zone, CONNECT and SNI
  check, XAU trusted source addresses, Kerberos SPN and keytab, basic authentication with HTTP 407, IP
  surrogate limits, where to verify authentication.

### User-ID in virtual systems
- "Share User-ID Mappings Across Virtual Systems" (PAN-OS 11.1 admin),
  https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/user-id/deploy-user-id-in-a-large-scale-network/share-user-id-mappings-across-vsys
  Gave: User-ID hub, local mapping wins, Terminal Server agent mappings not shared.

### Software and content updates (PAN-OS 11.1 Upgrade Guide)
- "Upgrade an HA Firewall Pair", https://docs.paloaltonetworks.com/content/techdocs/en_US/pan-os/11-1/pan-os-upgrade/upgrade-pan-os/upgrade-the-firewall-pan-os/upgrade-an-ha-firewall-pair.html
  Gave: disable preemption on one peer, suspend to fail over, upgrade, make functional, repeat,
  re-enable preemption; "Peer version too old"; HA2 counters.
- "Install Content Updates", https://docs.paloaltonetworks.com/content/techdocs/en_US/pan-os/11-1/pan-os-upgrade/software-and-content-updates/install-content-and-software-updates.html
  Gave: content before PAN-OS, Antivirus needs Applications and Threats first, one download at a time,
  Threshold and New App-ID Threshold.
- "Upgrade Panorama" and "Upgrade/Downgrade Considerations" (same guide): navigation only, nothing used.

### API, bootstrap and software firewalls
- "Structure of a PAN-OS XML API Request", https://docs.paloaltonetworks.com/ngfw/api/getting-started/structure-of-a-pan-os-xml-api-request
- "Explore the XML API", https://docs.paloaltonetworks.com/ngfw/api/getting-started/explore-xmlapi
- "Access the PAN-OS REST API", https://docs.paloaltonetworks.com/ngfw/api/get-started-with-the-pan-os-rest-api/access-the-rest-api
  Gave: keygen, GET under 2K and POST up to 5MB, API browser at /api, debug cli on, type=op with cmd,
  REST URL and /restapi-doc, configuration completed through the XML API, pre and post rules on Panorama.
- "Create Bootstrap Configuration Files" (VM-Series),
  https://docs.paloaltonetworks.com/vm-series/getting-started/bootstrap-the-vm-series-firewall/create-bootstrap-configuration-files
  Gave: init-cfg.txt fields, failure address 192.168.1.1, panorama-server cloud, tplname, dgname,
  cgname, vm-auth-key, op-command-modes, bootstrap.xml naming, advanced routing in both files.
- "CN-Series" documentation home, https://docs.paloaltonetworks.com/content/techdocs/en_US/cn-series.html
  Gave: Helm charts (recommended) or Terraform, Panorama management, deployment mode names.
- "Cloud NGFW for AWS" documentation home, https://docs.paloaltonetworks.com/content/techdocs/en_US/cloud-ngfw/aws
  Gave: managed service, rulestacks, Panorama or Strata Cloud Manager, cloudngfwaws Terraform provider.

## Source tags used in facts.py
HA-LINKS, HA-MODES, HA-FAILOVER, HA-ACTPAS, HA-ACTACT: the five high availability pages. VWIRE-IF, AE-LACP, IFMGMT,
L2-INTF, L3-INTF, ZONE-CFG: interface and zone pages. ARE-ENGINE, LR-CFG, OSPF-CFG, BGP-CFG, RIP-CFG: routing pages. GP-PORTAL-AUTH,
GP-APP, GP-GW-CLIENT, GP-PRELOGON: GlobalProtect pages. PQ-8784, PQ-9370: quantum pages. AUTH-PROF,
ADMIN-ROLES, VSYS-EXT, VSYS-ADMIN, VSYS-SG, UID-HUB: authentication and virtual systems. LOG-FWD,
SLS-LOG, CG-COLL, UPG-HA, CONTENT: logging and updates. DEC-KEYS, FWD-PROXY, KEYS-MGMT, CERT-PROF, TLS-PROF,
SSH-PROF, GEN-CERT: certificates. GROUP-MAP, CIE-DIR, REDIST: User-ID. TPROXY, EPROXY, EPROXY-AUTH: web
proxy. XMLAPI, XMLAPI-EXPLORE, RESTAPI, BOOTSTRAP, CN-SERIES, CNGFW-AWS: automation. DG-RULES, TEMPLATES: Panorama.

## Could not be confirmed
- Number of questions and exam time: the certification page, datasheet, handbook and FAQ do not state
  them, and Pearson shows only the whole appointment time at booking. Left out of facts and landing.
- The PAN-OS version the exam is set on: not stated by the owner. Facts were read on current TechDocs
  (11.1 to 12.1 pages) and avoid version-bound defaults where pages differed.
- HA2 EtherType (two pages give 0x7261 and 0x7262) and redistribution hop limits (garbled reading): not used.
- Authentication profile Allow List default (differs by PAN-OS release): not used.

## Left out
- GRE tunnels and classic IKE gateway and IPSec tunnel settings (proxy IDs, tunnel monitoring): no
  TechDocs page for them could be opened within the search and fetch limits; the tunnels category is
  built from the quantum-resistant IKEv2 pages and the IKE facts on other pages.
- Application Command Center and custom reports, Terraform and Ansible details, AI Runtime Security,
  Kubernetes plugin detail: no page read. Strata Logging Service onboarding detail (ports, regions).
- Fees, voucher prices, model-by-model hardware limits, release-specific feature tables.
- Format facts (pass point, retakes, validity) go in the landing and FAQ, never in questions.

Primary passages for the revised questions were checked on 2026-12-20.

## Published manuals checked 2026-12-20

- Palo Alto Networks, PAN-OS Web Interface Help 10.2 (revised May 8, 2026), pages 921, 943 and 966.
  GlobalProtect gateway selection for dynamic passwords, Windows DNS fallback and the authentication server IP pool.
  https://docs.paloaltonetworks.com/content/dam/techdocs/en_US/pdf/ngfw/ngfw-help-10-2.pdf
- Palo Alto Networks, Panorama Administration (revised April 10, 2026), page 239.
  Step 4 distinguishes the WildFire Analysis profile from traffic session logging.
  https://docs.paloaltonetworks.com/content/dam/techdocs/en_US/pdf/panorama/panorama-administration.pdf

## Official recheck for 2027

- Palo Alto Networks, NGFW Engineer datasheet (November 2025) and Certification Handbook (NOV2026, https://www.paloaltonetworks.com/content/dam/pan/en_US/assets/pdf/ebooks/panw-certification-handbook.pdf), read 2027-01-01: domains 40/40/20%, 860 on 300 to 1000, English, retake waits 15/30/90 days, valid two years. No change.
