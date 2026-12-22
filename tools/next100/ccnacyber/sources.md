# Cisco CCNA Cybersecurity (200-201 CCNACBR): sources

Every question is original, written by Tigertest from the facts in `facts.py`. No official sample question, practice exam, exam dump or commercial prep question was read or used.

Owner: Cisco. Exam 200-201, Understanding Cisco Cybersecurity Operations Fundamentals (CCNACBR, formerly CBROPS), earns CCNA Cybersecurity, the certification called Cisco Certified Cybersecurity Associate and before that CyberOps Associate. Checked 2026-12-22 by a web search for a retirement date, a last day to test or a v2.0: none found. The CCNA v2.0 change on February 3, 2027 is for exam 200-301 only.

## Outline and format

- Understanding Cisco Cybersecurity Operations Fundamentals v1.2 (200-201), exam topics, 2 July 2025. https://learningcontent.cisco.com/documents/marketing/exam-topics/200-201-CCNACBR-v1.2_02July2025.pdf . Fetched 2026-12-22. A 120-minute exam associated with the CCNA Cybersecurity certification. 1.0 Security Concepts 20%, 2.0 Security Monitoring 25%, 3.0 Host-Based Analysis 20%, 4.0 Network Intrusion Analysis 20%, 5.0 Security Policies and Procedures 15%, with the numbered objectives under each. Cisco notes that other related topics may appear and that the guidelines may change without notice.
- The document gives no number of questions and no pass mark, so the spec has `passPct` null (raw scores) and says so in the FAQ.
- www.cisco.com answered HTTP 403 to every automated read, so nothing is cited from it. The Cisco Learning Network exam topics page is built by script and was not used as evidence.

## Subject sources

Cisco's outline names NIST SP 800-61, NIST SP 800-86, CVSS, the Cyber Kill Chain and the Diamond Model. The rest is taken from the standard, the tool's own documentation or MITRE. Each page below was fetched on 2026-12-22 and gave the passages quoted word for word in `facts.py` EVIDENCE. Pages were found by a search limited to the publisher's site or by following links from pages already read.


### NIST Special Publications

- NIST SP 800-162, January 2014, updated August 2019. https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-162.pdf . Edition: NIST SP 800-162, January 2014, updated August 2019. Fetched 2026-12-22. Gave: access control models.
- NIST SP 800-94, February 2007. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf . Edition: NIST SP 800-94, February 2007. Fetched 2026-12-22. Gave: NetFlow, logs and packet capture; alert classification; detection methods; evasion and C2 channels; host protection; inline sensors, taps and SPAN.
- NIST SP 800-92, September 2006. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf . Edition: NIST SP 800-92, September 2006. Fetched 2026-12-22. Gave: NetFlow, logs and packet capture; SIEM and log management.
- NIST SP 800-190, September 2017. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf . Edition: NIST SP 800-190, September 2017. Fetched 2026-12-22. Gave: cloud and container deployments.
- NIST SP 800-145, September 2011. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf . Edition: NIST SP 800-145, September 2011. Fetched 2026-12-22. Gave: cloud and container deployments.
- NIST SP 800-40 Rev. 4, April 2022. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf . Edition: NIST SP 800-40 Rev. 4, April 2022. Fetched 2026-12-22. Gave: asset, configuration and patch management; risk concepts.
- NIST SP 800-30 Rev. 1, September 2012. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf . Edition: NIST SP 800-30 Rev. 1, September 2012. Fetched 2026-12-22. Gave: risk concepts.
- NIST SP 800-150, October 2016. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf . Edition: NIST SP 800-150, October 2016. Fetched 2026-12-22. Gave: threat intelligence.
- NIST SP 800-86, August 2006. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf . Edition: NIST SP 800-86, August 2006. Fetched 2026-12-22. Gave: NetFlow, logs and packet capture; TCP, UDP, ICMP and ARP; Windows components; Wireshark and file extraction; evidence collection and integrity; malware analysis reports.
- NIST SP 800-83 Rev. 1, July 2013. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf . Edition: NIST SP 800-83 Rev. 1, July 2013. Fetched 2026-12-22. Gave: endpoint attacks and malware types; host protection.
- NIST SP 800-41 Rev. 1, September 2009. https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf . Edition: NIST SP 800-41 Rev. 1, September 2009. Fetched 2026-12-22. Gave: IP headers and fragmentation; firewalls and packet inspection; host protection.
- NIST SP 800-61 Rev. 2, August 2012. https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf . Edition: NIST SP 800-61 Rev. 2, August 2012. Fetched 2026-12-22. Gave: incident response organization and metrics; incident response phases; protected data and profiling.
- NIST SP 800-122, April 2010. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf . Edition: NIST SP 800-122, April 2010. Fetched 2026-12-22. Gave: protected data and profiling.
- NIST SP 800-124 Rev. 2, May 2023. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-124r2.pdf . Edition: NIST SP 800-124 Rev. 2, May 2023. Fetched 2026-12-22. Gave: asset, configuration and patch management.
- NIST SP 800-115, September 2008. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-115.pdf . Edition: NIST SP 800-115, September 2008. Fetched 2026-12-22. Gave: asset, configuration and patch management.
- NIST SP 800-66 Rev. 2, February 2024. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-66r2.pdf . Edition: NIST SP 800-66 Rev. 2, February 2024. Fetched 2026-12-22. Gave: protected data and profiling.

### Internet standards (RFCs)

- RFC 4949, Internet Security Glossary. https://datatracker.ietf.org/doc/html/rfc4949 . Edition: RFC 4949. Fetched 2026-12-22. Gave: access control models.
- RFC 8907, TACACS+. https://datatracker.ietf.org/doc/html/rfc8907 . Edition: RFC 8907. Fetched 2026-12-22. Gave: AAA protocols.
- RFC 2865, RADIUS. https://datatracker.ietf.org/doc/html/rfc2865 . Edition: RFC 2865. Fetched 2026-12-22. Gave: AAA protocols.
- RFC 7011, IPFIX. https://datatracker.ietf.org/doc/html/rfc7011 . Edition: RFC 7011. Fetched 2026-12-22. Gave: 5-tuple and data loss.
- RFC 7208, SPF. https://datatracker.ietf.org/doc/html/rfc7208 . Edition: RFC 7208. Fetched 2026-12-22. Gave: email authentication and filtering.
- RFC 7489, DMARC. https://datatracker.ietf.org/doc/html/rfc7489 . Edition: RFC 7489. Fetched 2026-12-22. Gave: email authentication and filtering.
- RFC 3022, Traditional NAT. https://datatracker.ietf.org/doc/html/rfc3022 . Edition: RFC 3022. Fetched 2026-12-22. Gave: NAT, tunnels, Tor and encrypted DNS.
- RFC 7239, Forwarded HTTP extension. https://datatracker.ietf.org/doc/html/rfc7239 . Edition: RFC 7239. Fetched 2026-12-22. Gave: NAT, tunnels, Tor and encrypted DNS.
- RFC 2784, GRE. https://datatracker.ietf.org/doc/html/rfc2784 . Edition: RFC 2784. Fetched 2026-12-22. Gave: NAT, tunnels, Tor and encrypted DNS.
- RFC 8484, DNS over HTTPS. https://datatracker.ietf.org/doc/html/rfc8484 . Edition: RFC 8484. Fetched 2026-12-22. Gave: NAT, tunnels, Tor and encrypted DNS.
- RFC 7858, DNS over TLS. https://datatracker.ietf.org/doc/html/rfc7858 . Edition: RFC 7858. Fetched 2026-12-22. Gave: NAT, tunnels, Tor and encrypted DNS.
- RFC 4987, TCP SYN flooding. https://datatracker.ietf.org/doc/html/rfc4987 . Edition: RFC 4987. Fetched 2026-12-22. Gave: denial of service and spoofing.
- RFC 9846, TLS 1.3, which replaces RFC 8446. https://datatracker.ietf.org/doc/html/rfc9846 . Edition: RFC 9846. Fetched 2026-12-22. Gave: certificates and TLS.
- RFC 5246, TLS 1.2. https://datatracker.ietf.org/doc/html/rfc5246 . Edition: RFC 5246. Fetched 2026-12-22. Gave: certificates and TLS.
- RFC 5280, X.509 certificate and CRL profile. https://datatracker.ietf.org/doc/html/rfc5280 . Edition: RFC 5280. Fetched 2026-12-22. Gave: certificates and TLS.
- RFC 2986, PKCS #10. https://datatracker.ietf.org/doc/html/rfc2986 . Edition: RFC 2986. Fetched 2026-12-22. Gave: certificates and TLS.
- RFC 7292, PKCS #12. https://datatracker.ietf.org/doc/html/rfc7292 . Edition: RFC 7292. Fetched 2026-12-22. Gave: certificates and TLS.
- RFC 5424, Syslog. https://datatracker.ietf.org/doc/html/rfc5424 . Edition: RFC 5424. Fetched 2026-12-22. Gave: Linux components.
- RFC 4648, Base-N encodings. https://datatracker.ietf.org/doc/html/rfc4648 . Edition: RFC 4648. Fetched 2026-12-22. Gave: malware analysis reports.
- RFC 1321, MD5. https://datatracker.ietf.org/doc/html/rfc1321 . Edition: RFC 1321. Fetched 2026-12-22. Gave: malware analysis reports.
- RFC 6234, US Secure Hash Algorithms. https://datatracker.ietf.org/doc/html/rfc6234 . Edition: RFC 6234. Fetched 2026-12-22. Gave: malware analysis reports.
- RFC 791, Internet Protocol. https://datatracker.ietf.org/doc/html/rfc791 . Edition: RFC 791. Fetched 2026-12-22. Gave: IP headers and fragmentation.
- RFC 8200, IPv6. https://datatracker.ietf.org/doc/html/rfc8200 . Edition: RFC 8200. Fetched 2026-12-22. Gave: IP headers and fragmentation.
- RFC 9293, TCP. https://datatracker.ietf.org/doc/html/rfc9293 . Edition: RFC 9293. Fetched 2026-12-22. Gave: TCP, UDP, ICMP and ARP.
- RFC 792, Internet Control Message Protocol. https://datatracker.ietf.org/doc/html/rfc792 . Edition: RFC 792. Fetched 2026-12-22. Gave: TCP, UDP, ICMP and ARP.
- RFC 768, User Datagram Protocol. https://datatracker.ietf.org/doc/html/rfc768 . Edition: RFC 768. Fetched 2026-12-22. Gave: TCP, UDP, ICMP and ARP.
- RFC 826, Address Resolution Protocol. https://datatracker.ietf.org/doc/html/rfc826 . Edition: RFC 826. Fetched 2026-12-22. Gave: TCP, UDP, ICMP and ARP.
- RFC 1035, Domain names. https://datatracker.ietf.org/doc/html/rfc1035 . Edition: RFC 1035. Fetched 2026-12-22. Gave: DNS.
- RFC 1939, POP3. https://datatracker.ietf.org/doc/html/rfc1939 . Edition: RFC 1939. Fetched 2026-12-22. Gave: email protocols.
- RFC 9051, IMAP4rev2. https://datatracker.ietf.org/doc/html/rfc9051 . Edition: RFC 9051. Fetched 2026-12-22. Gave: email protocols.
- RFC 5321, SMTP. https://datatracker.ietf.org/doc/html/rfc5321 . Edition: RFC 5321. Fetched 2026-12-22. Gave: email protocols.
- RFC 9110, HTTP semantics. https://datatracker.ietf.org/doc/html/rfc9110 . Edition: RFC 9110. Fetched 2026-12-22. Gave: HTTP.
- RFC 9113, HTTP/2. https://datatracker.ietf.org/doc/html/rfc9113 . Edition: RFC 9113. Fetched 2026-12-22. Gave: HTTP.

### MITRE ATT&CK techniques

- MITRE ATT&CK T1030. https://attack.mitre.org/techniques/T1030/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: 5-tuple and data loss.
- MITRE ATT&CK T1090.003. https://attack.mitre.org/techniques/T1090/003/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: NAT, tunnels, Tor and encrypted DNS.
- MITRE ATT&CK T1498.002. https://attack.mitre.org/techniques/T1498/002/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: denial of service and spoofing.
- MITRE ATT&CK T1557.002. https://attack.mitre.org/techniques/T1557/002/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: denial of service and spoofing.
- MITRE ATT&CK T1557.001. https://attack.mitre.org/techniques/T1557/001/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: denial of service and spoofing.
- MITRE ATT&CK T1110.003. https://attack.mitre.org/techniques/T1110/003/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: password and MFA attacks.
- MITRE ATT&CK T1110.004. https://attack.mitre.org/techniques/T1110/004/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: password and MFA attacks.
- MITRE ATT&CK T1110.002. https://attack.mitre.org/techniques/T1110/002/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: password and MFA attacks.
- MITRE ATT&CK T1621. https://attack.mitre.org/techniques/T1621/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: social engineering.
- MITRE ATT&CK T1566.002. https://attack.mitre.org/techniques/T1566/002/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: social engineering.
- MITRE ATT&CK T1566.004. https://attack.mitre.org/techniques/T1566/004/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: social engineering.
- MITRE ATT&CK T1204.004. https://attack.mitre.org/techniques/T1204/004/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: social engineering.
- MITRE ATT&CK T1014. https://attack.mitre.org/techniques/T1014/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: endpoint attacks and malware types.
- MITRE ATT&CK T1490. https://attack.mitre.org/techniques/T1490/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: endpoint attacks and malware types.
- MITRE ATT&CK T1090.004. https://attack.mitre.org/techniques/T1090/004/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: evasion and C2 channels.
- MITRE ATT&CK T1568.001. https://attack.mitre.org/techniques/T1568/001/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: evasion and C2 channels.
- MITRE ATT&CK T1568.002. https://attack.mitre.org/techniques/T1568/002/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: evasion and C2 channels.
- MITRE ATT&CK T1027.002. https://attack.mitre.org/techniques/T1027/002/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: evasion and C2 channels.
- MITRE ATT&CK T1095. https://attack.mitre.org/techniques/T1095/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: evasion and C2 channels.
- MITRE ATT&CK T1573.002. https://attack.mitre.org/techniques/T1573/002/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: certificates and TLS.
- MITRE ATT&CK T1573.001. https://attack.mitre.org/techniques/T1573/001/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: certificates and TLS.
- MITRE ATT&CK T1041. https://attack.mitre.org/techniques/T1041/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: 5-tuple and data loss.
- MITRE ATT&CK T1567. https://attack.mitre.org/techniques/T1567/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: 5-tuple and data loss.
- MITRE ATT&CK T1685.005. https://attack.mitre.org/techniques/T1685/005/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Windows audit and system events.
- MITRE ATT&CK T1547.001. https://attack.mitre.org/techniques/T1547/001/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Windows components.
- MITRE ATT&CK T1003.002. https://attack.mitre.org/techniques/T1003/002/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Windows components.
- MITRE ATT&CK T1003.001. https://attack.mitre.org/techniques/T1003/001/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Windows components.
- MITRE ATT&CK T1070.006. https://attack.mitre.org/techniques/T1070/006/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Windows components.
- MITRE ATT&CK T1218.005. https://attack.mitre.org/techniques/T1218/005/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Windows components.
- MITRE ATT&CK T1003.008. https://attack.mitre.org/techniques/T1003/008/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Linux components.
- MITRE ATT&CK T1548.001. https://attack.mitre.org/techniques/T1548/001/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Linux components.
- MITRE ATT&CK T1685.006. https://attack.mitre.org/techniques/T1685/006/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Linux components.
- MITRE ATT&CK T1070.003. https://attack.mitre.org/techniques/T1070/003/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Linux components.
- MITRE ATT&CK T1574.006. https://attack.mitre.org/techniques/T1574/006/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: Linux components.
- MITRE ATT&CK T1497. https://attack.mitre.org/techniques/T1497/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: malware analysis reports.
- MITRE ATT&CK T1055.012. https://attack.mitre.org/techniques/T1055/012/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: malware analysis reports.
- MITRE ATT&CK T1505.003. https://attack.mitre.org/techniques/T1505/003/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: malware analysis reports.
- MITRE ATT&CK T1036.007. https://attack.mitre.org/techniques/T1036/007/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: malware analysis reports.
- MITRE ATT&CK T1071.004. https://attack.mitre.org/techniques/T1071/004/ . Edition: MITRE ATT&CK, page read December 2026. Fetched 2026-12-22. Gave: DNS.

### MITRE CWE

- CWE-79. https://cwe.mitre.org/data/definitions/79.html . Edition: CWE, page read December 2026. Fetched 2026-12-22. Gave: web application attacks.
- CWE-89. https://cwe.mitre.org/data/definitions/89.html . Edition: CWE, page read December 2026. Fetched 2026-12-22. Gave: web application attacks.
- CWE-78. https://cwe.mitre.org/data/definitions/78.html . Edition: CWE, page read December 2026. Fetched 2026-12-22. Gave: web application attacks.
- CWE-22. https://cwe.mitre.org/data/definitions/22.html . Edition: CWE, page read December 2026. Fetched 2026-12-22. Gave: web application attacks.
- CWE-918. https://cwe.mitre.org/data/definitions/918.html . Edition: CWE, page read December 2026. Fetched 2026-12-22. Gave: web application attacks.
- CWE-120. https://cwe.mitre.org/data/definitions/120.html . Edition: CWE, page read December 2026. Fetched 2026-12-22. Gave: endpoint attacks and malware types.

### FIRST

- CVSS v3.1, June 2019. https://www.first.org/cvss/v3.1/specification-document . Edition: CVSS v3.1, June 2019. Fetched 2026-12-22. Gave: CVSS.
- TLP version 2.0, August 2022. https://www.first.org/tlp/ . Edition: TLP version 2.0, August 2022. Fetched 2026-12-22. Gave: threat intelligence.

### Microsoft Learn (Windows security auditing)

- Microsoft Learn, event 4624, logon types. https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624 . Edition: Microsoft Learn, page read December 2026. Fetched 2026-12-22. Gave: Windows logon events.
- Microsoft Learn, audit logon events. https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/basic-audit-logon-events . Edition: Microsoft Learn, page read December 2026. Fetched 2026-12-22. Gave: Windows logon events.
- Microsoft Learn, event 4625, monitoring recommendations. https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625 . Edition: Microsoft Learn, page read December 2026. Fetched 2026-12-22. Gave: Windows logon events.
- Microsoft Learn, event 4648. https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4648 . Edition: Microsoft Learn, page read December 2026. Fetched 2026-12-22. Gave: Windows logon events.
- Microsoft Learn, Appendix L: Events to Monitor. https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor . Edition: Microsoft Learn, page read December 2026. Fetched 2026-12-22. Gave: Windows audit and system events.

### Tool documentation

- tcpdump 4.99.7. https://www.tcpdump.org/manpages/tcpdump.1-4.99.7.html . Edition: tcpdump 4.99.7. Fetched 2026-12-22. Gave: NetFlow, logs and packet capture.
- Wireshark User's Guide, version 5.1.0. https://www.wireshark.org/download/docs/Wireshark%20User%27s%20Guide.pdf . Edition: Wireshark User's Guide, version 5.1.0. Fetched 2026-12-22. Gave: Wireshark and file extraction; regular expressions.

### Intrusion analysis models

- Caltagirone, Pendergast and Betz, July 2013. https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf . Edition: Caltagirone, Pendergast and Betz, July 2013. Fetched 2026-12-22. Gave: evidence and attribution; kill chain and Diamond Model.
- Hutchins, Cloppert and Amin, 2011. https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/cyber/LM-White-Paper-Intel-Driven-Defense.pdf . Edition: Hutchins, Cloppert and Amin, 2011. Fetched 2026-12-22. Gave: evidence and attribution; kill chain and Diamond Model.

### Evidence law

- Cornell LII, Wex: circumstantial evidence. https://www.law.cornell.edu/wex/circumstantial_evidence . Edition: Wex, reviewed January 2022. Fetched 2026-12-22. Gave: evidence and attribution.
- Cornell LII, Wex: corroborating evidence. https://www.law.cornell.edu/wex/corroborating_evidence . Edition: Wex, page read December 2026. Fetched 2026-12-22. Gave: evidence and attribution.
- Federal Rules of Evidence, Rule 1001(d). https://www.law.cornell.edu/rules/fre/rule_1001 . Edition: Federal Rules of Evidence, current text read December 2026. Fetched 2026-12-22. Gave: evidence and attribution.
- Federal Rules of Evidence, Rule 1002. https://www.law.cornell.edu/rules/fre/rule_1002 . Edition: Federal Rules of Evidence, current text read December 2026. Fetched 2026-12-22. Gave: evidence and attribution.

## Notes on editions

- NIST withdrew SP 800-61 Rev. 2 on April 3, 2025 and replaced it with Rev. 3, which is organized by the Cybersecurity Framework 2.0 and drops the four-phase life cycle. Cisco's v1.2 topics (July 2025) still list the Rev. 2 phases (5.4 and 5.5), so the bank tests Rev. 2 and every such fact and stem names it. Recheck when Cisco issues new topics.
- CVSS: the outline lists Scope and Temporal metrics, which exist in v3.1 and not in v4.0, so facts use v3.1 and name it.
- RFC 9846 replaces RFC 8446 for TLS 1.3. The facts taken from it also hold for RFC 8446.
- MITRE ATT&CK pages change several times a year. Recheck a quote before editing its fact.
- FIRST TLP is version 2.0; the version 1.0 table in NIST SP 800-150 was not used.

## Not confirmed

- The number of scored questions, the pass mark and the current price: not published on a page that could be read.
- Whether the live exam uses item types other than multiple choice.

## Left out

- Exam registration, fees, recertification and Cisco course content.
- Configuration of Cisco products: the outline asks what the technologies do, not how to configure them.
- Sliding window anomaly detection, run book automation, DevSecOps, CMMC and payment card data (PSI): named in the outline, but no free primary source with a testable rule was read in this run.
- NIST SP 800-61 Rev. 3 categories, for the reason above.
