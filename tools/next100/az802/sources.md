# Microsoft AZ-802 Administering Windows Server

All 200 questions are original. The allocation within each domain is an editorial choice that samples the published objectives. No actual, recalled, sample or commercial exam items are used. This independent English practice covers the standard Windows Server Administrator Associate route. Microsoft does not endorse it.

## Scope and scoring

The October 19, 2026 guide gives seven percentage ranges. Normalizing their midpoints to 50 items and assigning the remaining seats by largest remainder gives 10 for AD DS, 6 for hybrid administration, 6 for VMs, 6 for networking, 8 for storage, 6 for security and 8 for monitoring. Each form therefore stays within the corresponding range. The VM split is 4 Hyper-V and 2 Azure. Storage combines 2 Azure file questions with 6 local or shared storage decisions. Security combines 4 server and 2 directory decisions. The five 40-item training sets use this same pool.

The four forms use a single best answer and raw scores. They do not reproduce interactive components, labs, item counts, timing or scaled scoring. The credential page and guide disagree on official practice assessment availability, so no claim is made. Fees, renewal logistics, specific versions of preview services and Windows Server 2028 are outside scope. Use Windows Server 2025 LTSC when release-specific. No attack procedures are included.

## Current exam and change notices

- guide | Microsoft, [AZ-802 English study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-802), fetched 2027-01-01. October 19, 2026 revision, seven published ranges, role, skill objectives and linked product families.
- exam | Microsoft, [Exam AZ-802, Administering Windows Server](https://learn.microsoft.com/en-us/credentials/certifications/exams/az-802/), fetched 2027-01-01. Active English exam without a retirement date and the same seven ranges.
- cert | Microsoft, [Windows Server Administrator Associate](https://learn.microsoft.com/en-us/credentials/certifications/windows-server-administrator-associate/), fetched 2027-01-01. Replacement for AZ-800 and AZ-801, 120 minutes and possible interactive tasks.
- retire | Microsoft, [Exam and lab retirement](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams), fetched 2027-01-01. The former pair retired on September 30, 2026. The published 2027 list omits AZ-802.
- retires | Microsoft, [Credential retirement](https://learn.microsoft.com/en-us/credentials/support/credential-retirement), fetched 2027-01-01. Confirms no announced retirement of the Windows Server credential.
- score | Microsoft, [Microsoft exam scoring and score reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports), fetched 2027-01-01. Technical scores run from 1 to 1,000. A passing score of 700 has no fixed raw percentage.
- format | Microsoft, [Exam duration and experience](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience), fetched 2027-01-01. Question counts vary. Seat time includes time beyond the assessment.
- latest | Microsoft, [Windows Server release information](https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info), fetched 2027-01-01. The current long-term release is 2025. Check its December 2026 servicing history.
- change | Microsoft, [Changes in Windows Server 2025](https://learn.microsoft.com/en-us/windows-server/get-started/whats-new-windows-server-2025), fetched 2027-01-01. Updates affecting directory services, local account management, SMB and OSConfig.
- removed | Microsoft, [Windows Server feature removals and deprecations](https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server), fetched 2027-01-01. Future 2028 changes are separate. Exclude legacy authentication and LBFO switch binding.
- newad | Microsoft, [Active Directory functional levels](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/active-directory-functional-levels), fetched 2027-01-01. Windows Server 2022 and 2025 domain controller compatibility.
- wacreleases | Microsoft, [Windows Admin Center release history](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/support/release-history.md), fetched 2027-01-01. Use generally available features. Version 2611 adds virtualization mode and changes the installer.
- wacext | Microsoft, [Windows Admin Center extension release notes](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/azure/extension-release-notes.md), fetched 2027-01-01. Check the separate in-portal release line.
- arcover | Microsoft, [Azure Connected Machine agent overview](https://learn.microsoft.com/en-us/azure/azure-arc/servers/agent-overview), fetched 2027-01-01. Distinguish local management, policy and monitoring components.
- arcnews | Microsoft, [Connected Machine release notes](https://learn.microsoft.com/en-us/azure/azure-arc/servers/agent-release-notes), fetched 2027-01-01. December 2026 release and prospective February 2027 certificate change.
- newup | Microsoft, [Azure Update Manager changes](https://learn.microsoft.com/en-us/azure/update-manager/whats-new), fetched 2027-01-01. Omit preview assessments on Uniform scale sets.
- newrun | Microsoft, [Azure Automation release notices](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/automation/whats-new.md), fetched 2027-01-01. Use extension-based workers and supported runtimes. Exclude retired worker versions and runtimes.
- azvmavailability | Microsoft, [Availability options for Azure VMs](https://learn.microsoft.com/en-us/azure/virtual-machines/availability), fetched 2027-01-01. Windows VM replication across separate zones and scale sets. Exclude preview zone failover.
- azset | Microsoft, [Availability sets](https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview), fetched 2027-01-01. Placement and shared infrastructure caveats.
- azss | Microsoft, [Scale set orchestration modes](https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-orchestration-modes), fetched 2027-01-01. Flexible versus Uniform for Windows instances.
- newfile | Microsoft, [Azure File Sync release notes](https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-release-notes), fetched 2027-01-01. Current supported agent releases and the November 2026 security update.
- monnew | Microsoft, [Changes to Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/whats-new), fetched 2027-01-01. Refresh service availability and retirements. Exclude Azure Operations Center.
- monweb | Microsoft, [Azure Monitor data collection rules](https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-overview), fetched 2027-01-01. Separate collection and transformations from data retention.

## Attribution and permitted use

Microsoft and its contributors publish the Windows Server, Azure and PowerShell documentation listed below under the separate CC BY 4.0 licences linked here. The technical findings are summarized in original language and used in new administrative scenarios. Azure Verified Modules and Azure PowerShell help are cited for behaviour only. No Microsoft exam content, graphics, code samples or article text is republished. Microsoft Learn is used to verify public exam details, product scope and changes. The documentation licences do not cover the exam or imply endorsement.

- agreement | Microsoft, [Certification exam candidate agreement](https://learn.microsoft.com/en-us/credentials/support/certification-exam-candidate-agreement), fetched 2027-01-01. Keep exam tasks confidential.
- conduct | Microsoft, [Exam and lab security policies](https://learn.microsoft.com/en-us/credentials/support/exam-and-assessment-lab-security-policies), fetched 2027-01-01. Exclude remembered and reproduced content.
- terms | Microsoft, [Microsoft Learn terms of use](https://learn.microsoft.com/en-us/legal/termsofuse), fetched 2027-01-01. The general reuse restrictions recognize explicitly separate licences.
- winlic | Microsoft, [Microsoft Windows Server documentation licence](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/LICENSE), fetched 2027-01-01. CC BY 4.0 for the linked Windows Server articles.
- azlic | Microsoft, [Microsoft Azure documentation licence](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/LICENSE), fetched 2027-01-01. CC BY 4.0 for the linked azure-docs articles.
- azmodlic | Microsoft, [Microsoft Azure Verified Modules licence](https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/LICENSE), fetched 2027-01-01. MIT terms on the module references.
- azpslic | Microsoft, [Microsoft Azure PowerShell licence](https://raw.githubusercontent.com/Azure/azure-powershell/main/LICENSE.txt), fetched 2027-01-01. Azure PowerShell help and command behaviour. No code is reproduced.
- psreadme | Microsoft, [Microsoft PowerShell documentation project](https://raw.githubusercontent.com/MicrosoftDocs/PowerShell-Docs/main/README.md), fetched 2027-01-01. The documentation and the code use separate licences.
- psl | Microsoft, [Microsoft PowerShell documentation licence](https://raw.githubusercontent.com/MicrosoftDocs/PowerShell-Docs/main/LICENSE.md), fetched 2027-01-01. CC BY 4.0 for PowerShell documentation.

## Active Directory

- levels | Microsoft, [Active Directory Domain Services Functional Levels](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/active-directory-functional-levels.md), fetched 2027-01-01.
- dc | Microsoft, [Install Active Directory Domain Services on Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/deploy/Install-Active-Directory-Domain-Services--Level-100-.md), fetched 2027-01-01.
- azdc | Microsoft, [Install Active Directory Domain Services on an Azure virtual machine](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/deploy/virtual-dc/adds-on-azure-vm.md), fetched 2027-01-01.
- sites | Microsoft, [Active Directory Replication Concepts](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/get-started/replication/Active-Directory-Replication-Concepts.md), fetched 2027-01-01.
- roles | Microsoft, [Flexible Single Master Operations roles in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/understand-fsmo-roles.md), fetched 2027-01-01.
- fsm | Microsoft, [Transfer Flexible Single Master Operations roles in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/manage-fsmo-roles.md), fetched 2027-01-01.
- links | Microsoft, [Setting Site Link Properties](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/plan/Setting-Site-Link-Properties.md), fetched 2027-01-01.
- bridge | Microsoft, [Creating a Site Link Bridge Design](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/plan/Creating-a-Site-Link-Bridge-Design.md), fetched 2027-01-01.
- groups | Microsoft, [Active Directory Security Groups](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/understand-security-groups.md), fetched 2027-01-01.
- msa | Microsoft, [Service Accounts in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/understand-service-accounts.md), fetched 2027-01-01.
- gmsa | Microsoft, [Group Managed Service Accounts overview](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/group-managed-service-accounts-overview.md), fetched 2027-01-01.
- gpo | Microsoft, [Group Policy processing for Windows](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/group-policy/group-policy-processing.md), fetched 2027-01-01.
- gscope | Microsoft, [Group Policy scope in Windows](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/group-policy/group-policy-scope.md), fetched 2027-01-01.
- gprefs | Microsoft, [Group Policy preferences in Windows](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/group-policy/group-policy-preferences.md), fetched 2027-01-01.
- gbak | Microsoft, [Back Up and Restore Group Policy in Windows](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/group-policy/group-policy-backup-restore.md), fetched 2027-01-01.
- gmodel | Microsoft, [Group Policy Modeling and Results in Windows](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/group-policy/group-policy-modeling-results.md), fetched 2027-01-01.

## Remote and hybrid management

- wac | Microsoft, [Windows Admin Center: Choose an Installation](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/plan/installation-options.md), fetched 2027-01-01.
- wacrb | Microsoft, [Configuring user access control and permissions](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/configure/user-access-control.md), fetched 2027-01-01.
- wacusr | Microsoft, [User access options with Windows Admin Center](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/plan/user-access-options.md), fetched 2027-01-01.
- psends | Microsoft, [JEA Session Configurations](https://raw.githubusercontent.com/MicrosoftDocs/PowerShell-Docs/main/reference/docs-conceptual/security/remoting/jea/session-configurations.md), fetched 2027-01-01.
- ssh | Microsoft, [OpenSSH Server Configuration for Windows](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/administration/OpenSSH/openssh-server-configuration.md), fetched 2027-01-01.
- wacarc | Microsoft, [Manage Azure Arc-enabled Servers using Windows Admin Center in Azure](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/azure/manage-arc-hybrid-machines.md), fetched 2027-01-01.
- machine | Microsoft, [What is Azure Machine Configuration?](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/governance/machine-configuration/overview/01-overview-concepts.md), fetched 2027-01-01.
- updyn | Microsoft, [Overview of Dynamic Scoping](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/update-manager/dynamic-scope-overview.md), fetched 2027-01-01.
- upsch | Microsoft, [Scheduling Recurring Updates in Azure Update Manager](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/update-manager/scheduled-patching.md), fetched 2027-01-01.
- runhyb | Microsoft, [Azure Automation Hybrid Runbook Worker Overview](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/automation/automation-hybrid-runbook-worker.md), fetched 2027-01-01.
- runexec | Microsoft, [Runbook execution in Azure Automation](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/automation/automation-runbook-execution.md), fetched 2027-01-01.
- runbook | Microsoft, [Azure Automation Runbook Types](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/automation/automation-runbook-types.md), fetched 2027-01-01.
- up | Microsoft, [Azure Update Manager Overview](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/update-manager/overview.md), fetched 2027-01-01.

## Virtualization

- mem | Microsoft, [Dynamic Memory for Hyper-V Virtual Machines](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/dynamic-memory.md), fetched 2027-01-01.
- int | Microsoft, [Hyper-V Integration Services](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/integration-services.md), fetched 2027-01-01.
- hvcp | Microsoft, [Using checkpoints](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/checkpoints.md), fetched 2027-01-01.
- gen | Microsoft, [Should I create a generation 1 or 2 virtual machine in Hyper-V?](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/plan/Should-I-create-a-generation-1-or-2-virtual-machine-in-Hyper-V.md), fetched 2027-01-01.
- psdir | Microsoft, [Manage Windows Virtual Machines with PowerShell Direct](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/powershell-direct.md), fetched 2027-01-01.
- hvnet | Microsoft, [Plan for Hyper-V networking in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/plan/plan-hyper-v-networking-in-windows-server.md), fetched 2027-01-01.
- replica | Microsoft, [Hyper-V Replica overview](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/replication-overview.md), fetched 2027-01-01.
- wsrem | Microsoft, [Features Removed or No Longer Developed in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/get-started/removed-deprecated-features-windows-server.md), fetched 2027-01-01.
- fail | Microsoft, [Fail over a virtual machine with Hyper-V Replica](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/replication-failover.md), fetched 2027-01-01.
- hvswsetup | Microsoft, [Create and configure a virtual switch with Hyper-V](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/get-started/Create-a-virtual-switch-for-Hyper-V-virtual-machines.md), fetched 2027-01-01.
- hvn | Microsoft, [Run Hyper-V in a Virtual Machine with Nested Virtualization](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/enable-nested-virtualization.md), fetched 2027-01-01.
- avsetdoc | Microsoft, [Availability Sets](https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/compute/availability-set/README.md), fetched 2027-01-01.
- availps | Microsoft, [New-AzAvailabilitySet](https://raw.githubusercontent.com/Azure/azure-powershell/main/src/Compute/Compute/help/New-AzAvailabilitySet.md), fetched 2027-01-01.
- azmods | Microsoft, [Virtual Machines](https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/compute/virtual-machine/README.md), fetched 2027-01-01.
- vmssdoc | Microsoft, [Virtual Machine Scale Sets](https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/compute/virtual-machine-scale-set/README.md), fetched 2027-01-01.
- azvmip | Microsoft, [Configure IP addresses for an Azure network interface](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/virtual-network/ip-services/virtual-network-network-interface-addresses.md), fetched 2027-01-01.
- newvss | Microsoft, [New-AzVmss](https://raw.githubusercontent.com/Azure/azure-powershell/main/src/Compute/Compute/help/New-AzVmss.md), fetched 2027-01-01.
- wacaz | Microsoft, [Manage Azure IaaS virtual machines](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/azure/manage-azure-vms.md), fetched 2027-01-01.
- wacnet | Microsoft, [Connect server to Azure Virtual Network - Azure Network Adapter](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/azure/use-azure-network-adapter.md), fetched 2027-01-01.

## Networking

- zones | Microsoft, [DNS zones in DNS Server on Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/zone-types.md), fetched 2027-01-01.
- dnsu | Microsoft, [Dynamic DNS Update in Windows and Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/dynamic-update.md), fetched 2027-01-01.
- dnsa | Microsoft, [DNS aging and scavenging in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/aging-scavenging.md), fetched 2027-01-01.
- dnsf | Microsoft, [DNS Forwarding and Fallback in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/forwarding.md), fetched 2027-01-01.
- policy | Microsoft, [DNS Policies Overview](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/deploy/DNS-Policies-Overview.md), fetched 2027-01-01.
- dnss | Microsoft, [Use DNS Policy for Split-Brain DNS in Active Directory](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/deploy/dns-sb-with-ad.md), fetched 2027-01-01.
- dhcps | Microsoft, [DHCP scopes in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/technologies/dhcp/dhcp-scopes.md), fetched 2027-01-01.
- dhcp | Microsoft, [DHCP failover in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/technologies/dhcp/dhcp-failover.md), fetched 2027-01-01.
- dhcpr | Microsoft, [Replicate DHCP failover in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/technologies/dhcp/replicate-dhcp-failover.md), fetched 2027-01-01.

## Storage

- sync | Microsoft, [Plan an Azure File Sync deployment](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/file-sync/file-sync-planning.md), fetched 2027-01-01.
- fileperm | Microsoft, [Assign Share-Level Permissions for Azure Files](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/files/storage-files-identity-assign-share-level-permissions.md), fetched 2027-01-01.
- filetier | Microsoft, [Understand Azure File Sync Cloud Tiering](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/file-sync/file-sync-cloud-tiering-overview.md), fetched 2027-01-01.
- dfstype | Microsoft, [Choose a Namespace Type](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/dfs-namespaces/choose-a-namespace-type.md), fetched 2027-01-01.
- fsrf | Microsoft, [Create a File Screen](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/fsrm/create-file-screen.md), fetched 2027-01-01.
- dfs | Microsoft, [Set the Ordering Method for Targets in Referrals](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/dfs-namespaces/set-the-ordering-method-for-targets-in-referrals.md), fetched 2027-01-01.
- fsrq | Microsoft, [Create an Auto Apply Quota](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/fsrm/create-auto-apply-quota.md), fetched 2027-01-01.
- dfsabe | Microsoft, [Enable Access-based Enumeration on a Namespace](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/dfs-namespaces/enable-access-based-enumeration-on-a-namespace.md), fetched 2027-01-01.
- dfsr | Microsoft, [Distributed File System (DFS) Replication](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/dfs-replication/dfs-replication-overview.md), fetched 2027-01-01.
- fsrt | Microsoft, [Edit Quota Template Properties](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/fsrm/edit-quota-template-properties.md), fetched 2027-01-01.
- smb | Microsoft, [SMB over QUIC](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/file-server/smb-over-quic.md), fetched 2027-01-01.
- smbd | Microsoft, [Improve performance of a file server with SMB Direct](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/file-server/smb-direct.md), fetched 2027-01-01.
- smbm | Microsoft, [Manage SMB Multichannel](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/storage-spaces/manage-smb-multichannel.md), fetched 2027-01-01.
- store | Microsoft, [Storage Spaces overview](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/storage-spaces/overview.md), fetched 2027-01-01.
- refs | Microsoft, [Resilient File System (ReFS) overview](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/refs/refs-overview.md), fetched 2027-01-01.
- dedup | Microsoft, [Understanding Data Deduplication](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/data-deduplication/understand.md), fetched 2027-01-01.
- strrep | Microsoft, [Storage Replica Overview](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/storage-replica/storage-replica-overview.md), fetched 2027-01-01.
- s2d | Microsoft, [Storage Spaces Direct overview](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/storage-spaces/storage-spaces-direct-overview.md), fetched 2027-01-01.

## Security

- config | Microsoft, [Configure Security Baselines for Windows Server 2025](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/security/osconfig/osconfig-how-to-configure-security-baselines.md), fetched 2027-01-01.
- appt | Microsoft, [Configure App Control policies in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/security/osconfig/osconfig-how-to-configure-app-control-for-business.md), fetched 2027-01-01.
- cfgov | Microsoft, [OSConfig Overview for Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/security/osconfig/osconfig-overview.md), fetched 2027-01-01.
- lapsm | Microsoft, [Windows LAPS account management modes](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/laps/laps-concepts-account-management-modes.md), fetched 2027-01-01.
- laps | Microsoft, [Windows LAPS architecture](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/laps/laps-concepts-overview.md), fetched 2027-01-01.
- wsnew | Microsoft, [What's new in Windows Server 2025](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/get-started/whats-new-windows-server-2025.md), fetched 2027-01-01.
- lapsp | Microsoft, [Configure Policy Settings for Windows LAPS](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/laps/laps-management-policy-settings.md), fetched 2027-01-01.
- fpp | Microsoft, [Configure fine grained password policies for Active Directory Domain Services in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/get-started/adac/fine-grained-password-policies.md), fetched 2027-01-01.
- deleg | Microsoft, [Delegation of Control in AD DS on Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/delegation-control-wizard.md), fetched 2027-01-01.
- prot | Microsoft, [Protected Users Security Group in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/security/credentials-protection-and-management/protected-users-security-group.md), fetched 2027-01-01.

## Monitoring and troubleshooting

- insight | Microsoft, [System Insights capabilities in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/system-insights/understanding-capabilities.md), fetched 2027-01-01.
- datac | Microsoft, [logman create counter](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/administration/windows-commands/logman-create-counter.md), fetched 2027-01-01.
- evlog | Microsoft, [wevtutil](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/administration/windows-commands/wevtutil.md), fetched 2027-01-01.
- sysm | Microsoft, [Manage System Insights capabilities in Windows Admin Center](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/system-insights/managing-capabilities.md), fetched 2027-01-01.
- psconfig | Microsoft, [New-AzDataCollectionRule](https://raw.githubusercontent.com/Azure/azure-powershell/main/src/Monitor/Monitor/help/New-AzDataCollectionRule.md), fetched 2027-01-01.
- azmoda | Microsoft, [Metric Alerts](https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/insights/metric-alert/README.md), fetched 2027-01-01.
- monitorps | Microsoft, [Add-AzMetricAlertRuleV2](https://raw.githubusercontent.com/Azure/azure-powershell/main/src/Monitor/Monitor/help/Add-AzMetricAlertRuleV2.md), fetched 2027-01-01.
- azmodm | Microsoft, [Data Collection Rules](https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/insights/data-collection-rule/README.md), fetched 2027-01-01.
- psmon | Microsoft, [New-AzActionGroup](https://raw.githubusercontent.com/Azure/azure-powershell/main/src/Monitor/Monitor/help/New-AzActionGroup.md), fetched 2027-01-01.
- avmsched | Microsoft, [Scheduled Query Rules](https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/insights/scheduled-query-rule/README.md), fetched 2027-01-01.
- wtime | Microsoft, [Windows Time Service Tools and Settings](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/windows-time-service/Windows-Time-Service-Tools-and-Settings.md), fetched 2027-01-01.
- dnsc | Microsoft, [Troubleshooting DNS clients](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/troubleshoot/troubleshoot-dns-client.md), fetched 2027-01-01.
- dnst | Microsoft, [Troubleshooting DNS Servers](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/troubleshoot/troubleshoot-dns-server.md), fetched 2027-01-01.
- wserver | Microsoft, [Windows Admin Center common troubleshooting steps](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/support/troubleshooting.md), fetched 2027-01-01.
- time | Microsoft, [How the Windows Time Service Works](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/windows-time-service/How-the-Windows-Time-Service-Works.md), fetched 2027-01-01.
- recycle | Microsoft, [Enable Active Directory Recycle Bin in Windows Server](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/get-started/adac/active-directory-recycle-bin.md), fetched 2027-01-01.
- recover | Microsoft, [Active Directory Forest Recovery - Perform initial recovery](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-perform-initial-recovery.md), fetched 2027-01-01.
- dctest | Microsoft, [Troubleshooting Active Directory Replication Problems](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/troubleshoot/Troubleshooting-Active-Directory-Replication-Problems.md), fetched 2027-01-01.
- backup | Microsoft, [Active Directory Forest Recovery - Performing a nonauthoritative restore of Active Directory Domain Services](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-perform-nonauthoritative-restore.md), fetched 2027-01-01.
- sysvol | Microsoft, [AD Forest Recovery - Performing an authoritative synchronization of DFSR-replicated SYSVOL](https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-authoritative-recovery-sysvol.md), fetched 2027-01-01.

## Additional product checks and exclusions

Both modes of Windows Admin Center require separate hosts. The version 2611 release history supersedes the older installation page on installer packaging, which is outside scope. Windows Admin Center in Azure assumes supported Arc components.

Omit DNS delegation failure based on one unavailable parent server, any guarantee that a DHCP request registers DNS records, and assumptions about general log access or creating collector sets from monitoring group membership alone. The relevant limits are in dc, dnsu and groups. A preview example in the Azure Verified Module cannot establish general availability. The scheduled query alert item uses the LogAlert module constraint on muting, without relying on SimpleLogAlert or a particular API release.



- ridfix | Microsoft, [FSMO roles and RID allocation](https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/fsmo-roles), fetched 2027-01-01. Omit exhaustion as the point at which a DC requests another block. A threshold triggers the request.
- scalein | Microsoft, [Scale-in policy on Azure scale sets](https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-scale-in-policy), fetched 2027-01-01. Omit selection by age under Default. The service distinguishes the highest instance ID from the newest instance.
- newvmhelp | Microsoft, [Current Azure PowerShell New-AzVmss help](https://learn.microsoft.com/en-us/powershell/module/az.compute/new-azvmss?view=azps-17.1.0), fetched 2027-01-01. Use the default parameter set without an explicit orchestration override.
- perfmon | Microsoft, [Performance counters in Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/vm/data-collection-performance), fetched 2027-01-01. Use the Log Analytics destination for Windows counters. Exclude the preview Metrics destination.
- maxsurge | Microsoft, [MaxSurge for rolling scale set upgrades](https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-maxsurge), fetched 2027-01-01. Assume a supported Uniform set, enough quota and subnet addresses, and healthy replacements. Failure of the batch quota check triggers an in-place fallback.
- portalip | Microsoft, [Multiple Azure VM interface addresses](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/virtual-network-multiple-ip-addresses-portal), fetched 2027-01-01. Keep the Azure primary allocation method separate from configuration of private IPv4 addresses inside Windows.
- alertmetric | Microsoft, [Azure Monitor metric alerts](https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-create-metric-alert-rule), fetched 2027-01-01. Separate aggregation choice, threshold, evaluation cadence and lookback.

## Edition checks

```source-review
[
  {
    "kind": "exam",
    "topic": "AZ-802 standard English exam",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-802",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-802/",
    "edition": "Microsoft study guide updated 2026-10-19",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The active exam and its single published list of objectives agree on seven domains. The guide uses generic version wording without a second dated outline. Its update stamp is not a stated effective date."
  },
  {
    "kind": "exam",
    "topic": "Delivery and transition",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/windows-server-administrator-associate/",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams",
    "edition": "Windows Server Administrator Associate, current single-exam route",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The older pair retired on September 30, 2026. Use the 120-minute English exam with possible interactive tasks. Microsoft gives no fixed question count for AZ-802."
  },
  {
    "kind": "exam",
    "topic": "Technical scoring",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-802",
    "edition": "Current Microsoft scoring model",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Microsoft requires a scaled 700 on its 1 to 1,000 scale. There is no official raw cutoff for these practice sets."
  },
  {
    "kind": "product",
    "topic": "Windows Server release and feature boundaries",
    "authority": "https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info",
    "crossCheck": "https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server",
    "edition": "Windows Server 2025 LTSC, December 2026 servicing record",
    "checked": "2027-01-01",
    "effective": "2024-11-01",
    "outcome": "confirmed",
    "finding": "Use the current LTSC release. Apply 2025 changes only in context and exclude future 2028 features."
  },
  {
    "kind": "product",
    "topic": "Active Directory, Group Policy and replication",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/active-directory-functional-levels.md",
    "crossCheck": "https://learn.microsoft.com/en-us/windows-server/get-started/whats-new-windows-server-2025",
    "edition": "AD DS on Windows Server 2025",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The functional-level matrix controls mixed deployments. Server version alone does not determine forest capabilities."
  },
  {
    "kind": "product",
    "topic": "Server and remote management",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/plan/installation-options.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/support/release-history.md",
    "edition": "Windows Admin Center, general availability through 2611",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Keep gateway access separate from server permissions. The current release changes installation choices so no legacy installer paths are tested."
  },
  {
    "kind": "product",
    "topic": "Hybrid configuration",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/governance/machine-configuration/overview/01-overview-concepts.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/azure-arc/servers/agent-release-notes",
    "edition": "Arc-enabled Windows Server and current Azure Machine Configuration",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use supported Windows configuration modes. Omit the announced February 2027 agent certificate change and Linux-only restrictions."
  },
  {
    "kind": "product",
    "topic": "Maintenance and automation",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/update-manager/overview.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/update-manager/whats-new",
    "edition": "Azure Update Manager and Azure Automation, generally available features",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use Windows server update scheduling and runbook behaviour. Exclude preview Uniform scale set assessment."
  },
  {
    "kind": "product",
    "topic": "Hyper-V guests and recovery",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/virtualization/hyper-v/replication-overview.md",
    "crossCheck": "https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server",
    "edition": "Windows Server 2025 Hyper-V",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Local clustering, replication and failover have different roles. No new Hyper-V switch is bound to a legacy LBFO team."
  },
  {
    "kind": "product",
    "topic": "Azure virtual machines",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability",
    "edition": "Windows guest VMs, availability sets and scale sets",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Consider ordinary Windows VMs and supported scale set modes. Exclude the preview single-VM zone failover."
  },
  {
    "kind": "product",
    "topic": "Windows Server name resolution",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/zone-types.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/dns/dynamic-update.md",
    "edition": "Windows Server DNS, current zone and registration model",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the Windows DNS documentation for zone storage, dynamic updates and policy scope. Exclude preview encrypted DNS features."
  },
  {
    "kind": "product",
    "topic": "IPv4 addressing",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/technologies/dhcp/dhcp-failover.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/networking/technologies/dhcp/replicate-dhcp-failover.md",
    "edition": "Windows Server DHCPv4 failover",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Separate automatic lease replication and propagation of scope configuration changes."
  },
  {
    "kind": "product",
    "topic": "Azure Files and File Sync",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/file-sync/file-sync-planning.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-release-notes",
    "edition": "Azure File Sync on Windows Server, November 2026 agent release notes",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use current sync topology and cloud tiering without version-specific agent limits."
  },
  {
    "kind": "product",
    "topic": "Windows file and storage services",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/storage/storage-spaces/overview.md",
    "crossCheck": "https://learn.microsoft.com/en-us/windows-server/get-started/whats-new-windows-server-2025",
    "edition": "Windows Server 2025 storage and file services",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the 2025 storage stack. Treat SMB over QUIC as available beyond Azure Edition for this release."
  },
  {
    "kind": "product",
    "topic": "Windows and directory protection",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/security/osconfig/osconfig-how-to-configure-security-baselines.md",
    "crossCheck": "https://learn.microsoft.com/en-us/windows-server/get-started/whats-new-windows-server-2025",
    "edition": "Windows Server 2025 OSConfig and access policies",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Only use scenarios for supported 2025 baseline roles. Keep local account management distinct from domain policy."
  },
  {
    "kind": "product",
    "topic": "Diagnostics and directory recovery",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/get-started/replication/Active-Directory-Replication-Concepts.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-perform-initial-recovery.md",
    "edition": "Windows Server AD DS replication and current forest recovery guide",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Separate ordinary replication from the first recovery controller. Use recovery procedures only for the stated scope."
  },
  {
    "kind": "product",
    "topic": "Server monitoring",
    "authority": "https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/whats-new",
    "edition": "Current Azure Monitor collection rules and alerts",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use supported Azure Monitor collection, not retired operations tooling. Data retention belongs to the destination."
  },
  {
    "kind": "product",
    "topic": "Runbook hosting",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/automation/automation-runbook-execution.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/automation/whats-new.md",
    "edition": "Current Azure Automation extensions and cloud sandboxes",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Check the execution model separately from the language runtime. Exclude agent-based workers from the examples."
  },
  {
    "kind": "product",
    "topic": "Azure VM orchestration",
    "authority": "https://raw.githubusercontent.com/Azure/azure-powershell/main/src/Compute/Compute/help/New-AzVmss.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-orchestration-modes",
    "edition": "Azure PowerShell and current Windows scale sets",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the named orchestration mode where a limit depends on it. Keep guest updates separate from OS image upgrades."
  },
  {
    "kind": "product",
    "topic": "File permissions",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/files/storage-files-identity-assign-share-level-permissions.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/file-sync/file-sync-planning.md",
    "edition": "Azure Files SMB permissions and Windows file servers",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Separate the storage account default, explicit share roles and Windows ACLs. File Sync endpoints require supported volumes."
  },
  {
    "kind": "product",
    "topic": "Windows LAPS",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/laps/laps-concepts-account-management-modes.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/get-started/whats-new-windows-server-2025.md",
    "edition": "Windows Server 2025 automatic account management",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Account lifecycle support depends on server release. Directory recovery passwords have separate support conditions."
  },
  {
    "kind": "product",
    "topic": "Domain access controls",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/get-started/adac/fine-grained-password-policies.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/security/credentials-protection-and-management/protected-users-security-group.md",
    "edition": "Current Windows Server AD DS",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use supported policy targets. Protected Users limitations differ for service and personal identities."
  },
  {
    "kind": "product",
    "topic": "Windows monitoring",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/system-insights/understanding-capabilities.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/system-insights/managing-capabilities.md",
    "edition": "Current Windows Server System Insights",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Forecast capacity from historical samples and verify capability status separately from its schedule."
  },
  {
    "kind": "product",
    "topic": "Azure Monitor alerts",
    "authority": "https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/insights/metric-alert/README.md",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-powershell/main/src/Monitor/Monitor/help/Add-AzMetricAlertRuleV2.md",
    "edition": "Azure Monitor metric alerts on Windows VMs",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The alert evaluation cadence and the measurement window are separate. Deployment references corroborate Azure PowerShell behaviour."
  },
  {
    "kind": "product",
    "topic": "Placement of management modes",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/support/release-history.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/plan/installation-options.md",
    "edition": "Windows Admin Center 2611",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "resolved",
    "finding": "Use the current combined installer notice over the earlier installation table. Test only separation of hosts.",
    "conflict": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/manage/windows-admin-center/plan/installation-options.md"
  },
  {
    "kind": "product",
    "topic": "Role allocation and transfer",
    "authority": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/fsmo-roles",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/main/WindowsServerDocs/identity/ad-ds/manage/understand-fsmo-roles.md",
    "edition": "Windows Server directory services",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Exclude the timing of the RID replenishment request. Check group permissions for a planned transfer."
  },
  {
    "kind": "product",
    "topic": "Scale-in eligibility",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-scale-in-policy",
    "crossCheck": "https://learn.microsoft.com/en-us/powershell/module/az.compute/new-azvmss?view=azps-17.1.0",
    "edition": "Azure scale sets, service default",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "resolved",
    "finding": "The command help describes age where the service uses the highest instance ID after balancing. Omit default scale-in selection.",
    "conflict": "https://raw.githubusercontent.com/Azure/azure-powershell/main/src/Compute/Compute/help/New-AzVmss.md"
  },
  {
    "kind": "product",
    "topic": "Uniform rolling upgrades",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-maxsurge",
    "crossCheck": "https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/compute/virtual-machine-scale-set/README.md",
    "edition": "Uniform Windows scale sets with MaxSurge",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Apply successful-batch order only after the capacity and health prerequisites have been met."
  },
  {
    "kind": "product",
    "topic": "Guest network configuration",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/virtual-network-multiple-ip-addresses-portal",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/virtual-network/ip-services/virtual-network-network-interface-addresses.md",
    "edition": "Azure Windows guest NIC with multiple private IPv4 addresses",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Keep the primary address matched in Windows without changing its allocation method in Azure."
  },
  {
    "kind": "product",
    "topic": "Performance data collection",
    "authority": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/data-collection-performance",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-powershell/main/src/Monitor/Monitor/help/New-AzDataCollectionRule.md",
    "edition": "Current Windows counter data sources",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "resolved",
    "finding": "Use sampling intervals independently of the preview metrics destination. Omit the preview example.",
    "conflict": "https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/insights/data-collection-rule/README.md"
  },
  {
    "kind": "product",
    "topic": "Metric thresholds and LogAlert actions",
    "authority": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-create-metric-alert-rule",
    "crossCheck": "https://raw.githubusercontent.com/Azure/bicep-registry-modules/main/avm/res/insights/scheduled-query-rule/README.md",
    "edition": "Azure Monitor metric rules and scheduled query rules",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "An aggregation function is separate from cadence. Apply the action mute limitation only to the LogAlert configuration in the named module."
  }
]
```
