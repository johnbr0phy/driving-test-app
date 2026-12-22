"""Fact sheet for Cisco CCNA Cybersecurity (200-201 CCNACBR, exam topics v1.2). Written after research and
before any question (tools/fastbuild/BUILDER.md, section 2). Each fact has its passage in EVIDENCE, copied word
for word from the page listed in sources.md, and its topic in TOPICS (topics.json).
"""

FACTS = [
    ('F001', 'SEC', 'rule', 'Under discretionary access control, the entity that owns a resource grants and revokes access to it.', 'RFC 4949, discretionary access control'),
    ('F002', 'SEC', 'rule', 'Under mandatory access control, access is decided by comparing the security label on a resource with the clearance of the user.', 'RFC 4949, mandatory access control'),
    ('F003', 'SEC', 'rule', 'Under mandatory access control, a user who is cleared to access a resource cannot choose to give another user access to it.', 'RFC 4949, mandatory access control'),
    ('F004', 'SEC', 'rule', 'Under role-based access control, permissions are assigned to roles, and user identities are assigned to roles separately.', 'RFC 4949, role-based access control'),
    ('F005', 'SEC', 'condition', 'In attribute-based access control, time and location are environment conditions: factors independent of the subject and the object that can still influence the access decision.', 'NIST SP 800-162, section 2'),
    ('F006', 'SEC', 'rule', 'Attribute-based access control decides a request by evaluating attributes of the subject, the object and the requested operation, and sometimes environment conditions, against policy.', 'NIST SP 800-162, abstract'),
    ('F007', 'SEC', 'number', 'TACACS+ runs over TCP, on server port 49.', 'RFC 8907, section 3.4'),
    ('F008', 'SEC', 'number', 'The officially assigned UDP port for RADIUS is 1812; early deployments used 1645.', 'RFC 2865, status note'),
    ('F009', 'SEC', 'rule', 'TACACS+ separates authentication, authorization and accounting, so a deployment can use one of them without the other two.', 'RFC 8907, section 3'),
    ('F010', 'SEC', 'rule', 'In CVSS v3.1, a flaw that is triggered when a user is tricked into opening a malicious document has the Attack Vector value Local.', 'CVSS v3.1 specification, 2.1.1'),
    ('F011', 'SEC', 'rule', 'In CVSS v3.1, an attack that must be launched from the same local IP subnet, such as an ARP flood, has the Attack Vector value Adjacent.', 'CVSS v3.1 specification, 2.1.1'),
    ('F012', 'SEC', 'condition', 'In CVSS v3.1, Attack Vector is Network even when the attacker has to be inside the same corporate intranet to exploit the system.', 'CVSS v3.1 specification, 2.1.1 scoring guidance'),
    ('F013', 'SEC', 'rule', 'In CVSS v3.1, an attack that first requires winning a race condition or getting into the network path between target and resource has Attack Complexity High.', 'CVSS v3.1 specification, 2.1.2'),
    ('F014', 'SEC', 'condition', 'In CVSS v3.1, the need for a user to take some action is left out of Attack Complexity and is scored under User Interaction instead.', 'CVSS v3.1 specification, 2.1.2'),
    ('F015', 'SEC', 'rule', 'In CVSS v3.1, Privileges Required is usually None for reflected cross-site scripting and for hard-coded credential vulnerabilities.', 'CVSS v3.1 specification, 2.1.3 scoring guidance'),
    ('F016', 'SEC', 'condition', 'In CVSS v3.1, Scope is Changed when an exploited vulnerability can affect resources managed by a different security authority than the vulnerable component.', 'CVSS v3.1 specification, 2.2'),
    ('F017', 'SEC', 'rule', 'In the CVSS v3.1 temporal metrics, the less official and permanent a fix is, the higher the score, so an official patch lowers the score more than a workaround.', 'CVSS v3.1 specification, 3.2'),
    ('F018', 'SEC', 'rule', 'In CVSS v3.1, exploit code that may need substantial modification by a skilled attacker is rated Proof-of-Concept, not Functional.', 'CVSS v3.1 specification, 3.1'),
    ('F019', 'SEC', 'condition', 'In CVSS v3.1, an analyst raises the score for an asset whose business function depends mostly on uptime by setting its Availability Requirement higher, which is an environmental metric.', 'CVSS v3.1 specification, 4 and 4.1'),
    ('F020', 'SEC', 'number', 'On the CVSS v3.1 severity scale, Critical is 9.0 to 10.0 and High is 7.0 to 8.9.', 'CVSS v3.1 specification, 5'),
    ('F021', 'SEC', 'rule', 'Signature-based detection is largely ineffective against previously unknown threats and many variants of known ones; a changed malware filename is enough to miss a match.', 'NIST SP 800-94, 2.3.1'),
    ('F022', 'SEC', 'condition', 'Signature-based detection misses an attack made up of several events when no single event clearly indicates an attack.', 'NIST SP 800-94, 2.3.1'),
    ('F023', 'SEC', 'rule', 'In anomaly-based detection, a static profile eventually becomes inaccurate and must be regenerated periodically, while a dynamic profile is adjusted constantly.', 'NIST SP 800-94, 2.3.2'),
    ('F024', 'SEC', 'condition', 'An attacker can evade a dynamic anomaly profile by starting with small amounts of malicious activity and slowly increasing it.', 'NIST SP 800-94, 2.3.2'),
    ('F025', 'SEC', 'rule', 'Stateful protocol analysis compares traffic with vendor-developed universal profiles of how a protocol should be used, while anomaly-based detection uses profiles specific to the host or network.', 'NIST SP 800-94, 2.3.3'),
    ('F026', 'SEC', 'rule', 'The main drawback of agentless log collection by a SIEM is that nothing is filtered or aggregated on the host, so more data crosses the network.', 'NIST SP 800-92, 3.4'),
    ('F027', 'SEC', 'condition', 'With agentless collection, the SIEM server may need credentials to authenticate to each logging host.', 'NIST SP 800-92, 3.4'),
    ('F028', 'SEC', 'definition', 'Event aggregation replaces many similar log entries with a single entry that holds a count of the occurrences.', 'NIST SP 800-92, 3.2'),
    ('F029', 'SEC', 'rule', "Converting every source's dates and times to one format is log normalization, not aggregation or correlation.", 'NIST SP 800-92, 3.2'),
    ('F030', 'SEC', 'rule', 'Containers on one host share its operating system kernel, so they are less strongly separated from each other than virtual machines are by a hypervisor.', 'NIST SP 800-190, 2'),
    ('F031', 'SEC', 'rule', 'A running container is not patched in place: it is destroyed and replaced with a new container that has the updates.', 'NIST SP 800-190, 2.1'),
    ('F032', 'SEC', 'condition', 'A container run in privileged mode has access to all the devices on the host and can affect every other container running there.', 'NIST SP 800-190, 3.4'),
    ('F033', 'SEC', 'role', 'In infrastructure as a service, the customer controls the operating systems, storage and deployed applications, but not the underlying cloud infrastructure.', 'NIST SP 800-145, 2'),
    ('F034', 'SEC', 'role', 'In software as a service, the customer controls neither the operating systems nor individual application capabilities, apart from limited user-specific settings.', 'NIST SP 800-145, 2'),
    ('F035', 'SEC', 'rule', 'Buying cybersecurity insurance is a way to transfer risk, not to mitigate or avoid it.', 'NIST SP 800-40r4, 2.1'),
    ('F036', 'SEC', 'rule', "NIST SP 800-30: the likelihood of an adversarial threat is based on the adversary's intent, capability and targeting; other threats are estimated from historical evidence and data.", 'NIST SP 800-30r1, 2.3.1'),
    ('F037', 'SEC', 'rule', 'Quantitative risk assessments are the type that best supports cost-benefit analysis of alternative risk responses.', 'NIST SP 800-30r1, 2.3.2'),
    ('F038', 'SEC', 'sequence', "In tactics, techniques and procedures, tactics are the highest-level description of an actor's behavior and procedures are the most detailed.", 'NIST SP 800-150, 2.1'),
    ('F039', 'SEC', 'rule', "Information marked TLP:AMBER may be shared on a need-to-know basis within the recipient's organization and with its clients; TLP:AMBER+STRICT limits it to the organization.", 'FIRST TLP 2.0, 3b'),
    ('F040', 'SEC', 'rule', 'Information marked TLP:GREEN may be shared with peers and partners in the community, but not through publicly accessible channels.', 'FIRST TLP 2.0, 3c'),
    ('F041', 'SEC', 'rule', 'The 5-tuple that identifies a flow is the source IP address, destination IP address, source port, destination port and transport protocol.', 'RFC 7011, section 2'),
    ('F042', 'SEC', 'condition', 'Outbound transfers split into fixed-size chunks below a certain size suggest exfiltration that is trying not to trip data transfer threshold alerts.', 'MITRE ATT&CK T1030'),
    ('F099', 'SEC', 'condition', 'Data stolen over the existing command and control channel uses the same protocol as that channel.', 'MITRE ATT&CK T1041'),
    ('F100', 'SEC', 'condition', 'Exfiltration to a popular web service is hard to spot, because hosts often used the service before the compromise and firewall rules may already allow it.', 'MITRE ATT&CK T1567'),
    ('F043', 'MON', 'rule', 'Flow data records addresses, ports, start and end times and the number of packets and bytes sent in a session.', 'NIST SP 800-94, 6.1.1'),
    ('F044', 'MON', 'condition', 'Traffic flow data can show whether two hosts also communicated in the days or weeks before an alert.', 'NIST SP 800-86, 6.4.2'),
    ('F045', 'MON', 'rule', 'In tcpdump output, the flags [S.] mean SYN and ACK are both set, because a period stands for ACK.', 'tcpdump man page, TCP Packets'),
    ('F046', 'MON', 'rule', 'The tcpdump option -r reads packets from a saved capture file, and such a file is created with the -w option.', 'tcpdump man page, OPTIONS'),
    ('F047', 'MON', 'rule', 'The tcpdump option -n stops it from converting addresses and port numbers to names.', 'tcpdump man page, OPTIONS'),
    ('F048', 'MON', 'rule', 'A web proxy often keeps a record of every URL accessed through it, so its log can show which pages a user requested.', 'NIST SP 800-92, 2.1.1'),
    ('F049', 'MON', 'rule', 'Routers that block traffic usually log only its most basic characteristics, while a firewall can also track traffic state and inspect content.', 'NIST SP 800-92, 2.1.1'),
    ('F050', 'MON', 'rule', 'An SPF record tells receivers which hosts are permitted to use a domain name in the MAIL FROM or HELO identity.', 'RFC 7208, section 1'),
    ('F051', 'MON', 'rule', "DMARC compares the domain owner's policy and the message's From header address with the SPF and DKIM results.", 'RFC 7489, section 4'),
    ('F052', 'MON', 'rule', 'A DMARC policy of quarantine asks receivers to treat failing mail as suspicious, for example by placing it in the spam folder, while reject asks them to refuse it.', 'RFC 7489, section 6.3'),
    ('F053', 'MON', 'condition', 'Behind port address translation, many internal hosts appear outside as one IP address, told apart only by translated TCP or UDP ports.', 'RFC 3022, abstract'),
    ('F054', 'MON', 'condition', "When users go through a proxy, the web server sees requests as coming from the proxy's IP address, not the client's.", 'RFC 7239, section 1'),
    ('F055', 'MON', 'rule', 'X-Forwarded-For is the common non-standard HTTP header a proxy uses to pass on the client address it hides.', 'RFC 7239, section 1'),
    ('F056', 'MON', 'number', 'GRE tunnels appear in the IPv4 header as protocol number 47.', 'RFC 2784, section 4'),
    ('F057', 'MON', 'condition', 'With traffic sent through several chained proxies such as Tor, a defender can typically identify only the last proxy before the traffic entered the network.', 'MITRE ATT&CK T1090.003'),
    ('F058', 'MON', 'condition', 'DNS inspection that relies on reading unencrypted DNS stops working when clients use DNS over HTTPS.', 'RFC 8484, section 10'),
    ('F059', 'MON', 'number', 'DNS over TLS listens on TCP port 853 by default, while DNS over HTTPS uses port 443 and mixes with other HTTPS traffic.', 'RFC 7858, 3.1; RFC 8484, section 8'),
    ('F060', 'MON', 'rule', "A SYN flood fills the server's backlog of half-open connections, usually with SYNs from spoofed addresses that never answer the SYN-ACK.", 'RFC 4987, 2.2'),
    ('F061', 'MON', 'condition', "In a reflection attack, the packets sent to third-party servers carry the victim's address as their spoofed source address.", 'MITRE ATT&CK T1498.002'),
    ('F062', 'MON', 'rule', 'DNS and NTP are the two prominent protocols abused for reflection amplification floods.', 'MITRE ATT&CK T1498.002'),
    ('F063', 'MON', 'rule', 'ARP cache poisoning works because ARP is stateless and requires no authentication, so devices accept false replies.', 'MITRE ATT&CK T1557.002'),
    ('F064', 'MON', 'condition', 'A gratuitous ARP reply from an attacker falsely announces ownership of an IP address to every device on the local segment.', 'MITRE ATT&CK T1557.002'),
    ('F065', 'MON', 'number', 'Unexpected answers on UDP 5355 or UDP 137 point to name resolution poisoning, because those ports carry LLMNR and NBT-NS.', 'MITRE ATT&CK T1557.001'),
    ('F066', 'MON', 'rule', 'Password spraying tries one password, or a short list, against many accounts so that no single account locks out.', 'MITRE ATT&CK T1110.003'),
    ('F067', 'MON', 'rule', 'Credential stuffing uses username and password pairs from breaches of unrelated accounts, relying on password reuse.', 'MITRE ATT&CK T1110.004'),
    ('F068', 'MON', 'condition', "Password cracking recovers passwords from stolen hashes, and it is usually done on the attacker's own systems, outside the target network.", 'MITRE ATT&CK T1110.002'),
    ('F069', 'MON', 'rule', 'In stored cross-site scripting, the injected content is saved by the application and served to later visitors; in the reflected kind, the victim is made to send it, commonly in a URL parameter.', 'CWE-79, Description'),
    ('F070', 'MON', 'rule', 'Setting the HttpOnly attribute on a session cookie can keep client-side scripts from reading it, which limits cookie theft through cross-site scripting.', 'CWE-79, Potential Mitigations'),
    ('F071', 'MON', 'rule', "Input such as name' OR 'a'='a in a request is a SQL injection attempt that makes the WHERE clause always true, so the query returns every row.", 'CWE-89, Demonstrative Examples'),
    ('F072', 'MON', 'rule', 'Prepared statements and parameterized queries defend against SQL injection, but building the query string dynamically inside them can bring the flaw back.', 'CWE-89, Potential Mitigations'),
    ('F073', 'MON', 'condition', 'A command separator placed in a hostname field that is passed to nslookup is an OS command injection attempt: it runs a second program chosen by the attacker.', 'CWE-78, Description'),
    ('F074', 'MON', 'rule', 'The ../ sequence in a requested file name is a path traversal attempt, because it is read as the parent directory of the current location.', 'CWE-22, Description'),
    ('F075', 'MON', 'condition', 'In server-side request forgery, the request to an internal host comes from the web server itself, so it can get past a firewall that blocks the attacker directly.', 'CWE-918, Common Consequences'),
    ('F076', 'MON', 'rule', 'Repeated MFA push notifications the user did not start are an attempt to get access by MFA fatigue, and they usually mean the attacker already has valid credentials.', 'MITRE ATT&CK T1621'),
    ('F077', 'MON', 'rule', 'In a URL such as http://google.com@1157586937, the text before the @ symbol is automatically discarded, so google.com is not where the link goes.', 'MITRE ATT&CK T1566.002'),
    ('F078', 'MON', 'rule', 'In callback phishing, the email tells the victim to call a phone number, and the victim is directed to the malicious URL or download during the call.', 'MITRE ATT&CK T1566.004'),
    ('F079', 'MON', 'condition', 'A ClickFix lure shows a fake error and gets the user to paste and run a command, which helps it bypass email filtering and browser sandboxing.', 'MITRE ATT&CK T1204.004'),
    ('F080', 'MON', 'rule', 'A worm is self-contained and usually spreads without user action, while a virus inserts copies of itself into host programs or files.', 'NIST SP 800-83r1, 2.1'),
    ('F081', 'MON', 'rule', 'A Trojan horse does not replicate itself: it looks benign but has a hidden malicious purpose.', 'NIST SP 800-83r1, 2.1'),
    ('F082', 'MON', 'rule', 'A rootkit hides malware by intercepting and changing the operating system API calls that supply system information.', 'MITRE ATT&CK T1014'),
    ('F083', 'MON', 'rule', 'Address space layout randomization makes a buffer overflow harder to exploit because the attacker cannot reliably predict where the code to jump to is.', 'CWE-120, Potential Mitigations'),
    ('F084', 'MON', 'condition', 'The command vssadmin.exe delete shadows /all /quiet deletes every volume shadow copy, a step used to block recovery alongside ransomware encryption.', 'MITRE ATT&CK T1490'),
    ('F085', 'MON', 'rule', 'Domain fronting shows as one domain name in the TLS SNI field and a different one in the HTTP Host header.', 'MITRE ATT&CK T1090.004'),
    ('F086', 'MON', 'rule', 'One domain name whose IP addresses change very often, with short time-to-live values, is the sign of fast flux DNS.', 'MITRE ATT&CK T1568.001'),
    ('F087', 'MON', 'condition', 'A host that queries many random-looking domain names is a sign of a domain generation algorithm, which malware uses to find its command and control server.', 'MITRE ATT&CK T1568.002'),
    ('F088', 'MON', 'rule', 'Packing an executable changes its file signature, which can defeat signature-based detection; the original code is usually decompressed only in memory.', 'MITRE ATT&CK T1027.002'),
    ('F089', 'MON', 'rule', 'Flooding an IDS with traffic that sets off many alerts, to hide a real attack running at the same time, is called blinding.', 'NIST SP 800-94, 4.3.3.4'),
    ('F090', 'MON', 'condition', 'ICMP is attractive for hiding command and control because every IP host must support it and it is less often monitored than TCP or UDP.', 'MITRE ATT&CK T1095'),
    ('F091', 'MON', 'rule', 'TLS 1.3 removed static RSA key exchange, so all of its public-key key exchanges provide forward secrecy.', 'RFC 9846, 1.2'),
    ('F092', 'MON', 'condition', 'In TLS 1.3, every handshake message after the ServerHello is encrypted, so a passive sensor can no longer read the server certificate.', 'RFC 9846, 1.2 and section 2'),
    ('F093', 'MON', 'rule', 'A TLS 1.2 cipher suite names the key exchange algorithm as well as the encryption and MAC algorithms; a TLS 1.3 suite names only the record protection algorithm and a hash.', 'RFC 5246, 7.4.1.2; RFC 9846, 1.2'),
    ('F094', 'MON', 'rule', 'A certificate revocation list identifies each revoked certificate by its serial number.', 'RFC 5280, 3.3'),
    ('F095', 'MON', 'rule', "A certificate signing request in PKCS #10 format carries the subject's name and public key and is signed by the entity requesting the certificate.", 'RFC 2986, section 3'),
    ('F096', 'MON', 'rule', 'A PKCS #12 file can hold a private key together with certificates, unlike a PKCS #10 request.', 'RFC 7292, abstract; RFC 2986, section 3'),
    ('F097', 'MON', 'rule', "To send someone a confidential message with asymmetric cryptography, the sender encrypts it with the receiver's public key.", 'MITRE ATT&CK T1573.002'),
    ('F098', 'MON', 'rule', 'AES and RC4 are symmetric algorithms, while RSA and ElGamal are asymmetric.', 'MITRE ATT&CK T1573.001 and T1573.002'),
    ('F101', 'HBA', 'number', 'In Windows event 4624, logon type 10 is a remote interactive logon through Remote Desktop.', 'Microsoft Learn, event 4624, logon types'),
    ('F102', 'HBA', 'number', 'In Windows event 4624, logon type 3 is a logon to the computer from the network, not at its console.', 'Microsoft Learn, event 4624, logon types'),
    ('F103', 'HBA', 'number', 'In Windows event 4624, logon type 11 means cached credentials were used and the domain controller was not contacted.', 'Microsoft Learn, event 4624, logon types'),
    ('F104', 'HBA', 'number', 'In Windows event 4624, logon type 5 means the Service Control Manager started a service.', 'Microsoft Learn, event 4624, logon types'),
    ('F105', 'HBA', 'number', 'Windows Security event 4625 records a failed logon.', 'Microsoft Learn, audit logon events'),
    ('F106', 'HBA', 'number', 'A failed Windows logon with sub status 0xC0000064 means the account name was wrong; several in a row suggest user enumeration.', 'Microsoft Learn, event 4625, monitoring recommendations'),
    ('F107', 'HBA', 'number', 'A failed Windows logon with sub status 0xC000006A means the password was wrong for the account.', 'Microsoft Learn, event 4625, monitoring recommendations'),
    ('F108', 'HBA', 'rule', "Windows event 4648 is generated when a process logs on by explicitly giving an account's credentials, as the RUNAS command does.", 'Microsoft Learn, event 4648'),
    ('F109', 'HBA', 'condition', 'Windows logs event 4624 on the computer that was accessed, not on the computer the user came from.', 'Microsoft Learn, event 4624'),
    ('F110', 'HBA', 'number', 'Windows Security event 1102 means the audit log was cleared.', 'Microsoft Learn, Appendix L: Events to Monitor'),
    ('F111', 'HBA', 'number', 'Windows Security event 4688 records that a new process was created.', 'Microsoft Learn, Appendix L: Events to Monitor'),
    ('F112', 'HBA', 'number', 'Windows Security event 4720 records that a user account was created.', 'Microsoft Learn, Appendix L: Events to Monitor'),
    ('F113', 'HBA', 'number', 'Windows Security event 4698 records that a scheduled task was created.', 'Microsoft Learn, Appendix L: Events to Monitor'),
    ('F114', 'HBA', 'number', 'Windows Security event 4740 records that a user account was locked out.', 'Microsoft Learn, Appendix L: Events to Monitor'),
    ('F115', 'HBA', 'rule', 'The command wevtutil cl security clears the Windows Security event log.', 'MITRE ATT&CK T1685.005'),
    ('F116', 'HBA', 'rule', 'A program added under the Registry key Software\\Microsoft\\Windows\\CurrentVersion\\Run starts when a user logs in, so it is a common persistence location.', 'MITRE ATT&CK T1547.001'),
    ('F117', 'HBA', 'rule', 'The Security Account Manager database holds the local accounts of a Windows host and can be copied out with reg save HKLM\\sam.', 'MITRE ATT&CK T1003.002'),
    ('F118', 'HBA', 'condition', "A tool that dumps the memory of lsass.exe is after credentials, because Windows keeps logged-on users' credential material in that process.", 'MITRE ATT&CK T1003.001'),
    ('F119', 'HBA', 'condition', 'A file listed as invoice.txt:hidden.exe is using an NTFS alternate data stream, a named stream attached to an ordinary file.', 'NIST SP 800-86, 4.2.1'),
    ('F120', 'HBA', 'rule', 'To spot timestomping on NTFS, compare the $STANDARD_INFORMATION times with $FILE_NAME: the first can be changed at user level, the second normally cannot.', 'MITRE ATT&CK T1070.006'),
    ('F121', 'HBA', 'rule', 'The Windows utility mshta.exe runs HTML Application (.hta) files and can run script outside the browser.', 'MITRE ATT&CK T1218.005'),
    ('F122', 'HBA', 'rule', 'On modern Linux systems, password hashes are stored in /etc/shadow, which by default only root can read.', 'MITRE ATT&CK T1003.008'),
    ('F123', 'HBA', 'rule', "On Linux, /etc/passwd holds each account's user ID, group ID, home directory and login shell.", 'MITRE ATT&CK T1003.008'),
    ('F124', 'HBA', 'sign', "An s in place of the x in a Linux file's permissions means setuid or setgid is set, so the program runs with the privileges of its owner or group.", 'MITRE ATT&CK T1548.001'),
    ('F125', 'HBA', 'number', 'The Linux command chmod 4777 on a file sets its setuid bit.', 'MITRE ATT&CK T1548.001'),
    ('F126', 'HBA', 'rule', 'On Linux, authentication logs are kept in /var/log/auth.log or /var/log/secure.', 'MITRE ATT&CK T1685.006'),
    ('F127', 'HBA', 'rule', 'On Linux, login records are kept in /var/log/wtmp and utmp, separate from the authentication log.', 'MITRE ATT&CK T1685.006'),
    ('F128', 'HBA', 'rule', "When a Linux user logs off, the session's command history is written to .bash_history in the user's home directory.", 'MITRE ATT&CK T1070.003'),
    ('F129', 'HBA', 'rule', 'The Linux environment variable LD_PRELOAD makes chosen shared libraries load before system libraries, so malware can use it to hijack function calls.', 'MITRE ATT&CK T1574.006'),
    ('F130', 'HBA', 'number', 'Syslog severity runs from 0, the most severe (Emergency), to 7 (Debug).', 'RFC 5424, 6.2.1'),
    ('F131', 'HBA', 'number', 'A syslog priority value is the facility number times 8 plus the severity number.', 'RFC 5424, 6.2.1'),
    ('F132', 'HBA', 'condition', 'Network IDS sensors cannot analyze activity inside encrypted traffic, but a host-based agent on the endpoint can see it unencrypted.', 'NIST SP 800-94, 7.1.2'),
    ('F133', 'HBA', 'condition', 'File integrity checking detects only that a file has already been changed; it does not stop the change.', 'NIST SP 800-94, 7.2.2.1'),
    ('F134', 'HBA', 'condition', 'A host-based firewall protects a server even from hosts on its own subnet, which no network firewall separates from it.', 'NIST SP 800-41r1, 2.2.1'),
    ('F135', 'HBA', 'rule', 'On-access scanning checks each file as it is downloaded, opened or run, while on-demand scanning runs only when a user starts it.', 'NIST SP 800-83r1, appendix A'),
    ('F136', 'HBA', 'rule', 'Antivirus software should first try to disinfect an infected file, and quarantine or delete it only when it cannot be disinfected.', 'NIST SP 800-83r1, 3.4.1'),
    ('F137', 'HBA', 'rule', 'Indirect evidence does not prove a fact by itself but gives rise to a logical inference that the fact exists.', 'Cornell LII, Wex: circumstantial evidence'),
    ('F138', 'HBA', 'rule', 'A second log that confirms what an existing piece of evidence already shows is corroborating evidence.', 'Cornell LII, Wex: corroborating evidence'),
    ('F139', 'HBA', 'condition', 'Under the US Federal Rules of Evidence, an accurate printout of electronically stored information counts as an original.', 'Federal Rules of Evidence, Rule 1001(d)'),
    ('F140', 'HBA', 'rule', 'Under the best evidence rule, the original of a recording or document is required to prove its content unless a rule or statute says otherwise.', 'Federal Rules of Evidence, Rule 1002'),
    ('F141', 'HBA', 'condition', 'Compromised hosts and hop points used in an attack are what the victim usually sees as the adversary, so a source address alone does not establish attribution.', 'Diamond Model paper, 4.3'),
    ('F142', 'HBA', 'rule', 'IP addresses and email addresses are atomic indicators, while hash values are computed indicators.', 'Lockheed Martin kill chain paper, 3.1'),
    ('F143', 'HBA', 'number', 'A 64-character hexadecimal hash in a malware report is the length of SHA-256; MD5 gives 32 characters.', 'RFC 6234, section 1; RFC 1321, abstract; RFC 4648, section 8'),
    ('F144', 'HBA', 'rule', 'Changing a single bit in a file produces a completely different message digest, so a slightly altered sample will not match a known malware hash.', 'NIST SP 800-86, 4.2.2'),
    ('F145', 'HBA', 'sign', 'One or two equals signs at the end of a long string of letters and digits are padding and suggest base64 encoding.', 'RFC 4648, section 4'),
    ('F146', 'HBA', 'condition', 'Malware that does nothing in a sandbox may have detected the virtual environment and held back its real functions, so a clean report is not proof the file is safe.', 'MITRE ATT&CK T1497'),
    ('F147', 'HBA', 'sequence', 'In process hollowing, malware creates a process in a suspended state, removes its memory and replaces it with malicious code.', 'MITRE ATT&CK T1055.012'),
    ('F148', 'HBA', 'condition', 'A web server process such as w3wp.exe that starts cmd.exe or powershell.exe is a sign of a web shell.', 'MITRE ATT&CK T1505.003, detection AN1108'),
    ('F149', 'HBA', 'condition', 'An attachment that shows as File.txt may really be File.txt.exe: the last extension decides how Windows opens it, and it can be hidden from view.', 'MITRE ATT&CK T1036.007'),
    ('F150', 'NIA', 'rule', 'A stateless packet filter does not keep track of the state of each flow, so it cannot associate several requests in one session with each other.', 'NIST SP 800-41r1, 2.1.1'),
    ('F151', 'NIA', 'condition', 'A stateful firewall drops a packet whose header claims to belong to an established connection when no matching entry exists in its state table.', 'NIST SP 800-41r1, 2.1.2'),
    ('F152', 'NIA', 'condition', 'Telling that instant messaging is running over port 80 takes application-layer inspection; the port number alone does not show it.', 'NIST SP 800-41r1, 2.1.3'),
    ('F153', 'NIA', 'rule', 'An application-proxy gateway never allows a direct connection between two hosts: it makes one connection to the client and another to the destination.', 'NIST SP 800-41r1, 2.1.4'),
    ('F154', 'NIA', 'rule', 'To block attack traffic itself, an IPS sensor must be deployed inline, because a passive sensor sees only a copy of the traffic.', 'NIST SP 800-94, 4.2'),
    ('F155', 'NIA', 'condition', 'A switch spanning port may not show all traffic when the switch is under heavy load.', 'NIST SP 800-94, 4.2'),
    ('F156', 'NIA', 'rule', 'A network tap is connected directly to the network media, and installing one generally involves some network downtime.', 'NIST SP 800-94, 4.2'),
    ('F157', 'NIA', 'rule', 'A passive IDS sensor can try to end an attack session by sending TCP resets to both endpoints, but the resets often arrive too late.', 'NIST SP 800-94, 4.3.4'),
    ('F158', 'NIA', 'rule', 'An IDS sensor in stealth mode has no IP address on its monitoring interfaces, so other hosts cannot start connections to it.', 'NIST SP 800-94, 4.4.1'),
    ('F159', 'NIA', 'rule', 'When an IDS fails to raise an alert on real malicious activity, that is a false negative.', 'NIST SP 800-94, 2.1'),
    ('F160', 'NIA', 'rule', 'Tuning an IDS to miss fewer attacks normally produces more false positives, and so more analyst work.', 'NIST SP 800-94, 2.1'),
    ('F161', 'NIA', 'number', 'The minimum valid IPv4 header length field value is 5, which means 20 bytes because the field counts 32-bit words.', 'RFC 791, 3.1'),
    ('F162', 'NIA', 'number', 'The IPv4 fragment offset is measured in units of 8 octets, and the first fragment has offset zero.', 'RFC 791, 3.1'),
    ('F163', 'NIA', 'rule', 'In an IPv4 header, the MF flag set to 1 means more fragments follow, and it is 0 on the last fragment.', 'RFC 791, 3.1'),
    ('F164', 'NIA', 'condition', 'Fragments that overlap each other, or a set with no first fragment, should not exist in normal communications and suggest an attack.', 'NIST SP 800-41r1, 2.1.1'),
    ('F165', 'NIA', 'rule', 'In IPv6, only the source node fragments packets; routers along the path do not.', 'RFC 8200, 4.5'),
    ('F166', 'NIA', 'rule', 'The IPv6 Next Header field does the job of the IPv4 Protocol field and uses the same values.', 'RFC 8200, section 3'),
    ('F167', 'NIA', 'condition', 'A TCP SYN sent to a closed port is answered with a reset.', 'RFC 9293, 3.5.2'),
    ('F168', 'NIA', 'condition', 'A UDP datagram sent to a closed port can bring back an ICMP type 3, code 3 message: port unreachable.', 'RFC 792, destination unreachable'),
    ('F169', 'NIA', 'number', 'In IPv4, ICMP type 8 is an echo request and type 0 is the echo reply.', 'RFC 792, echo or echo reply'),
    ('F170', 'NIA', 'condition', 'A router that discards a packet because its time to live reached zero can send an ICMP time exceeded message to the source.', 'RFC 792, time exceeded'),
    ('F171', 'NIA', 'number', 'The smallest valid value in the UDP length field is 8, because the field counts the 8-byte header as well as the data.', 'RFC 768, Fields'),
    ('F172', 'NIA', 'rule', 'An ARP request is broadcast to all stations on the local Ethernet, and the reply is sent only to the host that asked.', 'RFC 826, packet generation and reception'),
    ('F173', 'NIA', 'rule', 'A source MAC address in a captured frame belongs to the device that last forwarded it, not necessarily to the host that created the packet.', 'NIST SP 800-86, 6.1.4'),
    ('F174', 'NIA', 'condition', 'Source addresses are spoofed most often in attacks that need no established connection; spoofing is far harder when a connection must be set up.', 'NIST SP 800-86, 6.4.4'),
    ('F175', 'NIA', 'number', 'DNS uses UDP port 53 for standard queries, but UDP is not acceptable for zone transfers, which use TCP port 53.', 'RFC 1035, 4.2'),
    ('F176', 'NIA', 'number', 'DNS response code 3, Name Error, means the domain name in the query does not exist.', 'RFC 1035, 4.1.1'),
    ('F177', 'NIA', 'condition', 'A DNS TXT record carries text strings, which gives tunneling a place to hide data; an A record carries a host address and an MX record a mail exchange.', 'RFC 1035, 3.2.2'),
    ('F178', 'NIA', 'number', 'A single label in a DNS name can be at most 63 octets and the whole name at most 255.', 'RFC 1035, 2.3.4'),
    ('F179', 'NIA', 'number', 'POP3 listens on TCP port 110.', 'RFC 1939, section 3'),
    ('F180', 'NIA', 'number', 'IMAP uses TCP port 143 for cleartext connections and port 993 for implicit TLS.', 'RFC 9051, 2.1'),
    ('F181', 'NIA', 'rule', 'Each SMTP gateway adds its own Received line above the existing ones, so the oldest hop is at the bottom of the header.', 'RFC 5321, 3.7.2'),
    ('F182', 'NIA', 'rule', 'SMTP cannot authenticate the sender at the transport level, so a forged sender address is easy to create.', 'RFC 5321, 7.1'),
    ('F183', 'NIA', 'number', 'HTTP status 401 means valid credentials are missing; 403 means the server understood the request but refuses it.', 'RFC 9110, 15.5.2 and 15.5.4'),
    ('F184', 'NIA', 'number', 'HTTP status 407 means the client must authenticate to a proxy, not to the web server.', 'RFC 9110, 15.5.8'),
    ('F185', 'NIA', 'rule', 'An HTTP CONNECT request in a proxy log asks the proxy to open a tunnel, and it names only the destination host and port, not a page.', 'RFC 9110, 9.3.6'),
    ('F186', 'NIA', 'rule', 'The HTTP Referer header shows the resource from which the requested URL was obtained, so it can show which page led a user to a malicious site.', 'RFC 9110, 10.1.3'),
    ('F187', 'NIA', 'rule', 'HTTP/2 uses binary message framing, and h2 is its identifier when it runs over TLS.', 'RFC 9113, introduction and 3.1'),
    ('F188', 'NIA', 'rule', 'In Wireshark, File > Export Objects > HTTP saves files that were transferred over HTTP in a capture to disk.', "Wireshark User's Guide, Export Objects"),
    ('F189', 'NIA', 'rule', 'The Wireshark filter tcp.flags.syn matches every TCP packet, because the field is always present; tcp.flags.syn == 1 matches only those with SYN set.', "Wireshark User's Guide, 6.4"),
    ('F190', 'NIA', 'sign', 'A file whose header starts with the signature FF D8 is a JPEG image.', 'NIST SP 800-86, 4.3'),
    ('F191', 'NIA', 'rule', 'The Wireshark filter http.host matches "acme\\\\.(org|com|net)" finds acme.org, acme.com or acme.net: the bar separates alternatives.', "Wireshark User's Guide, 6.4"),
    ('F192', 'NIA', 'rule', 'In Wireshark display filters, matches takes a regular expression, while contains looks for a literal value.', "Wireshark User's Guide, 6.4"),
    ('F193', 'NIA', 'rule', 'To match a literal parenthesis in a regular expression, it must be escaped with a backslash, because a bare one opens a group.', "Wireshark User's Guide, 6.4"),
    ('F222', 'NIA', 'rule', 'A whitelist of trusted hosts is used in an IDS to reduce false positives from activity already known to be benign.', 'NIST SP 800-94, 3.2.3'),
    ('F223', 'NIA', 'condition', 'Host-based IDS alerts from log analysis or file monitoring often need outside context, because replacing a system file can be normal maintenance or an attack.', 'NIST SP 800-94, 7.2.2.2'),
    ('F194', 'POL', 'sequence', 'NIST SP 800-61 Rev. 2 orders incident response as preparation; detection and analysis; containment, eradication and recovery; and post-incident activity.', 'NIST SP 800-61r2, section 3'),
    ('F195', 'POL', 'rule', 'NIST SP 800-61 Rev. 2: a precursor is a sign that an incident may occur in the future, while an indicator is a sign that one may have occurred or be occurring now.', 'NIST SP 800-61r2, 3.2.2'),
    ('F196', 'POL', 'condition', 'NIST SP 800-61 Rev. 2: log entries showing that a vulnerability scanner was used against a web server are a precursor, not an indicator.', 'NIST SP 800-61r2, 3.2.2'),
    ('F197', 'POL', 'rule', 'NIST SP 800-61 Rev. 2: deleting malware and disabling breached user accounts belong to eradication, not to containment or recovery.', 'NIST SP 800-61r2, 3.3.4'),
    ('F198', 'POL', 'rule', 'NIST SP 800-61 Rev. 2: restoring from clean backups, installing patches and changing passwords are recovery actions.', 'NIST SP 800-61r2, 3.3.4'),
    ('F199', 'POL', 'number', 'NIST SP 800-61 Rev. 2: the lessons learned meeting should be held within several days of the end of the incident.', 'NIST SP 800-61r2, 3.4.1'),
    ('F200', 'POL', 'role', 'NIST SP 800-61 Rev. 2: before redirecting an attacker to a sandbox to watch them, the response team should discuss the strategy with the legal department.', 'NIST SP 800-61r2, 3.3.1'),
    ('F201', 'POL', 'rule', 'NIST SP 800-61 Rev. 2: an attack that uses brute force to degrade or destroy a service, such as a DDoS, has the attack vector attrition.', 'NIST SP 800-61r2, 3.2.1'),
    ('F202', 'POL', 'number', 'NIST SP 800-61 Rev. 2: the incident response plan should be reviewed at least annually.', 'NIST SP 800-61r2, 2.3.2'),
    ('F203', 'POL', 'role', 'NIST SP 800-61 Rev. 2: a coordinating team advises other incident response teams without having authority over them.', 'NIST SP 800-61r2, 2.4.1'),
    ('F204', 'POL', 'rule', "NIST SP 800-61 Rev. 2: the measure of how quickly an incident was found runs from the beginning of the incident to its discovery; response time runs from the first report to the team's response.", 'NIST SP 800-61r2, 3.4.2'),
    ('F205', 'POL', 'condition', 'NIST SP 800-61 Rev. 2: an organization that can no longer provide a critical service to a subset of its users has a medium functional impact; high means no users at all get it.', 'NIST SP 800-61r2, table 3-2'),
    ('F206', 'POL', 'sequence', 'NIST SP 800-86 recommends collecting network connections first, then login sessions, contents of memory, running processes, open files, network configuration and operating system time.', 'NIST SP 800-86, 5.2.1.3'),
    ('F207', 'POL', 'rule', 'A disk image is verified by comparing the message digest of the copied media with one computed from the original before imaging.', 'NIST SP 800-86, 4.2.2'),
    ('F208', 'POL', 'rule', 'A bit stream image copies free space and slack space, which a logical backup does not capture.', 'NIST SP 800-86, 4.2.2'),
    ('F209', 'POL', 'condition', 'Removing power from a computer can preserve swap and temporary files that a graceful shutdown might alter or delete, but volatile data is lost.', 'NIST SP 800-86, 5.2.2 and 3.1.2'),
    ('F210', 'POL', 'rule', 'Chain of custody requires a log of every person who had physical custody of the evidence, what they did with it and when.', 'NIST SP 800-86, 3.1.2'),
    ('F211', 'POL', 'condition', 'NIST SP 800-40: a system that can no longer be patched, such as one at end of life, should be handled by isolation or another method that lowers its risk.', 'NIST SP 800-40r4, 3.3'),
    ('F212', 'POL', 'condition', 'Under the NIST SP 800-122 definition, medical, educational and financial information counts as PII when it is linked or linkable to an individual.', 'NIST SP 800-122, 2.1'),
    ('F213', 'POL', 'condition', 'NIST SP 800-122: a list of credit scores with no other information about the people does not distinguish a specific individual.', 'NIST SP 800-122, 2.1'),
    ('F214', 'POL', 'rule', 'Network profiling records average and peak bandwidth use at various days and times, so that departures from normal are easier to see.', 'NIST SP 800-61r2, 3.2.4'),
    ('F215', 'POL', 'sequence', 'In the Cyber Kill Chain, weaponization comes after reconnaissance and before delivery: it couples a remote access trojan with an exploit into a deliverable payload.', 'Lockheed Martin kill chain paper, 3.2'),
    ('F216', 'POL', 'rule', 'In the Cyber Kill Chain, placing a backdoor on the victim system to keep access is the installation phase.', 'Lockheed Martin kill chain paper, 3.2'),
    ('F217', 'POL', 'sequence', 'In the Cyber Kill Chain, a compromised host beaconing out to a controller server is command and control, the phase after installation.', 'Lockheed Martin kill chain paper, 3.2'),
    ('F218', 'POL', 'rule', 'In the Cyber Kill Chain, data exfiltration belongs to actions on objectives, the last phase.', 'Lockheed Martin kill chain paper, 3.2'),
    ('F219', 'POL', 'rule', 'The four core features of an event in the Diamond Model are adversary, infrastructure, capability and victim.', 'Diamond Model paper, abstract'),
    ('F220', 'POL', 'rule', 'In the Diamond Model, an IP address or domain name used for command and control is infrastructure, while a tool or technique is capability.', 'Diamond Model paper, 4.2 and 4.3'),
    ('F221', 'POL', 'rule', 'In the Diamond Model, events ordered by phase for one adversary and victim form an activity thread; similar events and threads are grouped into activity groups.', 'Diamond Model paper, section 4'),
    ('F224', 'POL', 'condition', 'Delaying routine patches makes emergency patching slower, because earlier patches that the new one depends on must be installed first.', 'NIST SP 800-40r4, 3.3'),
    ('F225', 'POL', 'rule', "On personally owned phones, mobile application management suits users' privacy better than mobile device management.", 'NIST SP 800-124r2, 4.2'),
    ('F226', 'POL', 'condition', 'Built-in remote wipe on iOS and Android works only when the lost device is powered on and connected to the network.', 'NIST SP 800-124r2, 4.3'),
    ('F227', 'POL', 'condition', 'A vulnerability scanner can have a high false positive rate, reporting vulnerabilities that do not exist, so someone with network and operating system expertise should interpret its results.', 'NIST SP 800-115, 4.3'),
    ('F228', 'POL', 'condition', "Under HIPAA, information about payment for a person's health care counts as individually identifiable health information when it identifies that person.", 'NIST SP 800-66r2, glossary, citing 45 CFR 160.103'),
]

TOPICS = {
    'F001': 'access control models',
    'F002': 'access control models',
    'F003': 'access control models',
    'F004': 'access control models',
    'F005': 'access control models',
    'F006': 'access control models',
    'F007': 'AAA protocols',
    'F008': 'AAA protocols',
    'F009': 'AAA protocols',
    'F010': 'CVSS',
    'F011': 'CVSS',
    'F012': 'CVSS',
    'F013': 'CVSS',
    'F014': 'CVSS',
    'F015': 'CVSS',
    'F016': 'CVSS',
    'F017': 'CVSS',
    'F018': 'CVSS',
    'F019': 'CVSS',
    'F020': 'CVSS',
    'F021': 'detection methods',
    'F022': 'detection methods',
    'F023': 'detection methods',
    'F024': 'detection methods',
    'F025': 'detection methods',
    'F026': 'SIEM and log management',
    'F027': 'SIEM and log management',
    'F028': 'SIEM and log management',
    'F029': 'SIEM and log management',
    'F030': 'cloud and container deployments',
    'F031': 'cloud and container deployments',
    'F032': 'cloud and container deployments',
    'F033': 'cloud and container deployments',
    'F034': 'cloud and container deployments',
    'F035': 'risk concepts',
    'F036': 'risk concepts',
    'F037': 'risk concepts',
    'F038': 'threat intelligence',
    'F039': 'threat intelligence',
    'F040': 'threat intelligence',
    'F041': '5-tuple and data loss',
    'F042': '5-tuple and data loss',
    'F043': 'NetFlow, logs and packet capture',
    'F044': 'NetFlow, logs and packet capture',
    'F045': 'NetFlow, logs and packet capture',
    'F046': 'NetFlow, logs and packet capture',
    'F047': 'NetFlow, logs and packet capture',
    'F048': 'NetFlow, logs and packet capture',
    'F049': 'NetFlow, logs and packet capture',
    'F050': 'email authentication and filtering',
    'F051': 'email authentication and filtering',
    'F052': 'email authentication and filtering',
    'F053': 'NAT, tunnels, Tor and encrypted DNS',
    'F054': 'NAT, tunnels, Tor and encrypted DNS',
    'F055': 'NAT, tunnels, Tor and encrypted DNS',
    'F056': 'NAT, tunnels, Tor and encrypted DNS',
    'F057': 'NAT, tunnels, Tor and encrypted DNS',
    'F058': 'NAT, tunnels, Tor and encrypted DNS',
    'F059': 'NAT, tunnels, Tor and encrypted DNS',
    'F060': 'denial of service and spoofing',
    'F061': 'denial of service and spoofing',
    'F062': 'denial of service and spoofing',
    'F063': 'denial of service and spoofing',
    'F064': 'denial of service and spoofing',
    'F065': 'denial of service and spoofing',
    'F066': 'password and MFA attacks',
    'F067': 'password and MFA attacks',
    'F068': 'password and MFA attacks',
    'F069': 'web application attacks',
    'F070': 'web application attacks',
    'F071': 'web application attacks',
    'F072': 'web application attacks',
    'F073': 'web application attacks',
    'F074': 'web application attacks',
    'F075': 'web application attacks',
    'F076': 'social engineering',
    'F077': 'social engineering',
    'F078': 'social engineering',
    'F079': 'social engineering',
    'F080': 'endpoint attacks and malware types',
    'F081': 'endpoint attacks and malware types',
    'F082': 'endpoint attacks and malware types',
    'F083': 'endpoint attacks and malware types',
    'F084': 'endpoint attacks and malware types',
    'F085': 'evasion and C2 channels',
    'F086': 'evasion and C2 channels',
    'F087': 'evasion and C2 channels',
    'F088': 'evasion and C2 channels',
    'F089': 'evasion and C2 channels',
    'F090': 'evasion and C2 channels',
    'F091': 'certificates and TLS',
    'F092': 'certificates and TLS',
    'F093': 'certificates and TLS',
    'F094': 'certificates and TLS',
    'F095': 'certificates and TLS',
    'F096': 'certificates and TLS',
    'F097': 'certificates and TLS',
    'F098': 'certificates and TLS',
    'F099': '5-tuple and data loss',
    'F100': '5-tuple and data loss',
    'F101': 'Windows logon events',
    'F102': 'Windows logon events',
    'F103': 'Windows logon events',
    'F104': 'Windows logon events',
    'F105': 'Windows logon events',
    'F106': 'Windows logon events',
    'F107': 'Windows logon events',
    'F108': 'Windows logon events',
    'F109': 'Windows logon events',
    'F110': 'Windows audit and system events',
    'F111': 'Windows audit and system events',
    'F112': 'Windows audit and system events',
    'F113': 'Windows audit and system events',
    'F114': 'Windows audit and system events',
    'F115': 'Windows audit and system events',
    'F116': 'Windows components',
    'F117': 'Windows components',
    'F118': 'Windows components',
    'F119': 'Windows components',
    'F120': 'Windows components',
    'F121': 'Windows components',
    'F122': 'Linux components',
    'F123': 'Linux components',
    'F124': 'Linux components',
    'F125': 'Linux components',
    'F126': 'Linux components',
    'F127': 'Linux components',
    'F128': 'Linux components',
    'F129': 'Linux components',
    'F130': 'Linux components',
    'F131': 'Linux components',
    'F132': 'host protection',
    'F133': 'host protection',
    'F134': 'host protection',
    'F135': 'host protection',
    'F136': 'host protection',
    'F137': 'evidence and attribution',
    'F138': 'evidence and attribution',
    'F139': 'evidence and attribution',
    'F140': 'evidence and attribution',
    'F141': 'evidence and attribution',
    'F142': 'evidence and attribution',
    'F143': 'malware analysis reports',
    'F144': 'malware analysis reports',
    'F145': 'malware analysis reports',
    'F146': 'malware analysis reports',
    'F147': 'malware analysis reports',
    'F148': 'malware analysis reports',
    'F149': 'malware analysis reports',
    'F150': 'firewalls and packet inspection',
    'F151': 'firewalls and packet inspection',
    'F152': 'firewalls and packet inspection',
    'F153': 'firewalls and packet inspection',
    'F154': 'inline sensors, taps and SPAN',
    'F155': 'inline sensors, taps and SPAN',
    'F156': 'inline sensors, taps and SPAN',
    'F157': 'inline sensors, taps and SPAN',
    'F158': 'inline sensors, taps and SPAN',
    'F159': 'alert classification',
    'F160': 'alert classification',
    'F161': 'IP headers and fragmentation',
    'F162': 'IP headers and fragmentation',
    'F163': 'IP headers and fragmentation',
    'F164': 'IP headers and fragmentation',
    'F165': 'IP headers and fragmentation',
    'F166': 'IP headers and fragmentation',
    'F167': 'TCP, UDP, ICMP and ARP',
    'F168': 'TCP, UDP, ICMP and ARP',
    'F169': 'TCP, UDP, ICMP and ARP',
    'F170': 'TCP, UDP, ICMP and ARP',
    'F171': 'TCP, UDP, ICMP and ARP',
    'F172': 'TCP, UDP, ICMP and ARP',
    'F173': 'TCP, UDP, ICMP and ARP',
    'F174': 'TCP, UDP, ICMP and ARP',
    'F175': 'DNS',
    'F176': 'DNS',
    'F177': 'DNS',
    'F178': 'DNS',
    'F179': 'email protocols',
    'F180': 'email protocols',
    'F181': 'email protocols',
    'F182': 'email protocols',
    'F183': 'HTTP',
    'F184': 'HTTP',
    'F185': 'HTTP',
    'F186': 'HTTP',
    'F187': 'HTTP',
    'F188': 'Wireshark and file extraction',
    'F189': 'Wireshark and file extraction',
    'F190': 'Wireshark and file extraction',
    'F191': 'regular expressions',
    'F192': 'regular expressions',
    'F193': 'regular expressions',
    'F194': 'incident response phases',
    'F195': 'incident response phases',
    'F196': 'incident response phases',
    'F197': 'incident response phases',
    'F198': 'incident response phases',
    'F199': 'incident response phases',
    'F200': 'incident response phases',
    'F201': 'incident response phases',
    'F202': 'incident response organization and metrics',
    'F203': 'incident response organization and metrics',
    'F204': 'incident response organization and metrics',
    'F205': 'incident response organization and metrics',
    'F206': 'evidence collection and integrity',
    'F207': 'evidence collection and integrity',
    'F208': 'evidence collection and integrity',
    'F209': 'evidence collection and integrity',
    'F210': 'evidence collection and integrity',
    'F211': 'asset, configuration and patch management',
    'F212': 'protected data and profiling',
    'F213': 'protected data and profiling',
    'F214': 'protected data and profiling',
    'F215': 'kill chain and Diamond Model',
    'F216': 'kill chain and Diamond Model',
    'F217': 'kill chain and Diamond Model',
    'F218': 'kill chain and Diamond Model',
    'F219': 'kill chain and Diamond Model',
    'F220': 'kill chain and Diamond Model',
    'F221': 'kill chain and Diamond Model',
    'F222': 'alert classification',
    'F223': 'alert classification',
    'F224': 'asset, configuration and patch management',
    'F225': 'asset, configuration and patch management',
    'F226': 'asset, configuration and patch management',
    'F227': 'asset, configuration and patch management',
    'F228': 'protected data and profiling',
}

EVIDENCE = {
    'F001': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc4949', 'edition': 'RFC 4949', 'locator': 'RFC 4949, discretionary access control', 'quote': 'enforces a security policy based on the identity of system entities and the authorizations associated with the identities and (b) incorporates a concept of ownership in which access rights for a system resource may be granted and revoked by the entity that owns the resource.'},
    ],
    'F002': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc4949', 'edition': 'RFC 4949', 'locator': 'RFC 4949, mandatory access control', 'quote': 'An access control service that enforces a security policy based on comparing (a) security labels, which indicate how sensitive or critical system resources are, with (b) security clearances, which indicate that system entities are eligible to access certain resources.'},
    ],
    'F003': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc4949', 'edition': 'RFC 4949', 'locator': 'RFC 4949, mandatory access control', 'quote': 'This kind of access control is called "mandatory" because an entity that has clearance to access a resource is not permitted, just by its own volition, to enable another entity to access that resource.'},
    ],
    'F004': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc4949', 'edition': 'RFC 4949', 'locator': 'RFC 4949, role-based access control', 'quote': 'Administrators assign permissions to roles as needed to perform functions in the system. Administrators separately assign user identities to roles.'},
    ],
    'F005': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-162.pdf', 'edition': 'NIST SP 800-162, January 2014, updated August 2019', 'locator': 'NIST SP 800-162, section 2', 'quote': 'Environment conditions are dynamic factors, independent of subject and object, that may be used as attributes at decision time to influence an access decision. Examples of environment conditions include time, location, threat level, and temperature.'},
    ],
    'F006': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-162.pdf', 'edition': 'NIST SP 800-162, January 2014, updated August 2019', 'locator': 'NIST SP 800-162, abstract', 'quote': 'ABAC is a logical access control methodology where authorization to perform a set of operations is determined by evaluating attributes associated with the subject, object, requested operations, and, in some cases, environment conditions against policy, rules, or relationships that describe the allowable operations for a given set of attributes.'},
    ],
    'F007': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc8907', 'edition': 'RFC 8907', 'locator': 'RFC 8907, section 3.4', 'quote': 'TACACS+ uses TCP for its transport. TCP Server port 49 is allocated by IANA for TACACS+ traffic.'},
    ],
    'F008': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc2865', 'edition': 'RFC 2865', 'locator': 'RFC 2865, status note', 'quote': 'The early deployment of RADIUS was done using UDP port number 1645, which conflicts with the "datametrics" service. The officially assigned port number for RADIUS is 1812.'},
    ],
    'F009': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc8907', 'edition': 'RFC 8907', 'locator': 'RFC 8907, section 3', 'quote': 'The separation of authentication, authorization, and accounting is a key element of the design of TACACS+ protocol. Essentially, it makes TACACS+ a suite of three protocols. This document will address each one in separate sections. Although TACACS+ defines all three, an implementation or deployment is not required to employ all three.'},
    ],
    'F010': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 2.1.1', 'quote': 'Local (L) The vulnerable component is not bound to the network stack and the attacker’s path is via read/write/execute capabilities. Either: the attacker exploits the vulnerability by accessing the target system locally (e.g., keyboard, console), or remotely (e.g., SSH); or the attacker relies on User Interaction by another person to perform actions required to exploit the vulnerability (e.g., using social engineering techniques to trick a legitimate user into opening a malicious document).'},
    ],
    'F011': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 2.1.1', 'quote': 'Adjacent (A) The vulnerable component is bound to the network stack, but the attack is limited at the protocol level to a logically adjacent topology. This can mean an attack must be launched from the same shared physical (e.g., Bluetooth or IEEE 802.11) or logical (e.g., local IP subnet) network, or from within a secure or otherwise limited administrative domain (e.g., MPLS, secure VPN to an administrative network zone). One example of an Adjacent attack would be an ARP (IPv4) or neighbor discovery (IPv6) flood leading to a denial of service on the local LAN segment'},
    ],
    'F012': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 2.1.1 scoring guidance', 'quote': 'Network should be used even if the attacker is required to be on the same intranet to exploit the vulnerable system (e.g., the attacker can only exploit the vulnerability from inside a corporate network).'},
    ],
    'F013': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 2.1.2', 'quote': "High (H) A successful attack depends on conditions beyond the attacker's control. That is, a successful attack cannot be accomplished at will, but requires the attacker to invest in some measurable amount of effort in preparation or execution against the vulnerable component before a successful attack can be expected.2 For example, a successful attack may depend on an attacker overcoming any of the following conditions: The attacker must gather knowledge about the environment in which the vulnerable target/component exists. For example, a requirement to collect details on target configuration settings, sequence numbers, or shared secrets. The attacker must prepare the target environment to improve exploit reliability. For example, repeated exploitation to win a race condition, or overcoming advanced exploit mitigation techniques. The attacker must inject themselves into the logical network path between the target and the resource requested by the victim in order to read and/or modify network communications (e.g., a man in the middle attack)."},
    ],
    'F014': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 2.1.2', 'quote': 'the assessment of this metric excludes any requirements for user interaction in order to exploit the vulnerability (such conditions are captured in the User Interaction metric).'},
    ],
    'F015': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 2.1.3 scoring guidance', 'quote': 'Privileges Required is usually None for hard-coded credential vulnerabilities or vulnerabilities requiring social engineering (e.g., reflected cross-site scripting,'},
    ],
    'F016': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 2.2', 'quote': 'Changed (C) An exploited vulnerability can affect resources beyond the security scope managed by the security authority of the vulnerable component. In this case, the vulnerable component and the impacted component are different and managed by different security authorities.'},
    ],
    'F017': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 3.2', 'quote': 'Workarounds or hotfixes may offer interim remediation until an official patch or upgrade is issued. Each of these respective stages adjusts the Temporal Score downwards, reflecting the decreasing urgency as remediation becomes final. The list of possible values is presented in Table 10. The less official and permanent a fix, the higher the vulnerability score.'},
    ],
    'F018': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 3.1', 'quote': 'Functional (F) Functional exploit code is available. The code works in most situations where the vulnerability exists. Proof-of-Concept (P) Proof-of-concept exploit code is available, or an attack demonstration is not practical for most systems. The code or technique is not functional in all situations and may require substantial modification by a skilled attacker.'},
    ],
    'F019': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 4 and 4.1', 'quote': 'Security Requirements (CR, IR, AR) These metrics enable the analyst to customize the CVSS score depending on the importance of the affected IT asset to a user’s organization, measured in terms of Confidentiality, Integrity, and Availability. That is, if an IT asset supports a business function for which Availability is most important, the analyst can assign a greater value to Availability relative to Confidentiality and Integrity.'},
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 4 and 4.1', 'quote': '4. Environmental Metrics These metrics enable the analyst to customize the CVSS score depending on the importance of the affected IT asset to a user’s organization'},
    ],
    'F020': [
        {'url': 'https://www.first.org/cvss/v3.1/specification-document', 'edition': 'CVSS v3.1, June 2019', 'locator': 'CVSS v3.1 specification, 5', 'quote': 'Table 14: Qualitative severity rating scale Rating CVSS Score None 0.0 Low 0.1 - 3.9 Medium 4.0 - 6.9 High 7.0 - 8.9 Critical 9.0 - 10.0'},
    ],
    'F021': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 2.3.1', 'quote': 'Signature-based detection is very effective at detecting known threats but largely ineffective at detecting previously unknown threats, threats disguised by the use of evasion techniques, and many variants of known threats. For example, if an attacker modified the malware in the previous example to use a filename of “freepics2.exe”, a signature looking for “freepics.exe” would not match it.'},
    ],
    'F022': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 2.3.1', 'quote': 'This limitation prevents signature-based detection methods from detecting attacks that comprise multiple events if none of the events contains a clear indication of an attack.'},
    ],
    'F023': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 2.3.2', 'quote': 'Once generated, a static profile is unchanged unless the IDPS is specifically directed to generate a new profile. A dynamic profile is adjusted constantly as additional events are observed. Because systems and networks change over time, the corresponding measures of normal behavior also change; a static profile will eventually become inaccurate, so it needs to be regenerated periodically.'},
    ],
    'F024': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 2.3.2', 'quote': 'Dynamic profiles do not have this problem, but they are susceptible to evasion attempts from attackers. For example, an attacker can perform small amounts of malicious activity occasionally, then slowly increase the frequency and quantity of activity.'},
    ],
    'F025': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 2.3.3', 'quote': 'Unlike anomaly-based detection, which uses host or network-specific profiles, stateful protocol analysis relies on vendor-developed universal profiles that specify how particular protocols should and should not be used.'},
    ],
    'F026': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf', 'edition': 'NIST SP 800-92, September 2006', 'locator': 'NIST SP 800-92, 3.4', 'quote': 'The primary disadvantage is the lack of filtering and aggregation at the individual host level, which can cause significantly larger amounts of data to be transferred over networks'},
    ],
    'F027': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf', 'edition': 'NIST SP 800-92, September 2006', 'locator': 'NIST SP 800-92, 3.4', 'quote': 'Another potential disadvantage of the agentless method is that the SIEM server may need credentials for authenticating to each logging host.'},
    ],
    'F028': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf', 'edition': 'NIST SP 800-92, September 2006', 'locator': 'NIST SP 800-92, 3.2', 'quote': 'event aggregation, similar entries are consolidated into a single entry containing a count of the number of occurrences of the event.'},
    ],
    'F029': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf', 'edition': 'NIST SP 800-92, September 2006', 'locator': 'NIST SP 800-92, 3.2', 'quote': 'log normalization, each log data field is converted to a particular data representation and categorized consistently. One of the most common uses of normalization is storing dates and times in a single format.'},
    ],
    'F030': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf', 'edition': 'NIST SP 800-190, September 2017', 'locator': 'NIST SP 800-190, 2', 'quote': 'Because containers share the same kernel and can be run with varying capabilities and privileges on a host, the degree of segmentation between them is far less than that provided to VMs by a hypervisor.'},
    ],
    'F031': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf', 'edition': 'NIST SP 800-190, September 2017', 'locator': 'NIST SP 800-190, 2.1', 'quote': 'When a running container needs to be upgraded or have its contents changed, it is simply destroyed and replaced with a new container that has the updates.'},
    ],
    'F032': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf', 'edition': 'NIST SP 800-190, September 2017', 'locator': 'NIST SP 800-190, 3.4', 'quote': 'if a container is run in privileged mode, it has access to all the devices on the host, thus allowing it to essentially act as part of the host OS and impact all other containers running on it.'},
    ],
    'F033': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf', 'edition': 'NIST SP 800-145, September 2011', 'locator': 'NIST SP 800-145, 2', 'quote': 'Infrastructure as a Service (IaaS). The capability provided to the consumer is to provision processing, storage, networks, and other fundamental computing resources where the consumer is able to deploy and run arbitrary software, which can include operating systems and applications. The consumer does not manage or control the underlying cloud infrastructure but has control over operating systems, storage, and deployed applications'},
    ],
    'F034': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf', 'edition': 'NIST SP 800-145, September 2011', 'locator': 'NIST SP 800-145, 2', 'quote': 'Software as a Service (SaaS). The capability provided to the consumer is to use the provider’s applications running on a cloud infrastructure 2. The applications are accessible from various client devices through either a thin client interface, such as a web browser (e.g., web-based email), or a program interface. The consumer does not manage or control the underlying cloud infrastructure including network, servers, operating systems, storage, or even individual application capabilities, with the possible exception of limited userspecific application configuration settings.'},
    ],
    'F035': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf', 'edition': 'NIST SP 800-40 Rev. 4, April 2022', 'locator': 'NIST SP 800-40r4, 2.1', 'quote': 'Transfer: Reduce the risk by sharing some of the consequences with another party, such as by purchasing cybersecurity insurance'},
    ],
    'F036': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf', 'edition': 'NIST SP 800-30 Rev. 1, September 2012', 'locator': 'NIST SP 800-30r1, 2.3.1', 'quote': 'an assessment of likelihood of occurrence is typically based on: (i) adversary intent; (ii) adversary capability; and (iii) adversary targeting. For other than adversarial threat events, the likelihood of occurrence is estimated using historical evidence, empirical data, or other factors.'},
    ],
    'F037': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf', 'edition': 'NIST SP 800-30 Rev. 1, September 2012', 'locator': 'NIST SP 800-30r1, 2.3.2', 'quote': 'Quantitative assessments typically employ a set of methods, principles, or rules for assessing risk based on the use of numbers—where the meanings and proportionality of values are maintained inside and outside the context of the assessment. This type of assessment most effectively supports cost-benefit analyses of alternative risk responses or courses of action.'},
    ],
    'F038': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf', 'edition': 'NIST SP 800-150, October 2016', 'locator': 'NIST SP 800-150, 2.1', 'quote': 'Tactics, techniques, and procedures (TTPs) describe the behavior of an actor. Tactics are high-level descriptions of behavior, techniques are detailed descriptions of behavior in the context of a tactic, and procedures are even lower-level, highly detailed descriptions in the context of a technique.'},
    ],
    'F039': [
        {'url': 'https://www.first.org/tlp/', 'edition': 'TLP version 2.0, August 2022', 'locator': 'FIRST TLP 2.0, 3b', 'quote': 'TLP:AMBER = Limited disclosure, recipients can only spread this on a need-to-know basis within their organization and its clients. Note that TLP:AMBER+STRICT restricts sharing to the organization only.'},
    ],
    'F040': [
        {'url': 'https://www.first.org/tlp/', 'edition': 'TLP version 2.0, August 2022', 'locator': 'FIRST TLP 2.0, 3c', 'quote': 'TLP:GREEN information with peers and partner organizations within their community, but not via publicly accessible channels.'},
    ],
    'F041': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc7011', 'edition': 'RFC 7011', 'locator': 'RFC 7011, section 2', 'quote': "As an example, the traditional '5-tuple' Flow Key of source and destination IP address, source and destination transport port, and transport protocol"},
    ],
    'F042': [
        {'url': 'https://attack.mitre.org/techniques/T1030/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1030', 'quote': 'An adversary may exfiltrate data in fixed size chunks instead of whole files or limit packet sizes below certain thresholds. This approach may be used to avoid triggering network data transfer threshold alerts.'},
    ],
    'F043': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 6.1.1', 'quote': 'Typical flow data particularly relevant to intrusion detection and prevention includes the following: Source and destination IP addresses Source and destination TCP or UDP ports or ICMP types and codes Number of packets and number of bytes transmitted in the session Timestamps for the start and end of the session.'},
    ],
    'F044': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 6.4.2', 'quote': 'Traffic flow data can also be helpful in investigating suspicious activity identified by other sources. For example, it might indicate whether a particular communications pattern has occurred in the preceding days or weeks.'},
    ],
    'F045': [
        {'url': 'https://www.tcpdump.org/manpages/tcpdump.1-4.99.7.html', 'edition': 'tcpdump 4.99.7', 'locator': 'tcpdump man page, TCP Packets', 'quote': "Tcpflags are some combination of S (SYN), F (FIN), P (PSH), R (RST), U (URG), W (CWR), E (ECE), e (AE) or `.' (ACK)"},
    ],
    'F046': [
        {'url': 'https://www.tcpdump.org/manpages/tcpdump.1-4.99.7.html', 'edition': 'tcpdump 4.99.7', 'locator': 'tcpdump man page, OPTIONS', 'quote': '-r file Read packets from file (which was created with the -w option or by other tools that write pcap or pcapng files).'},
    ],
    'F047': [
        {'url': 'https://www.tcpdump.org/manpages/tcpdump.1-4.99.7.html', 'edition': 'tcpdump 4.99.7', 'locator': 'tcpdump man page, OPTIONS', 'quote': "-n Don't convert addresses (i.e., host addresses, port numbers, etc.) to names."},
    ],
    'F048': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf', 'edition': 'NIST SP 800-92, September 2006', 'locator': 'NIST SP 800-92, 2.1.1', 'quote': 'Web proxies are intermediate hosts through which Web sites are accessed. Web proxies make Web page requests on behalf of users, and they cache copies of retrieved Web pages to make additional accesses to those pages more efficient. Web proxies can also be used to restrict Web access and to add a layer of protection between Web clients and Web servers. Web proxies often keep a record of all URLs accessed through them.'},
    ],
    'F049': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf', 'edition': 'NIST SP 800-92, September 2006', 'locator': 'NIST SP 800-92, 2.1.1', 'quote': 'Routers that block traffic are usually configured to log only the most basic characteristics of blocked activity. Firewalls. Like routers, firewalls permit or block activity based on a policy; however, firewalls use much more sophisticated methods to examine network traffic.6 Firewalls can also track the state of network traffic and perform content inspection.'},
    ],
    'F050': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc7208', 'edition': 'RFC 7208', 'locator': 'RFC 7208, section 1', 'quote': 'This document defines a protocol by which ADMDs can authorize hosts to use their domain names in the "MAIL FROM" or "HELO" identities. Compliant ADMDs publish Sender Policy Framework (SPF) records in the DNS specifying which hosts are permitted to use their names'},
    ],
    'F051': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc7489', 'edition': 'RFC 7489', 'locator': 'RFC 7489, section 4', 'quote': 'Receivers compare the RFC5322.From address in the mail to the SPF and DKIM results, if present, and the DMARC policy in DNS.'},
    ],
    'F052': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc7489', 'edition': 'RFC 7489', 'locator': 'RFC 7489, section 6.3', 'quote': 'quarantine: The Domain Owner wishes to have email that fails the DMARC mechanism check be treated by Mail Receivers as suspicious. Depending on the capabilities of the Mail Receiver, this can mean "place into spam folder", "scrutinize with additional intensity", and/or "flag as suspicious". reject: The Domain Owner wishes for Mail Receivers to reject email that fails the DMARC mechanism check.'},
    ],
    'F053': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc3022', 'edition': 'RFC 3022', 'locator': 'RFC 3022, abstract', 'quote': 'Network Address Port Translation, or NAPT is a method by which many network addresses and their TCP/UDP (Transmission Control Protocol/User Datagram Protocol) ports are translated into a single network address and its TCP/UDP ports.'},
    ],
    'F054': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc7239', 'edition': 'RFC 7239', 'locator': 'RFC 7239, section 1', 'quote': "these proxies make the requests appear as if they originated from the proxy's IP address"},
    ],
    'F055': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc7239', 'edition': 'RFC 7239', 'locator': 'RFC 7239, section 1', 'quote': 'A common way to disclose this information is by using the non- standard header fields such as X-Forwarded-For, X-Forwarded-By, and X-Forwarded-Proto.'},
    ],
    'F056': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc2784', 'edition': 'RFC 2784', 'locator': 'RFC 2784, section 4', 'quote': 'The IPv4 protocol 47 [RFC1700] is used when GRE packets are enapsulated in IPv4.'},
    ],
    'F057': [
        {'url': 'https://attack.mitre.org/techniques/T1090/003/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1090.003', 'quote': 'Typically, a defender will be able to identify the last proxy traffic traversed before it enters their network; the defender may or may not be able to identify any previous proxies before the last-hop proxy.'},
        {'url': 'https://attack.mitre.org/techniques/T1090/003/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1090.003', 'quote': 'adversaries may construct or use onion routing networks – such as the publicly available Tor network – to transport encrypted C2 traffic'},
    ],
    'F058': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc8484', 'edition': 'RFC 8484', 'locator': 'RFC 8484, section 10', 'quote': 'Filtering or inspection systems that rely on unsecured transport of DNS will not function in a DNS over HTTPS environment due to the confidentiality and integrity protection provided by TLS.'},
    ],
    'F059': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc7858', 'edition': 'RFC 7858', 'locator': 'RFC 7858, 3.1; RFC 8484, section 8', 'quote': 'a DNS server that supports DNS over TLS MUST listen for and accept TCP connections on port 853'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc8484', 'edition': 'RFC 8484', 'locator': 'RFC 7858, 3.1; RFC 8484, section 8', 'quote': 'the use of the HTTPS default port 443 and the ability to mix DoH traffic with other HTTPS traffic on the same connection can deter unprivileged on-path devices from interfering with DNS operations and make DNS traffic analysis more difficult'},
    ],
    'F060': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc4987', 'edition': 'RFC 4987', 'locator': 'RFC 4987, 2.2', 'quote': 'attempts to exhaust the backlog of half-open connections associated with a port number. The goal is to send a quick barrage of SYN segments from IP addresses (often spoofed) that will not generate replies to the SYN-ACKs that are produced. By keeping the backlog full of bogus half-opened connections, legitimate requests will be rejected.'},
    ],
    'F061': [
        {'url': 'https://attack.mitre.org/techniques/T1498/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1498.002', 'quote': 'An adversary accomplishes a reflection attack by sending packets to reflectors with the spoofed address of the victim.'},
    ],
    'F062': [
        {'url': 'https://attack.mitre.org/techniques/T1498/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1498.002', 'quote': 'Two prominent protocols that have enabled Reflection Amplification Floods are DNS[2] and NTP[3]'},
    ],
    'F063': [
        {'url': 'https://attack.mitre.org/techniques/T1557/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1557.002', 'quote': 'The ARP protocol is stateless and does not require authentication. Therefore, devices may wrongly add or update the MAC address of the IP address in their ARP cache.'},
    ],
    'F064': [
        {'url': 'https://attack.mitre.org/techniques/T1557/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1557.002', 'quote': 'Adversaries may also send a gratuitous ARP reply that maliciously announces the ownership of a particular IP address to all the devices in the local network segment.'},
    ],
    'F065': [
        {'url': 'https://attack.mitre.org/techniques/T1557/001/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1557.001', 'quote': 'spoof an authoritative source for name resolution on a victim network by responding to LLMNR (UDP 5355)/NBT-NS (UDP 137)/mDNS (UDP 5353) traffic as if they know the identity of the requested host, effectively poisoning the service'},
    ],
    'F066': [
        {'url': 'https://attack.mitre.org/techniques/T1110/003/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1110.003', 'quote': "Password spraying uses one password (e.g. 'Password01'), or a small list of commonly used passwords, that may match the complexity policy of the domain. Logins are attempted with that password against many different accounts on a network to avoid account lockouts that would normally occur when brute forcing a single account with many passwords."},
    ],
    'F067': [
        {'url': 'https://attack.mitre.org/techniques/T1110/004/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1110.004', 'quote': 'Adversaries may use credentials obtained from breach dumps of unrelated accounts to gain access to target accounts through credential overlap.'},
    ],
    'F068': [
        {'url': 'https://attack.mitre.org/techniques/T1110/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1110.002', 'quote': 'Techniques to systematically guess the passwords used to compute hashes are available, or the adversary may use a pre-computed rainbow table to crack hashes. Cracking hashes is usually done on adversary-controlled systems outside of the target network.'},
    ],
    'F069': [
        {'url': 'https://cwe.mitre.org/data/definitions/79.html', 'edition': 'CWE, page read December 2026', 'locator': 'CWE-79, Description', 'quote': 'Reflected XSS exploits (Type 1) occur when an attacker causes a victim to supply dangerous content to a vulnerable web application, which is then reflected back to the victim and executed by the web browser. The most common mechanism for delivering malicious content is to include it as a parameter in a URL that is posted publicly or e-mailed directly'},
        {'url': 'https://cwe.mitre.org/data/definitions/79.html', 'edition': 'CWE, page read December 2026', 'locator': 'CWE-79, Description', 'quote': 'Used when a server-side application stores dangerous data in a database, message forum, visitor log, or other trusted data store. At a later time, the dangerous data is subsequently read back into the application and included in dynamic content.'},
    ],
    'F070': [
        {'url': 'https://cwe.mitre.org/data/definitions/79.html', 'edition': 'CWE, page read December 2026', 'locator': 'CWE-79, Potential Mitigations', 'quote': "To help mitigate XSS attacks against the user's session cookie, set the session cookie to be HttpOnly. In browsers that support the HttpOnly feature (such as more recent versions of Internet Explorer and Firefox), this attribute can prevent the user's session cookie from being accessible to malicious client-side scripts that use document.cookie."},
    ],
    'F071': [
        {'url': 'https://cwe.mitre.org/data/definitions/89.html', 'edition': 'CWE, page read December 2026', 'locator': 'CWE-89, Demonstrative Examples', 'quote': "The addition of the: (attack code) OR 'a'='a condition causes the WHERE clause to always evaluate to true, so the query becomes logically equivalent to the much simpler query: (attack code) SELECT * FROM items; This simplification of the query allows the attacker to bypass the requirement that the query only return items owned by the authenticated user; the query now returns all entries stored"},
    ],
    'F072': [
        {'url': 'https://cwe.mitre.org/data/definitions/89.html', 'edition': 'CWE, page read December 2026', 'locator': 'CWE-89, Potential Mitigations', 'quote': 'Process SQL queries using prepared statements, parameterized queries, or stored procedures. These features should accept parameters or variables and support strong typing. Do not dynamically construct and execute query strings within these features using "exec" or similar functionality, since this may re-introduce the possibility of SQL injection.'},
    ],
    'F073': [
        {'url': 'https://cwe.mitre.org/data/definitions/78.html', 'edition': 'CWE, page read December 2026', 'locator': 'CWE-78, Description', 'quote': 'if the program does not remove command separators from the HOSTNAME argument, attackers could place the separators into the arguments, which allows them to execute their own program'},
    ],
    'F074': [
        {'url': 'https://cwe.mitre.org/data/definitions/22.html', 'edition': 'CWE, page read December 2026', 'locator': 'CWE-22, Description', 'quote': 'One of the most common special elements is the "../" sequence, which in most modern operating systems is interpreted as the parent directory of the current location. This is referred to as relative path traversal.'},
    ],
    'F075': [
        {'url': 'https://cwe.mitre.org/data/definitions/918.html', 'edition': 'CWE, page read December 2026', 'locator': 'CWE-918, Common Consequences', 'quote': 'attackers can make it appear that the server is sending the request, possibly bypassing access controls such as firewalls that prevent the attackers from accessing the URLs directly.'},
    ],
    'F076': [
        {'url': 'https://attack.mitre.org/techniques/T1621/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1621', 'quote': 'Adversaries in possession of credentials to Valid Accounts may be unable to complete the login process if they lack access to the 2FA or MFA mechanisms required as an additional credential and security control.'},
        {'url': 'https://attack.mitre.org/techniques/T1621/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1621', 'quote': 'adversaries may continuously repeat login attempts in order to bombard users with MFA push notifications, SMS messages, and phone calls, potentially resulting in the user finally accepting the authentication request in response to "MFA fatigue."'},
    ],
    'F077': [
        {'url': 'https://attack.mitre.org/techniques/T1566/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1566.002', 'quote': 'URLs may also be obfuscated by taking advantage of quirks in the URL schema, such as the acceptance of integer- or hexadecimal-based hostname formats and the automatic discarding of text before an "@" symbol: for example, hxxp://google.com@1157586937.'},
    ],
    'F078': [
        {'url': 'https://attack.mitre.org/techniques/T1566/004/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1566.004', 'quote': 'victims may receive phishing messages that instruct them to call a phone number where they are directed to visit a malicious URL, download malware'},
    ],
    'F079': [
        {'url': 'https://attack.mitre.org/techniques/T1204/004/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1204.004', 'quote': 'When a user attempts to open an attachment, they may be presented with a fake error and offered a malicious command to paste as a solution, consistent with the "ClickFix" strategy.[5][6] Tricking a user into executing a command themselves may help to bypass email filtering, browser sandboxing, or other mitigations'},
    ],
    'F080': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf', 'edition': 'NIST SP 800-83 Rev. 1, July 2013', 'locator': 'NIST SP 800-83r1, 2.1', 'quote': 'A virus self-replicates by inserting copies of itself into host programs or data files. Viruses are often triggered through user interaction, such as opening a file or running a program.'},
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf', 'edition': 'NIST SP 800-83 Rev. 1, July 2013', 'locator': 'NIST SP 800-83r1, 2.1', 'quote': 'A worm is a self-replicating, self-contained program that usually executes itself without user intervention.'},
    ],
    'F081': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf', 'edition': 'NIST SP 800-83 Rev. 1, July 2013', 'locator': 'NIST SP 800-83r1, 2.1', 'quote': 'A Trojan horse is a self-contained, nonreplicating program that, while appearing to be benign, actually has a hidden malicious purpose.'},
    ],
    'F082': [
        {'url': 'https://attack.mitre.org/techniques/T1014/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1014', 'quote': 'Rootkits are programs that hide the existence of malware by intercepting/hooking and modifying operating system API calls that supply system information.'},
    ],
    'F083': [
        {'url': 'https://cwe.mitre.org/data/definitions/120.html', 'edition': 'CWE, page read December 2026', 'locator': 'CWE-120, Potential Mitigations', 'quote': "randomly arrange the positions of a program's executable and libraries in memory. Because this makes the addresses unpredictable, it can prevent an attacker from reliably jumping to exploitable code. Examples include Address Space Layout Randomization (ASLR)"},
    ],
    'F084': [
        {'url': 'https://attack.mitre.org/techniques/T1490/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1490', 'quote': 'Adversaries may disable or delete system recovery features to augment the effects of Data Destruction and Data Encrypted for Impact.'},
        {'url': 'https://attack.mitre.org/techniques/T1490/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1490', 'quote': 'vssadmin.exe can be used to delete all volume shadow copies on a system - vssadmin.exe delete shadows /all /quiet'},
    ],
    'F085': [
        {'url': 'https://attack.mitre.org/techniques/T1090/004/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1090.004', 'quote': 'Domain fronting involves using different domain names in the SNI field of the TLS header and the Host field of the HTTP header.'},
    ],
    'F086': [
        {'url': 'https://attack.mitre.org/techniques/T1568/001/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1568.001', 'quote': 'This technique uses a fully qualified domain name, with multiple IP addresses assigned to it which are swapped with high frequency, using a combination of round robin IP addressing and short Time-To-Live (TTL) for a DNS resource record.'},
    ],
    'F087': [
        {'url': 'https://attack.mitre.org/techniques/T1568/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1568.002', 'quote': 'Adversaries may make use of Domain Generation Algorithms (DGAs) to dynamically identify a destination domain for command and control traffic rather than relying on a list of static IP addresses or domains.'},
        {'url': 'https://attack.mitre.org/techniques/T1568/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1568.002', 'quote': 'DGAs can take the form of apparently random or "gibberish" strings (ex: istgmxdejdnxuyla.ru) when they construct domain names by generating each letter.'},
    ],
    'F088': [
        {'url': 'https://attack.mitre.org/techniques/T1027/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1027.002', 'quote': 'Software packing is a method of compressing or encrypting an executable. Packing an executable changes the file signature in an attempt to avoid signature-based detection. Most decompression techniques decompress the executable code in memory.'},
    ],
    'F089': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 4.3.3.4', 'quote': 'Another attack technique, known as blinding, generates network traffic that is likely to trigger many IDPS alerts in a short period of time; typically, the network traffic is specially crafted to take advantage of typical configurations of IDPS sensors. In many cases, the blinding traffic is not intended to actually attack any targets. An attacker runs the “real” attack separately at the same time as the blinding traffic. The attacker’s goal is that the blinding traffic'},
    ],
    'F090': [
        {'url': 'https://attack.mitre.org/techniques/T1095/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1095', 'quote': 'Because ICMP is part of the Internet Protocol Suite, it is required to be implemented by all IP-compatible hosts.[3] However, it is not as commonly monitored as other Internet Protocols such as TCP or UDP and may be used by adversaries to hide communications.'},
    ],
    'F091': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9846', 'edition': 'RFC 9846', 'locator': 'RFC 9846, 1.2', 'quote': 'Static RSA and Diffie-Hellman cipher suites have been removed; all public-key based key exchange mechanisms now provide forward secrecy.'},
    ],
    'F092': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9846', 'edition': 'RFC 9846', 'locator': 'RFC 9846, 1.2 and section 2', 'quote': 'All handshake messages after the ServerHello are now encrypted.'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9846', 'edition': 'RFC 9846', 'locator': 'RFC 9846, 1.2 and section 2', 'quote': 'Finally, the client and server exchange Authentication messages. TLS uses the same set of messages every time that certificate-based authentication is needed. (PSK-based authentication happens as a side effect of key exchange.) Specifically:¶ Certificate: The certificate of the endpoint and any per-certificate extensions.'},
    ],
    'F093': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc5246', 'edition': 'RFC 5246', 'locator': 'RFC 5246, 7.4.1.2; RFC 9846, 1.2', 'quote': 'Each cipher suite defines a key exchange algorithm, a bulk encryption algorithm (including secret key length), a MAC algorithm, and a PRF.'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9846', 'edition': 'RFC 9846', 'locator': 'RFC 5246, 7.4.1.2; RFC 9846, 1.2', 'quote': 'The cipher suite concept has been changed to separate the authentication and key exchange mechanisms from the record protection algorithm (including secret key length) and a hash to be used with both the key derivation function and handshake message authentication code (MAC).'},
    ],
    'F094': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc5280', 'edition': 'RFC 5280', 'locator': 'RFC 5280, 3.3', 'quote': 'Each revoked certificate is identified in a CRL by its certificate serial number.'},
    ],
    'F095': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc2986', 'edition': 'RFC 2986', 'locator': 'RFC 2986, section 3', 'quote': 'certification request consists of a distinguished name, a public key, and optionally a set of attributes, collectively signed by the entity requesting certification.'},
    ],
    'F096': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc7292', 'edition': 'RFC 7292', 'locator': 'RFC 7292, abstract; RFC 2986, section 3', 'quote': 'PKCS #12 v1.1 describes a transfer syntax for personal identity information, including private keys, certificates, miscellaneous secrets, and extensions.'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc2986', 'edition': 'RFC 2986', 'locator': 'RFC 7292, abstract; RFC 2986, section 3', 'quote': 'certification request consists of a distinguished name, a public key, and optionally a set of attributes, collectively signed by the entity requesting certification.'},
    ],
    'F097': [
        {'url': 'https://attack.mitre.org/techniques/T1573/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1573.002', 'quote': 'the sender encrypts data with the receiver’s public key and the receiver decrypts the data with their private key.'},
    ],
    'F098': [
        {'url': 'https://attack.mitre.org/techniques/T1573/001/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1573.001 and T1573.002', 'quote': 'Common symmetric encryption algorithms include AES, DES, 3DES, Blowfish, and RC4.'},
        {'url': 'https://attack.mitre.org/techniques/T1573/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1573.001 and T1573.002', 'quote': 'Common public key encryption algorithms include RSA and ElGamal.'},
    ],
    'F099': [
        {'url': 'https://attack.mitre.org/techniques/T1041/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1041', 'quote': 'Adversaries may steal data by exfiltrating it over an existing command and control channel. Stolen data is encoded into the normal communications channel using the same protocol as command and control communications.'},
    ],
    'F100': [
        {'url': 'https://attack.mitre.org/techniques/T1567/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1567', 'quote': 'Popular Web services acting as an exfiltration mechanism may give a significant amount of cover due to the likelihood that hosts within a network are already communicating with them prior to compromise. Firewall rules may also already exist to permit traffic to these services.'},
    ],
    'F101': [
        {'url': 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, event 4624, logon types', 'quote': '10 RemoteInteractive A user logged on to this computer remotely using Terminal Services or Remote Desktop.'},
    ],
    'F102': [
        {'url': 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, event 4624, logon types', 'quote': '3 Network A user or computer logged on to this computer from the network.'},
    ],
    'F103': [
        {'url': 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, event 4624, logon types', 'quote': "11 CachedInteractive A user logged on to this computer with network credentials that were stored locally on the computer. The domain controller wasn't contacted to verify the credentials."},
    ],
    'F104': [
        {'url': 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, event 4624, logon types', 'quote': '5 Service The Service Control Manager started a service.'},
    ],
    'F105': [
        {'url': 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/basic-audit-logon-events', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, audit logon events', 'quote': '4625 Logon failure. A logon attempt was made with an unknown user name or a known user name with a bad password.'},
    ],
    'F106': [
        {'url': 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, event 4625, monitoring recommendations', 'quote': '0xC0000064 – "User logon with misspelled or bad user account". Especially if you get several of these events in a row, it can be a sign of a user enumeration'},
    ],
    'F107': [
        {'url': 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, event 4625, monitoring recommendations', 'quote': '0xC000006A – "User logon with misspelled or bad password"'},
    ],
    'F108': [
        {'url': 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4648', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, event 4648', 'quote': 'generated when a process attempts an account logon by explicitly specifying that account’s credentials. This most commonly occurs in batch-type configurations such as scheduled tasks, or when using the “RUNAS” command.'},
    ],
    'F109': [
        {'url': 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, event 4624', 'quote': 'This event generates when a logon session is created (on destination machine). It generates on the computer that was accessed, where the session was created.'},
    ],
    'F110': [
        {'url': 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, Appendix L: Events to Monitor', 'quote': '1102 517 Medium to High The audit log was cleared.'},
    ],
    'F111': [
        {'url': 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, Appendix L: Events to Monitor', 'quote': '4688 592 Low A new process has been created.'},
    ],
    'F112': [
        {'url': 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, Appendix L: Events to Monitor', 'quote': '4720 624 Low A user account was created.'},
    ],
    'F113': [
        {'url': 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, Appendix L: Events to Monitor', 'quote': '4698 602 Low A scheduled task was created.'},
    ],
    'F114': [
        {'url': 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor', 'edition': 'Microsoft Learn, page read December 2026', 'locator': 'Microsoft Learn, Appendix L: Events to Monitor', 'quote': '4740 644 Low A user account was locked out.'},
    ],
    'F115': [
        {'url': 'https://attack.mitre.org/techniques/T1685/005/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1685.005', 'quote': 'With administrator privileges, the event logs can be cleared with the following utility commands: wevtutil cl system wevtutil cl application wevtutil cl security'},
    ],
    'F116': [
        {'url': 'https://attack.mitre.org/techniques/T1547/001/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1547.001', 'quote': 'Adding an entry to the "run keys" in the Registry or startup folder will cause the program referenced to be executed when a user logs in.'},
        {'url': 'https://attack.mitre.org/techniques/T1547/001/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1547.001', 'quote': 'The following run keys are created by default on Windows systems: HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run'},
    ],
    'F117': [
        {'url': 'https://attack.mitre.org/techniques/T1003/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1003.002', 'quote': 'The SAM is a database file that contains local accounts for the host, typically those found with the net user command.'},
        {'url': 'https://attack.mitre.org/techniques/T1003/002/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1003.002', 'quote': 'Alternatively, the SAM can be extracted from the Registry with Reg: reg save HKLM\\sam sam'},
    ],
    'F118': [
        {'url': 'https://attack.mitre.org/techniques/T1003/001/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1003.001', 'quote': 'After a user logs on, the system generates and stores a variety of credential materials in LSASS process memory.'},
    ],
    'F119': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 4.2.1', 'quote': "NTFS has long supported multiple data streams for files and directories. Each file in an NTFS volume consists of an unnamed stream that is used to store the file's primary data, and optionally one or more named streams (i.e., file.txt:Stream1, file.txt:Stream2)"},
    ],
    'F120': [
        {'url': 'https://attack.mitre.org/techniques/T1070/006/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1070.006', 'quote': 'Modifying the $SI attribute is the most common method of timestomping because it can be modified at the user level using API calls. $FN timestomping, however, typically requires interacting with the system kernel or moving or renaming a file.'},
        {'url': 'https://attack.mitre.org/techniques/T1070/006/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1070.006', 'quote': 'In Windows systems, both the $STANDARD_INFORMATION ($SI) and $FILE_NAME ($FN) attributes record times in a Master File Table (MFT) file.'},
    ],
    'F121': [
        {'url': 'https://attack.mitre.org/techniques/T1218/005/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1218.005', 'quote': 'Mshta.exe is a utility that executes Microsoft HTML Applications (HTA) files.[6] HTAs are standalone applications that execute using the same models and technologies of Internet Explorer, but outside of the browser.'},
    ],
    'F122': [
        {'url': 'https://attack.mitre.org/techniques/T1003/008/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1003.008', 'quote': 'Most modern Linux operating systems use a combination of /etc/passwd and /etc/shadow to store user account information, including password hashes in /etc/shadow. By default, /etc/shadow is only readable by the root user.'},
    ],
    'F123': [
        {'url': 'https://attack.mitre.org/techniques/T1003/008/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1003.008', 'quote': 'Linux stores user information such as user ID, group ID, home directory path, and login shell in /etc/passwd.'},
    ],
    'F124': [
        {'url': 'https://attack.mitre.org/techniques/T1548/001/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1548.001', 'quote': 'The setuid and setgid bits are indicated with an "s" instead of an "x"'},
        {'url': 'https://attack.mitre.org/techniques/T1548/001/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1548.001', 'quote': 'when the setuid or setgid bits are set for an application binary, the application will run with the privileges of the owning user or group respectively.'},
    ],
    'F125': [
        {'url': 'https://attack.mitre.org/techniques/T1548/001/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1548.001', 'quote': 'The chmod command can set these bits with bitmasking, chmod 4777 [file] or via shorthand naming, chmod u+s [file]. This will enable the setuid bit.'},
    ],
    'F126': [
        {'url': 'https://attack.mitre.org/techniques/T1685/006/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1685.006', 'quote': '/var/log/secure or /var/log/auth.log: Authentication logs'},
    ],
    'F127': [
        {'url': 'https://attack.mitre.org/techniques/T1685/006/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1685.006', 'quote': '/var/log/secure or /var/log/auth.log: Authentication logs /var/log/utmp or /var/log/wtmp: Login records'},
    ],
    'F128': [
        {'url': 'https://attack.mitre.org/techniques/T1070/003/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1070.003', 'quote': "While logged in, this command history is tracked in a file pointed to by the environment variable HISTFILE. When a user logs off a system, this information is flushed to a file in the user's home directory called ~/.bash_history."},
    ],
    'F129': [
        {'url': 'https://attack.mitre.org/techniques/T1574/006/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1574.006', 'quote': 'the dynamic linker loads specified absolute paths of shared libraries from various environment variables and files, such as LD_PRELOAD on Linux or DYLD_INSERT_LIBRARIES on macOS.[1][2][3] Libraries specified in environment variables are loaded first, taking precedence over system libraries with the same function name.'},
        {'url': 'https://attack.mitre.org/techniques/T1574/006/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1574.006', 'quote': 'Adversaries may execute their own malicious payloads by hijacking environment variables the dynamic linker uses to load shared libraries.'},
    ],
    'F130': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc5424', 'edition': 'RFC 5424', 'locator': 'RFC 5424, 6.2.1', 'quote': 'Numerical Severity Code 0 Emergency: system is unusable 1 Alert: action must be taken immediately 2 Critical: critical conditions 3 Error: error conditions 4 Warning: warning conditions 5 Notice: normal but significant condition 6 Informational: informational messages 7 Debug: debug-level messages'},
    ],
    'F131': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc5424', 'edition': 'RFC 5424', 'locator': 'RFC 5424, 6.2.1', 'quote': 'The Priority value is calculated by first multiplying the Facility number by 8 and then adding the numerical value of the Severity.'},
    ],
    'F132': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 7.1.2', 'quote': 'network-based IDPS sensors cannot analyze the activity within encrypted network communications, but host-based IDPS agents installed on endpoints can see the unencrypted activity.'},
    ],
    'F133': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 7.2.2.1', 'quote': 'File integrity checking can only determine after-the-fact that a file has already been changed, such as a system binary being replaced by a Trojan horse or a rootkit.'},
    ],
    'F134': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf', 'edition': 'NIST SP 800-41 Rev. 1, September 2009', 'locator': 'NIST SP 800-41r1, 2.2.1', 'quote': 'Configuring a hostbased firewall to allow only necessary traffic to the server provides protection against malicious activity from all hosts, including those on the same subnet or on other internal subnets not separated by a network firewall.'},
    ],
    'F135': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf', 'edition': 'NIST SP 800-83 Rev. 1, July 2013', 'locator': 'NIST SP 800-83r1, appendix A', 'quote': 'On-Access Scanning: Configuring a security tool to perform real-time scans of each file for malware as the file is downloaded, opened, or executed. On-Demand Scanning: Allowing users to launch security tool scans for malware on a computer as desired.'},
    ],
    'F136': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf', 'edition': 'NIST SP 800-83 Rev. 1, July 2013', 'locator': 'NIST SP 800-83r1, 3.4.1', 'quote': 'antivirus software should be configured to attempt to disinfect infected files and to either quarantine or delete files that cannot be disinfected.'},
    ],
    'F137': [
        {'url': 'https://www.law.cornell.edu/wex/circumstantial_evidence', 'edition': 'Wex, reviewed January 2022', 'locator': 'Cornell LII, Wex: circumstantial evidence', 'quote': 'Circumstantial evidence is indirect evidence that does not, on its face, prove a fact in issue but gives rise to a logical inference that the fact exists.'},
    ],
    'F138': [
        {'url': 'https://www.law.cornell.edu/wex/corroborating_evidence', 'edition': 'Wex, page read December 2026', 'locator': 'Cornell LII, Wex: corroborating evidence', 'quote': 'Corroborating evidence is evidence that strengthens or confirms already existing evidence.'},
    ],
    'F139': [
        {'url': 'https://www.law.cornell.edu/rules/fre/rule_1001', 'edition': 'Federal Rules of Evidence, current text read December 2026', 'locator': 'Federal Rules of Evidence, Rule 1001(d)', 'quote': 'For electronically stored information, “original” means any printout — or other output readable by sight — if it accurately reflects the information.'},
    ],
    'F140': [
        {'url': 'https://www.law.cornell.edu/rules/fre/rule_1002', 'edition': 'Federal Rules of Evidence, current text read December 2026', 'locator': 'Federal Rules of Evidence, Rule 1002', 'quote': 'An original writing, recording, or photograph is required in order to prove its content unless these rules or a federal statute provides otherwise.'},
    ],
    'F141': [
        {'url': 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf', 'edition': 'Caltagirone, Pendergast and Betz, July 2013', 'locator': 'Diamond Model paper, 4.3', 'quote': 'Type 2 Infrastructure Infrastructure which is controlled by an (witting or unwitting) intermediary. Typically, this is the infrastructure that a victim will see as the adversary. It serves to obfuscate the origin and attribution of the activity.'},
    ],
    'F142': [
        {'url': 'https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/cyber/LM-White-Paper-Intel-Driven-Defense.pdf', 'edition': 'Hutchins, Cloppert and Amin, 2011', 'locator': 'Lockheed Martin kill chain paper, 3.1', 'quote': 'Atomic indicators are those which cannot be broken down into smaller parts and retain their meaning in the context of an intrusion. Typical examples here are IP addresses, email addresses, and vulnerability identifiers. • Computed - Computed indicators are those which are derived from data involved in an incident. Common computed indicators include hash values and regular expressions.'},
    ],
    'F143': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc4648', 'edition': 'RFC 4648', 'locator': 'RFC 6234, section 1; RFC 1321, abstract; RFC 4648, section 8', 'quote': 'A 16-character subset of US-ASCII is used, enabling 4 bits to be represented per printable character.'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc1321', 'edition': 'RFC 1321', 'locator': 'RFC 6234, section 1; RFC 1321, abstract; RFC 4648, section 8', 'quote': 'produces as output a 128-bit "fingerprint" or "message digest" of the input.'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc6234', 'edition': 'RFC 6234', 'locator': 'RFC 6234, section 1; RFC 1321, abstract; RFC 4648, section 8', 'quote': 'SHA256HashSizeBits = 256'},
    ],
    'F144': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 4.2.2', 'quote': 'A message digest is a hash that uniquely identifies data and has the property that changing a single bit in the data will cause a completely different message digest to be generated.'},
    ],
    'F145': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc4648', 'edition': 'RFC 4648', 'locator': 'RFC 4648, section 4', 'quote': 'The final quantum of encoding input is exactly 8 bits; here, the final unit of encoded output will be two characters followed by two "=" padding characters. (3) The final quantum of encoding input is exactly 16 bits; here, the final unit of encoded output will be three characters followed by one "=" padding character.'},
    ],
    'F146': [
        {'url': 'https://attack.mitre.org/techniques/T1497/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1497', 'quote': 'If the adversary detects a VME, they may alter their malware to disengage from the victim or conceal the core functions of the implant.'},
    ],
    'F147': [
        {'url': 'https://attack.mitre.org/techniques/T1055/012/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1055.012', 'quote': 'Process hollowing is commonly performed by creating a process in a suspended state then unmapping/hollowing its memory, which can then be replaced with malicious code.'},
    ],
    'F148': [
        {'url': 'https://attack.mitre.org/techniques/T1505/003/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1505.003, detection AN1108', 'quote': 'Unexpected file creation in web directories followed by web server processes (e.g., w3wp.exe) spawning command shells or script interpreters (e.g., cmd.exe, powershell.exe)'},
    ],
    'F149': [
        {'url': 'https://attack.mitre.org/techniques/T1036/007/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'MITRE ATT&CK T1036.007', 'quote': 'A file name may include a secondary file type extension that may cause only the first extension to be displayed (ex: File.txt.exe may render in some views as just File.txt). However, the second extension is the true file type that determines how the file is opened and executed. The real file extension may be hidden by the operating system in the file browser (ex: explorer.exe)'},
    ],
    'F150': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf', 'edition': 'NIST SP 800-41 Rev. 1, September 2009', 'locator': 'NIST SP 800-41r1, 2.1.1', 'quote': 'These devices, also known as stateless inspection firewalls, do not keep track of the state of each flow of traffic that passes though the firewall; this means, for example, that they cannot associate multiple requests within a single session to each other.'},
    ],
    'F151': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf', 'edition': 'NIST SP 800-41 Rev. 1, September 2009', 'locator': 'NIST SP 800-41r1, 2.1.2', 'quote': 'stateful inspection keeps track of each connection in a state table'},
        {'url': 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf', 'edition': 'NIST SP 800-41 Rev. 1, September 2009', 'locator': 'NIST SP 800-41r1, 2.1.2', 'quote': 'an attacker could generate a packet with a header indicating it is part of an established connection, in hopes it will pass through a firewall. If the firewall uses stateful inspection, it will first verify that the packet is part of an established connection listed in the state table.'},
        {'url': 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf', 'edition': 'NIST SP 800-41 Rev. 1, September 2009', 'locator': 'NIST SP 800-41r1, 2.1.2', 'quote': 'by tracking the state of connections and blocking packets that deviate from the expected state.'},
    ],
    'F152': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf', 'edition': 'NIST SP 800-41 Rev. 1, September 2009', 'locator': 'NIST SP 800-41r1, 2.1.3', 'quote': 'This allows a firewall to allow or deny access based on how an application is running over the network. For instance, an application firewall can determine if an email message contains a type of attachment that the organization does not permit (such as an executable file), or if instant messaging (IM) is being used over port 80 (typically used for HTTP).'},
    ],
    'F153': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf', 'edition': 'NIST SP 800-41 Rev. 1, September 2009', 'locator': 'NIST SP 800-41r1, 2.1.4', 'quote': 'These firewalls contain a proxy agent that acts as an intermediary between two hosts that wish to communicate with each other, and never allows a direct connection between them. Each successful connection attempt actually results in the creation of two separate connections—one between the client and the proxy server, and another between the proxy server and the true destination.'},
    ],
    'F154': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 4.2', 'quote': 'The primary motivation for deploying IDPS sensors inline is to enable them to stop attacks by blocking network traffic.'},
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 4.2', 'quote': 'A passive sensor is deployed so that it monitors a copy of the actual network traffic; no traffic actually passes through the sensor.'},
    ],
    'F155': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 4.2', 'quote': 'when a switch is under heavy loads, its spanning port might 4-5 GUIDE TO INTRUSION DETECTION AND PREVENTION SYSTEMS (IDPS) not be able to see all traffic'},
    ],
    'F156': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 4.2', 'quote': 'A network tap is a direct connection between a sensor and the physical network media itself, such as a fiber optic cable. The tap provides the sensor with a copy of all network traffic being carried by the media. Installing a tap generally involves some network downtime'},
    ],
    'F157': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 4.3.4', 'quote': 'A passive sensor can attempt to end an existing TCP session by sending TCP reset packets to both endpoints; this is sometimes called session sniping. 24 The sensor does this to make it appear to each endpoint that the other endpoint is trying to end the connection. The goal is for one of the endpoints to terminate the connection before an attack can succeed. Unfortunately, in many cases the reset packets are not received in time'},
    ],
    'F158': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 4.4.1', 'quote': 'Operating a sensor without IP addresses assigned to its monitoring interfaces is known as operating in stealth mode. Stealth mode improves the security of the IDPS sensors because it prevents other hosts from initiating connections to them.'},
    ],
    'F159': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 2.1', 'quote': 'When an IDPS fails to identify malicious activity, a false negative has occurred.'},
    ],
    'F160': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 2.1', 'quote': 'in most cases, reducing the occurrences of one increases the occurrences of the other. Many organizations choose to decrease false negatives at the cost of increasing false positives, which means that more malicious events are detected but more analysis resources are needed to differentiate false positives from true malicious events.'},
    ],
    'F161': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc791', 'edition': 'RFC 791', 'locator': 'RFC 791, 3.1', 'quote': 'Internet Header Length is the length of the internet header in 32 bit words, and thus points to the beginning of the data. Note that the minimum value for a correct header is 5.'},
    ],
    'F162': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc791', 'edition': 'RFC 791', 'locator': 'RFC 791, 3.1', 'quote': 'The fragment offset is measured in units of 8 octets (64 bits). The first fragment has offset zero.'},
    ],
    'F163': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc791', 'edition': 'RFC 791', 'locator': 'RFC 791, 3.1', 'quote': 'Bit 2: (MF) 0 = Last Fragment, 1 = More Fragments.'},
    ],
    'F164': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf', 'edition': 'NIST SP 800-41 Rev. 1, September 2009', 'locator': 'NIST SP 800-41r1, 2.1.1', 'quote': 'some networkbased attacks have used packets that should not exist in normal communications, such as sending some fragments of a packet but not the first fragment, or sending packet fragments that overlap each other.'},
    ],
    'F165': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc8200', 'edition': 'RFC 8200', 'locator': 'RFC 8200, 4.5', 'quote': "unlike IPv4, fragmentation in IPv6 is performed only by source nodes, not by routers along a packet's delivery path"},
    ],
    'F166': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc8200', 'edition': 'RFC 8200', 'locator': 'RFC 8200, section 3', 'quote': 'Identifies the type of header immediately following the IPv6 header. Uses the same values as the IPv4 Protocol field'},
    ],
    'F167': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9293', 'edition': 'RFC 9293', 'locator': 'RFC 9293, 3.5.2', 'quote': 'If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset. A SYN segment that does not match an existing connection is rejected by this means.'},
    ],
    'F168': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc792', 'edition': 'RFC 792', 'locator': 'RFC 792, destination unreachable', 'quote': 'Type 3 Code 0 = net unreachable; 1 = host unreachable; 2 = protocol unreachable; 3 = port unreachable'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc792', 'edition': 'RFC 792', 'locator': 'RFC 792, destination unreachable', 'quote': 'If, in the destination host, the IP module cannot deliver the datagram because the indicated protocol module or process port is not active, the destination host may send a destination unreachable message to the source host.'},
    ],
    'F169': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc792', 'edition': 'RFC 792', 'locator': 'RFC 792, echo or echo reply', 'quote': '8 for echo message; 0 for echo reply message.'},
    ],
    'F170': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc792', 'edition': 'RFC 792', 'locator': 'RFC 792, time exceeded', 'quote': 'If the gateway processing a datagram finds the time to live field [Page 6] September 1981 RFC 792 is zero it must discard the datagram. The gateway may also notify the source host via the time exceeded message.'},
    ],
    'F171': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc768', 'edition': 'RFC 768', 'locator': 'RFC 768, Fields', 'quote': 'Length is the length in octets of this user datagram including this header and the data. (This means the minimum value of the length is eight.)'},
    ],
    'F172': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc826', 'edition': 'RFC 826', 'locator': 'RFC 826, packet generation and reception', 'quote': 'It then causes this packet to be broadcast to all stations on the Ethernet cable'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc826', 'edition': 'RFC 826', 'locator': 'RFC 826, packet generation and reception', 'quote': 'Send the packet to the (new) target hardware address on the same hardware on which the request was received.'},
    ],
    'F173': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 6.1.4', 'quote': 'Each frame contains two MAC addresses, which indicate the MAC address of the NIC that just routed the frame and the MAC address of the next NIC to which the frame is being sent.'},
    ],
    'F174': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 6.4.4', 'quote': 'Spoofing is far more difficult to perform successfully for attacks that require connections to be established, so it is most commonly used in cases where connections are not needed.'},
    ],
    'F175': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc1035', 'edition': 'RFC 1035', 'locator': 'RFC 1035, 4.2', 'quote': 'The Internet supports name server access using TCP [RFC-793] on server port 53 (decimal) as well as datagram access using UDP [RFC-768] on UDP port 53 (decimal).'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc1035', 'edition': 'RFC 1035', 'locator': 'RFC 1035, 4.2', 'quote': 'UDP is not acceptable for zone transfers, but is the recommended method for standard queries'},
    ],
    'F176': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc1035', 'edition': 'RFC 1035', 'locator': 'RFC 1035, 4.1.1', 'quote': '3 Name Error - Meaningful only for responses from an authoritative name server, this code signifies that the domain name referenced in the query does not exist.'},
    ],
    'F177': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc1035', 'edition': 'RFC 1035', 'locator': 'RFC 1035, 3.2.2', 'quote': 'TYPE value and meaning A 1 a host address NS 2 an authoritative name server MD 3 a mail destination (Obsolete - use MX) MF 4 a mail forwarder (Obsolete - use MX) CNAME 5 the canonical name for an alias SOA 6 marks the start of a zone of authority MB 7 a mailbox domain name (EXPERIMENTAL) MG 8 a mail group member (EXPERIMENTAL) MR 9 a mail rename domain name (EXPERIMENTAL) NULL 10 a null RR (EXPERIMENTAL) WKS 11 a well known service description PTR 12 a domain name pointer HINFO 13 host information MINFO 14 mailbox or mail list information MX 15 mail exchange TXT 16 text strings'},
        {'url': 'https://attack.mitre.org/techniques/T1071/004/', 'edition': 'MITRE ATT&CK, page read December 2026', 'locator': 'RFC 1035, 3.2.2', 'quote': 'DNS packets contain many fields and headers in which data can be concealed.'},
    ],
    'F178': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc1035', 'edition': 'RFC 1035', 'locator': 'RFC 1035, 2.3.4', 'quote': 'labels 63 octets or less names 255 octets or less'},
    ],
    'F179': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc1939', 'edition': 'RFC 1939', 'locator': 'RFC 1939, section 3', 'quote': 'the server host starts the POP3 service by listening on TCP port 110.'},
    ],
    'F180': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9051', 'edition': 'RFC 9051', 'locator': 'RFC 9051, 2.1', 'quote': 'an IMAP4rev2 server listens on port 143 (cleartext port) or port 993 (Implicit TLS port).'},
    ],
    'F181': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc5321', 'edition': 'RFC 5321', 'locator': 'RFC 5321, 3.7.2', 'quote': 'a gateway MUST prepend a Received: line, but it MUST NOT alter in any way a Received: line that is already in the header section.'},
    ],
    'F182': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc5321', 'edition': 'RFC 5321', 'locator': 'RFC 5321, 7.1', 'quote': 'SMTP mail is inherently insecure in that it is feasible for even fairly casual users to negotiate directly with receiving and relaying SMTP servers and create messages that will trick a naive recipient into believing that they came from somewhere else.'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc5321', 'edition': 'RFC 5321', 'locator': 'RFC 5321, 7.1', 'quote': 'SMTP mail inherently cannot be authenticated, or integrity checks provided, at the transport level.'},
    ],
    'F183': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9110', 'edition': 'RFC 9110', 'locator': 'RFC 9110, 15.5.2 and 15.5.4', 'quote': 'The 401 (Unauthorized) status code indicates that the request has not been applied because it lacks valid authentication credentials for the target resource.'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9110', 'edition': 'RFC 9110', 'locator': 'RFC 9110, 15.5.2 and 15.5.4', 'quote': 'The 403 (Forbidden) status code indicates that the server understood the request but refuses to fulfill it.'},
    ],
    'F184': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9110', 'edition': 'RFC 9110', 'locator': 'RFC 9110, 15.5.8', 'quote': 'The 407 (Proxy Authentication Required) status code is similar to 401 (Unauthorized), but it indicates that the client needs to authenticate itself in order to use a proxy for this request.'},
    ],
    'F185': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9110', 'edition': 'RFC 9110', 'locator': 'RFC 9110, 9.3.6', 'quote': 'The CONNECT method requests that the recipient establish a tunnel to the destination origin server identified by the request target and, if successful, thereafter restrict its behavior to blind forwarding of data, in both directions, until the tunnel is closed.'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9110', 'edition': 'RFC 9110', 'locator': 'RFC 9110, 9.3.6', 'quote': 'CONNECT uses a special form of request target, unique to this method, consisting of only the host and port number of the tunnel destination, separated by a colon.'},
    ],
    'F186': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9110', 'edition': 'RFC 9110', 'locator': 'RFC 9110, 10.1.3', 'quote': 'The "Referer" [sic] header field allows the user agent to specify a URI reference for the resource from which the target URI was obtained'},
    ],
    'F187': [
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9113', 'edition': 'RFC 9113', 'locator': 'RFC 9113, introduction and 3.1', 'quote': 'HTTP/2 also enables more efficient processing of messages through use of binary message framing.'},
        {'url': 'https://datatracker.ietf.org/doc/html/rfc9113', 'edition': 'RFC 9113', 'locator': 'RFC 9113, introduction and 3.1', 'quote': 'The string "h2" identifies the protocol where HTTP/2 uses Transport Layer Security (TLS)'},
    ],
    'F188': [
        {'url': 'https://www.wireshark.org/download/docs/Wireshark%20User%27s%20Guide.pdf', 'edition': "Wireshark User's Guide, version 5.1.0", 'locator': "Wireshark User's Guide, Export Objects", 'quote': 'This feature scans through the selected protocol’s streams in the currently open capture file or running capture and allows the user to export reassembled objects to the disk. For example, if you select HTTP, you can export HTML documents, images, executables, and any other files transferred over HTTP to the disk.'},
    ],
    'F189': [
        {'url': 'https://www.wireshark.org/download/docs/Wireshark%20User%27s%20Guide.pdf', 'edition': "Wireshark User's Guide, version 5.1.0", 'locator': "Wireshark User's Guide, 6.4", 'quote': 'tcp.flags.syn is present in all TCP packets containing the flag, whether the SYN flag is 0 or 1. To only match TCP packets with the SYN flag set, you need to use tcp.flags.syn == 1'},
    ],
    'F190': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 4.3', 'quote': 'the file header contains a file signature that identifies the type of data that particular file contains.50 The example in Figure 4-1 has a file header of FF D8, which indicates that this is a JPEG file.'},
    ],
    'F191': [
        {'url': 'https://www.wireshark.org/download/docs/Wireshark%20User%27s%20Guide.pdf', 'edition': "Wireshark User's Guide, version 5.1.0", 'locator': "Wireshark User's Guide, 6.4", 'quote': 'http.host matches "acme\\\\.(org|com|net)" The display filter above matches HTTP packets where the HOST header contains acme.org, acme.com, or acme.net.'},
    ],
    'F192': [
        {'url': 'https://www.wireshark.org/download/docs/Wireshark%20User%27s%20Guide.pdf', 'edition': "Wireshark User's Guide, version 5.1.0", 'locator': "Wireshark User's Guide, 6.4", 'quote': 'Protocol, field or slice contains sip.To contains "a1762" contains a value matches ~ Protocol or text field matches a Perl-compatible regular'},
    ],
    'F193': [
        {'url': 'https://www.wireshark.org/download/docs/Wireshark%20User%27s%20Guide.pdf', 'edition': "Wireshark User's Guide, version 5.1.0", 'locator': "Wireshark User's Guide, 6.4", 'quote': 'Because 0x28 is the ASCII code for ( the pattern input to PCRE is "bar(". This regular expression is syntactically invalid (missing closing parenthesis). To match a literal parenthesis in a display filter regular expression it must be escaped (twice) with backslashes.'},
    ],
    'F194': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, section 3', 'quote': 'major phases of the incident response process—preparation, detection and analysis, containment, eradication and recovery, and post-incident activity'},
    ],
    'F195': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.2.2', 'quote': 'A precursor is a sign that an incident may occur in the future. An indicator is a sign that an incident may have occurred or may be occurring now.'},
    ],
    'F196': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.2.2', 'quote': 'Examples of precursors are: \uf03c Web server log entries that show the usage of a vulnerability scanner'},
    ],
    'F197': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.3.4', 'quote': 'After an incident has been contained, eradication may be necessary to eliminate components of the incident, such as deleting malware and disabling breached user accounts'},
    ],
    'F198': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.3.4', 'quote': 'Recovery may involve such actions as restoring systems from clean backups, rebuilding systems from scratch, replacing compromised files with clean versions, installing patches, changing passwords'},
    ],
    'F199': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.4.1', 'quote': 'The meeting should be held within several days of the end of the incident.'},
    ],
    'F200': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.3.1', 'quote': 'some organizations redirect the attacker to a sandbox (a form of containment) so that they can monitor the attacker’s activity, usually to gather additional evidence. The incident response team should discuss this strategy with its legal department to determine if it is feasible.'},
    ],
    'F201': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.2.1', 'quote': 'Attrition: An attack that employs brute force methods to compromise, degrade, or destroy systems, networks, or services (e.g., a DDoS intended to impair or deny access to a service or application'},
    ],
    'F202': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 2.3.2', 'quote': 'the organization should implement the plan and review it at least annually'},
    ],
    'F203': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 2.4.1', 'quote': 'Coordinating Team. An incident response team provides advice to other teams without having authority over those teams'},
    ],
    'F204': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.4.2', 'quote': 'Elapsed time from the beginning of the incident to incident discovery, to the initial impact assessment, and to each stage of the incident handling process (e.g., containment, recovery)'},
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.4.2', 'quote': 'How long it took the incident response team to respond to the initial report of the incident'},
    ],
    'F205': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, table 3-2', 'quote': 'Medium Organization has lost the ability to provide a critical service to a subset of system users High Organization is no longer able to provide some critical services to any users'},
    ],
    'F206': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 5.2.1.3', 'quote': 'The recommended order in which volatile data generally should be collected, from first to last, is as follows: 1. Network connections 2. Login sessions 3. Contents of memory 4. Running processes 5. Open files 6. Network configuration 7. Operating system time.'},
    ],
    'F207': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 4.2.2', 'quote': 'the message digest of the original media should be computed and recorded before the image is performed. After the imaging, the message digest of the copied media should be computed and compared with the original message digest to verify that data integrity has been preserved.'},
    ],
    'F208': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 4.2.2', 'quote': 'A logical backup copies the directories and files of a logical volume. It does not capture other data that may be present on the media, such as deleted files or residual data stored in slack space. ! Bit Stream Imaging. Also known as disk imaging, bit stream imaging generates a bit-for-bit copy of the original media, including free space and slack space.'},
    ],
    'F209': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 5.2.2 and 3.1.2', 'quote': 'Disconnecting the power cord from the back of the computer (and removing the batteries on a laptop or other portable device) can preserve swap files, temporary data files, and other information that might be altered or deleted during a graceful shutdown.'},
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 5.2.2 and 3.1.2', 'quote': 'Volatile data refers to data on a live system that is lost after a computer is powered down'},
    ],
    'F210': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf', 'edition': 'NIST SP 800-86, August 2006', 'locator': 'NIST SP 800-86, 3.1.2', 'quote': 'a clearly defined chain of custody should be followed to avoid allegations of mishandling or tampering of evidence. This involves keeping a log of every person who had physical custody of the evidence, documenting the actions that they performed on the evidence and at what time'},
    ],
    'F211': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf', 'edition': 'NIST SP 800-40 Rev. 4, April 2022', 'locator': 'NIST SP 800-40r4, 3.3', 'quote': 'Unpatchable assets. This is the implementation of isolation or other methods to mitigate the risk of systems that cannot be easily patched. This is typically required if routine patching is not able to accommodate these systems within a reasonable time frame. Examples of why an asset may be unpatchable include the vendor not providing patches (e.g., asset is at end'},
    ],
    'F212': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf', 'edition': 'NIST SP 800-122, April 2010', 'locator': 'NIST SP 800-122, 2.1', 'quote': 'any other information that is linked or linkable to an individual, such as medical, educational, financial, and employment information'},
    ],
    'F213': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf', 'edition': 'NIST SP 800-122, April 2010', 'locator': 'NIST SP 800-122, 2.1', 'quote': 'a list containing only credit scores without any additional information concerning the individuals to whom they relate does not provide sufficient information to distinguish a specific individual.'},
    ],
    'F214': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf', 'edition': 'NIST SP 800-61 Rev. 2, August 2012', 'locator': 'NIST SP 800-61r2, 3.2.4', 'quote': 'Profiling is measuring the characteristics of expected activity so that changes to it can be more easily identified. Examples of profiling are running file integrity checking software on hosts to derive checksums for critical files and monitoring network bandwidth usage to determine what the average and peak usage levels are on various days and times.'},
    ],
    'F215': [
        {'url': 'https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/cyber/LM-White-Paper-Intel-Driven-Defense.pdf', 'edition': 'Hutchins, Cloppert and Amin, 2011', 'locator': 'Lockheed Martin kill chain paper, 3.2', 'quote': '1. Reconnaissance - Research, identification and selection of targets, often represented as crawling Internet websites such as conference proceedings and mailing lists for email addresses, social relationships, or information on specific technologies. 2. Weaponization - Coupling a remote access trojan with an exploit into a deliverable payload, typically by means of an automated tool (weaponizer). Increasingly, client application data files such as Adobe Portable Document Format (PDF) or Microsoft Office documents serve as the weaponized deliverable. 3. Delivery - Transmission of the weapon to the targeted environment.'},
    ],
    'F216': [
        {'url': 'https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/cyber/LM-White-Paper-Intel-Driven-Defense.pdf', 'edition': 'Hutchins, Cloppert and Amin, 2011', 'locator': 'Lockheed Martin kill chain paper, 3.2', 'quote': 'Installation - Installation of a remote access trojan or backdoor on the victim system allows the adversary to maintain persistence inside the environment.'},
    ],
    'F217': [
        {'url': 'https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/cyber/LM-White-Paper-Intel-Driven-Defense.pdf', 'edition': 'Hutchins, Cloppert and Amin, 2011', 'locator': 'Lockheed Martin kill chain paper, 3.2', 'quote': '5. Installation - Installation of a remote access trojan or backdoor on the victim system allows the adversary to maintain persistence inside the environment. 6. Command and Control (C2) - Typically, compromised hosts must beacon outbound to an Internet controller server to establish a C2 channel.'},
    ],
    'F218': [
        {'url': 'https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/cyber/LM-White-Paper-Intel-Driven-Defense.pdf', 'edition': 'Hutchins, Cloppert and Amin, 2011', 'locator': 'Lockheed Martin kill chain paper, 3.2', 'quote': '7. Actions on Objectives - Only now, after progressing through the first six phases, can intruders take actions to achieve their original objectives. Typically, this objective is data exfiltration'},
    ],
    'F219': [
        {'url': 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf', 'edition': 'Caltagirone, Pendergast and Betz, July 2013', 'locator': 'Diamond Model paper, abstract', 'quote': 'composed of four core features: adversary, infrastructure, capability, and victim.'},
    ],
    'F220': [
        {'url': 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf', 'edition': 'Caltagirone, Pendergast and Betz, July 2013', 'locator': 'Diamond Model paper, 4.2 and 4.3', 'quote': 'The capability feature describes the tools and/or techniques of the adversary used in the event.'},
        {'url': 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf', 'edition': 'Caltagirone, Pendergast and Betz, July 2013', 'locator': 'Diamond Model paper, 4.2 and 4.3', 'quote': 'The infrastructure feature describes the physical and/or logical communication structures the adversary uses to deliver a capability, maintain control of capabilities (e.g., commandand-control/C2), and effect results from the victim (e.g., exfiltrate data). As with the other features, the infrastructure can be as specific or broad as necessary. Examples include: Internet Protocol (IP) addresses, domain names'},
    ],
    'F221': [
        {'url': 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf', 'edition': 'Caltagirone, Pendergast and Betz, July 2013', 'locator': 'Diamond Model paper, section 4', 'quote': 'events are phase-ordered by adversary-victim pair into activity threads representing the flow of an adversary’s operations.'},
        {'url': 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf', 'edition': 'Caltagirone, Pendergast and Betz, July 2013', 'locator': 'Diamond Model paper, section 4', 'quote': 'coalesced into activity groups to identify similar events and threats which share common features.'},
    ],
    'F222': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 3.2.3', 'quote': 'Whitelists are typically used on a granular basis, such as protocol-byprotocol, to reduce or ignore false positives involving known benign activity from trusted hosts.'},
    ],
    'F223': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf', 'edition': 'NIST SP 800-94, February 2007', 'locator': 'NIST SP 800-94, 7.2.2.2', 'quote': 'several of the possible detection techniques, such as log analysis and filesystem monitoring, do not have knowledge of the context under which detected events occurred. For example, a host may be rebooted, a new application installed, or a system file replaced. These actions could be done by malicious activity, or they could be part of normal host operation and maintenance.'},
    ],
    'F224': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf', 'edition': 'NIST SP 800-40 Rev. 4, April 2022', 'locator': 'NIST SP 800-40r4, 3.3', 'quote': 'Delaying routine patching also makes emergency patching more difficult, time-consuming, and disruptive because of the need to first install previous patches that new patches depend upon.'},
    ],
    'F225': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-124r2.pdf', 'edition': 'NIST SP 800-124 Rev. 2, May 2023', 'locator': 'NIST SP 800-124r2, 4.2', 'quote': 'For enterprises with bring your own device (BYOD) policies, the use of MAM functionality instead of MDM may help address users’ privacy concerns regarding their personal devices.'},
    ],
    'F226': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-124r2.pdf', 'edition': 'NIST SP 800-124 Rev. 2, May 2023', 'locator': 'NIST SP 800-124r2, 4.3', 'quote': 'Native remote wipe capabilities for iOS and Android devices require the device to be powered on (with a sufficient charge) and connected to the network.'},
    ],
    'F227': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-115.pdf', 'edition': 'NIST SP 800-115, September 2008', 'locator': 'NIST SP 800-115, 4.3', 'quote': 'vulnerability scanners can have a high false positive error rate (i.e., reporting vulnerabilities when none exist). An individual with expertise in networking and OS security should interpret the results.'},
    ],
    'F228': [
        {'url': 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-66r2.pdf', 'edition': 'NIST SP 800-66 Rev. 2, February 2024', 'locator': 'NIST SP 800-66r2, glossary, citing 45 CFR 160.103', 'quote': 'information (IIHI) Information that is a subset of health information, including demographic information collected from an individual, and: (1) Is created or received by a healthcare provider, health plan, employer, or healthcare clearinghouse; and (2) Relates to the past, present, or future physical or mental health or condition of an individual; the provision of healthcare to an individual; or the past, present, or future payment for the provision of healthcare to an individual; and (i) That identifies the individual'},
    ],
}
