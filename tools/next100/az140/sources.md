# Microsoft AZ-140 practice sources

Global English edition. Checked 2026-12-31 against the English study guide, certification page, retirement lists, change log and technical references. Only public exam metadata establishes coverage. All practice questions, cases, calculations and explanations are original. No test content, practice assessments, course exercises, copied code, images or recalled questions were used.

## Scope and changes

- `booking` [Microsoft Certified Azure Virtual Desktop Specialty](https://learn.microsoft.com/en-us/credentials/certifications/azure-virtual-desktop-specialty/), checked 2026-12-31.
- `study` [AZ-140 English study guide and change log](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-140), checked 2026-12-31.
- `duration` [Exam duration and experience](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience), checked 2026-12-31.
- `scoring` [Exam scoring and reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports), checked 2026-12-31.
- `certret` [Credential retirement](https://learn.microsoft.com/en-us/credentials/support/credential-retirement), checked 2026-12-31.
- `examret` [Retired exams](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams), checked 2026-12-31.
- `news` [Azure Virtual Desktop updates](https://learn.microsoft.com/en-us/azure/virtual-desktop/whats-new), checked 2026-12-31.
- `terms` [Microsoft Learn terms of use](https://learn.microsoft.com/en-us/legal/termsofuse), checked 2026-12-31.
- `oldcc` [Microsoft Azure documentation license for the Virtual Desktop archive](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/LICENSE), checked 2026-12-31.
- `earliercc` [Microsoft license for the earlier FSLogix setup documents](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/0cb13b5522e83111ca1efbd82f4c40b54735fd3a/LICENSE), checked 2026-12-31.
- `azlicense` [Microsoft Azure documentation license for the storage and backup references](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/LICENSE), checked 2026-12-31.
- `fsruleslic` [FSLogix rule management library license](https://raw.githubusercontent.com/FSLogix/FSLogix.Powershell.Rules/master/LICENSE), checked 2026-12-31.

Microsoft lists 100 minutes, proctoring and possible interactive tasks. The score required is 700 on the 1 to 1,000 scale. The English skills list took effect July 20, 2026. The change log records revisions to identity, security, profiles, user settings and applications. The certification page offers scheduling and neither retirement list announces a replacement for this exam. Recheck before later sittings.

Each 50-question paper covers all twelve skill groups. Four nonoverlapping papers and four training sets share a bank of 200 original single-answer questions. Count at least 30 concrete work cases per form by reviewing the decision and constraints. The practice scores are raw. The lengths, single-answer format and item allocations are editorial choices.

| Skill area | Official range | Practice questions per paper |
| --- | --- | --- |
| Infrastructure | 40–45% | 22 |
| Identity and security | 15–20% | 9 |
| User environments and apps | 20–25% | 12 |
| Monitoring and maintenance | 10–15% | 7 |

The December service update says regional scope is becoming the initial portal selection in eligible regions through January 2027. Avoid questions about the initial portal selection. Differentiate host pool metadata from session host placement. Newer documentation uses Direct Stream for some remote connection features. Test the operation of Shortpath and the named properties instead of interface labels. Earlier guidance required subscription-level access for Start VM on Connect. The current role guidance allows an appropriate narrower scope. Questions cover the role and supported actions. Do not test the obsolete restriction. Exclude preview-only limits, changing portal defaults, retiring client details and fixed prices.

## Attribution

Technical decisions summarize and adapt guidance in [Azure documentation by Microsoft and contributors](https://github.com/MicrosoftDocs/azure-docs), under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The license includes a disclaimer of warranties. Changes include selection, rewording, independent examples and organization into decisions. The references below pair the published repository material with a check against the current product page. Use only claims that remain supported. No prose or examples from newer product pages are reproduced. The FSLogix rule-assignment behavior was checked against the MIT-licensed FSLogix, Inc. implementation and Microsoft guidance. No endorsement by Microsoft or FSLogix is implied.

## Technical references

The first tag of each pair gives the technical reference. The second checks continued applicability. Source line ranges in the fact ledger use the source file and the saved rendered text, respectively. Dates are document metadata where available. All links were retrieved 2026-12-31.

- `arch66` [Network connectivity](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/network-connectivity.md) (01/17/2025). `now66` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/network-connectivity) (2025-01-17), checked 2026-12-31.
- `arch83` [Rdp shortpath](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/rdp-shortpath.md) (10/03/2024). `now83` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/rdp-shortpath) (2026-10-23), checked 2026-12-31.
- `arch72` [Private link overview](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/private-link-overview.md) (12/08/2023). `now72` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/private-link-overview) (2026-02-23), checked 2026-12-31.
- `arch74` [Proxy server support](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/proxy-server-support.md) (08/08/2022). `now74` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/proxy-server-support) (2022-08-08), checked 2026-12-31.
- `arch21` [Check access validate required fqdn endpoint](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/check-access-validate-required-fqdn-endpoint.md) (11/21/2023). `now21` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/check-access-validate-required-fqdn-endpoint) (2023-11-21), checked 2026-12-31.
- `arch97` [Required fqdn endpoint](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/required-fqdn-endpoint.md) (11/21/2024). `now97` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/required-fqdn-endpoint) (2026-09-02), checked 2026-12-31.
- `arch34` [Connection quality monitoring](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/connection-quality-monitoring.md) (01/05/2023). `now34` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/connection-quality-monitoring) (2023-01-05), checked 2026-12-31.
- `arch82` [Rdp quality of service qos](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/rdp-quality-of-service-qos.md) (10/18/2021). `now82` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/rdp-quality-of-service-qos) (2021-10-18), checked 2026-12-31.
- `arch139` [Virtual desktop workloads](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/files/virtual-desktop-workloads.md) (10/14/2026). `now139` [Current product guidance](https://learn.microsoft.com/en-us/azure/storage/files/virtual-desktop-workloads) (2026-10-14), checked 2026-12-31.
- `arch145` [Create fslogix profile container](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/0cb13b5522e83111ca1efbd82f4c40b54735fd3a/articles/virtual-desktop/create-fslogix-profile-container.md) (11/05/2024). `now145` [Current product guidance](https://learn.microsoft.com/en-us/fslogix/how-to-configure-profile-container-netapp) (2026-01-22), checked 2026-12-31.
- `arch141` [Storage files identity assign share level permissions](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/files/storage-files-identity-assign-share-level-permissions.md) (05/14/2026). `now141` [Current product guidance](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-assign-share-level-permissions) (2026-05-14), checked 2026-12-31.
- `arch142` [Storage files identity configure file level permissions](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/files/storage-files-identity-configure-file-level-permissions.md) (04/14/2026). `now142` [Current product guidance](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-configure-file-level-permissions) (2026-04-14), checked 2026-12-31.
- `arch116` [Store fslogix profile](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/store-fslogix-profile.md) (10/27/2022). `now116` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/store-fslogix-profile) (2022-10-27), checked 2026-12-31.
- `arch59` [Licensing](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/licensing.md) (01/17/2025). `now59` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/licensing) (2025-11-07), checked 2026-12-31.
- `arch120` [Terminology](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/terminology.md) (10/01/2024). `now120` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/terminology) (2024-10-01), checked 2026-12-31.
- `arch71` [Prerequisites](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/prerequisites.md) (09/17/2024). `now71` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/prerequisites) (2026-09-29), checked 2026-12-31.
- `arch26` [Configure host pool load balancing](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/configure-host-pool-load-balancing.md) (03/20/2025). `now26` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/configure-host-pool-load-balancing) (2025-03-20), checked 2026-12-31.
- `arch0` [Add session hosts host pool](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/add-session-hosts-host-pool.md) (06/11/2025). `now0` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/add-session-hosts-host-pool) (2026-07-02), checked 2026-12-31.
- `arch27` [Configure host pool personal desktop assignment type](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/configure-host-pool-personal-desktop-assignment-type.md) (05/28/2025). `now27` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/configure-host-pool-personal-desktop-assignment-type) (2025-05-28), checked 2026-12-31.
- `arch31` [Configure validation environment](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/configure-validation-environment.md) (12/03/2024). `now31` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/configure-validation-environment) (2024-12-03), checked 2026-12-31.
- `arch42` [Deploy azure virtual desktop](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/deploy-azure-virtual-desktop.md) (06/11/2025). `now42` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/deploy-azure-virtual-desktop) (2026-10-01), checked 2026-12-31.
- `arch153` [Include session hosts post deployment](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/includes/include-session-hosts-post-deployment.md) (04/17/2024). `now0` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/add-session-hosts-host-pool) (2026-07-02), checked 2026-12-31.
- `arch110` [Set up golden image](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/set-up-golden-image.md) (12/01/2021). `now110` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/set-up-golden-image) (2021-12-01), checked 2026-12-31.
- `arch36` [Custom image templates](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/custom-image-templates.md) (05/29/2024). `now36` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/custom-image-templates) (2024-05-29), checked 2026-12-31.
- `arch35` [Create custom image templates](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/create-custom-image-templates.md) (01/24/2024). `now35` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/create-custom-image-templates) (2024-01-24), checked 2026-12-31.
- `arch10` [Authentication](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/authentication.md) (07/16/2024). `now10` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/authentication) (2026-07-30), checked 2026-12-31.
- `arch78` [Rbac](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/rbac.md) (09/23/2024). `now78` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/rbac) (2024-09-23), checked 2026-12-31.
- `arch17` [Azure ad joined session hosts](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/azure-ad-joined-session-hosts.md) (06/11/2025). `now17` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/azure-ad-joined-session-hosts) (2026-05-15), checked 2026-12-31.
- `arch30` [Configure single sign on](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/configure-single-sign-on.md) (09/17/2024). `now30` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/configure-single-sign-on) (2026-06-24), checked 2026-12-31.
- `arch111` [Set up mfa](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/set-up-mfa.md) (04/02/2025). `now111` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/set-up-mfa) (2026-07-28), checked 2026-12-31.
- `arch101` [Security recommendations](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/security-recommendations.md) (12/11/2024). `now101` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/security-recommendations) (2026-10-19), checked 2026-12-31.
- `arch100` [Screen capture protection](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/screen-capture-protection.md) (06/06/2025). `now100` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/screen-capture-protection) (2026-09-29), checked 2026-12-31.
- `arch125` [Watermarking](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/watermarking.md) (10/08/2024). `now125` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/watermarking) (2024-10-08), checked 2026-12-31.
- `arch47` [Fslogix profile containers](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/fslogix-profile-containers.md) (08/22/2024). `now47` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/fslogix-profile-containers) (2024-08-22), checked 2026-12-31.
- `arch146` [Fslogix profile container configure azure files active directory](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/0cb13b5522e83111ca1efbd82f4c40b54735fd3a/articles/virtual-desktop/fslogix-profile-container-configure-azure-files-active-directory.md) (07/29/2022). `now146` [Current product guidance](https://learn.microsoft.com/en-us/fslogix/how-to-configure-profile-container-azure-files-active-directory) (2026-12-10), checked 2026-12-31.
- `arch151` [Fslogix assignment behavior](https://raw.githubusercontent.com/FSLogix/FSLogix.Powershell.Rules/master/FSLogix.PowerShell.Rules/functions/Public/Get-FslAssignment.ps1) (accessed 2026-12-31). `now151` [Current product guidance](https://learn.microsoft.com/en-us/fslogix/tutorial-application-rule-sets) (2026-12-10), checked 2026-12-31.
- `arch86` [Redirection configure clipboard](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-clipboard.md) (04/29/2024). `now86` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-clipboard) (2026-12-08), checked 2026-12-31.
- `arch90` [Redirection configure printers](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-printers.md) (07/02/2024). `now90` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-printers) (2026-12-08), checked 2026-12-31.
- `arch65` [Multimedia redirection video playback calls](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/multimedia-redirection-video-playback-calls.md) (09/30/2024). `now65` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/multimedia-redirection-video-playback-calls) (2026-11-11), checked 2026-12-31.
- `arch114` [Start virtual machine connect](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/start-virtual-machine-connect.md) (10/07/2024). `now114` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/start-virtual-machine-connect) (2026-09-01), checked 2026-12-31.
- `arch87` [Redirection configure drives storage](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-drives-storage.md) (04/29/2024). `now87` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-drives-storage) (2026-12-08), checked 2026-12-31.
- `arch93` [Redirection configure usb](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-usb.md) (08/08/2024). `now93` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-usb) (2026-12-08), checked 2026-12-31.
- `arch38` [Customize rdp properties](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/customize-rdp-properties.md) (08/22/2024). `now38` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/customize-rdp-properties) (2024-08-22), checked 2026-12-31.
- `arch94` [Redirection configure webauthn](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-webauthn.md) (06/25/2024). `now94` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-webauthn) (2024-06-25), checked 2026-12-31.
- `arch95` [Redirection remote desktop protocol](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-remote-desktop-protocol.md) (08/06/2024). `now95` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-remote-desktop-protocol) (2026-09-17), checked 2026-12-31.
- `arch5` [App attach overview](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/app-attach-overview.md) (06/04/2025). `now5` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/app-attach-overview) (2026-08-26), checked 2026-12-31.
- `arch56` [Install office on wvd master image](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/install-office-on-wvd-master-image.md) (05/08/2024). `now56` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/install-office-on-wvd-master-image) (2024-05-08), checked 2026-12-31.
- `arch67` [Onedrive remoteapp](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/onedrive-remoteapp.md) (11/26/2024). `now67` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/onedrive-remoteapp) (2024-11-26), checked 2026-12-31.
- `arch70` [Preferred application group type](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/preferred-application-group-type.md) (06/07/2024). `now70` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/preferred-application-group-type) (2024-06-07), checked 2026-12-31.
- `arch118` [Teams on avd](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/teams-on-avd.md) (06/03/2025). `now118` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/teams-on-avd) (2026-06-18), checked 2026-12-31.
- `arch4` [App attach create msix image](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/app-attach-create-msix-image.md) (06/04/2024). `now4` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/app-attach-create-msix-image) (2026-04-22), checked 2026-12-31.
- `arch52` [Insights](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/insights.md) (01/17/2025). `now52` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/insights) (2025-01-17), checked 2026-12-31.
- `arch43` [Diagnostics log analytics](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/diagnostics-log-analytics.md) (05/27/2020). `now43` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/diagnostics-log-analytics) (2020-05-27), checked 2026-12-31.
- `arch12` [Autoscale create assign scaling plan](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/autoscale-create-assign-scaling-plan.md) (04/29/2025). `now12` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/autoscale-create-assign-scaling-plan) (2026-09-01), checked 2026-12-31.
- `arch104` [Session host status health checks](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/session-host-status-health-checks.md) (03/05/2024). `now104` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/session-host-status-health-checks) (2024-03-05), checked 2026-12-31.
- `arch13` [Autoscale diagnostics](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/autoscale-diagnostics.md) (11/01/2023). `now13` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/autoscale-diagnostics) (2023-11-01), checked 2026-12-31.
- `arch99` [Scheduled agent updates](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/scheduled-agent-updates.md) (07/20/2022). `now99` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/scheduled-agent-updates) (2022-07-20), checked 2026-12-31.
- `arch102` [Service architecture resilience](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/service-architecture-resilience.md) (10/19/2023). `now102` [Current product guidance](https://learn.microsoft.com/en-us/azure/virtual-desktop/service-architecture-resilience) (2026-09-30), checked 2026-12-31.
- `arch143` [Azure file share backup overview](https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/backup/azure-file-share-backup-overview.md) (02/17/2026). `now143` [Current product guidance](https://learn.microsoft.com/en-us/azure/backup/azure-file-share-backup-overview) (2026-02-17), checked 2026-12-31.

## Edition checks

```source-review
[
  {
    "kind": "exam",
    "topic": "English exam objectives and assessment conditions",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-140",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/azure-virtual-desktop-specialty/",
    "edition": "English AZ-140 from July 20, 2026",
    "checked": "2026-12-31",
    "effective": "2026-07-20",
    "outcome": "confirmed",
    "finding": "The credential and guide agree on the English revision. All four domain weights and the 100-minute proctored assessment are reflected in the practice description."
  },
  {
    "kind": "exam",
    "topic": "Scaled scoring and duration",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience",
    "edition": "English technical exam policies, December 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The exam uses a scaled 700. Treat 50 questions as a practice length and use raw results."
  },
  {
    "kind": "exam",
    "topic": "Retirement and replacement watch",
    "authority": "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/credential-retirement",
    "edition": "December 31, 2026 calendars",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Neither AZ-140 nor its specialty credential has a published retirement on either calendar."
  },
  {
    "kind": "product",
    "topic": "Host pool portal changes",
    "authority": "https://learn.microsoft.com/en-us/azure/virtual-desktop/whats-new",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/prerequisites",
    "edition": "December 2026 service update",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The rollout of a regional default through January 2027 changes the portal selection. No question assumes the initial deployment scope."
  },
  {
    "kind": "guidance",
    "topic": "Azure technical documentation licensing",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/LICENSE",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/LICENSE",
    "edition": "Azure public documentation archives and current repository",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both license files use CC BY 4.0. Retain attribution and the statement of changes with the practice material."
  },
  {
    "kind": "product",
    "topic": "Network connectivity",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/network-connectivity.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/network-connectivity",
    "edition": "01/17/2025 technical reference checked against 2025-01-17",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The reverse connect transport uses outbound HTTPS from the session host without needing an inbound TCP listener. The Agent Loader establishes a persistent secure messaging channel with the broker when a host starts. The broker identifies which session host should handle an incoming request after the gateway validates it. The gateway relays base transport data once both endpoints have connected to it."
  },
  {
    "kind": "product",
    "topic": "Rdp shortpath",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/rdp-shortpath.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/rdp-shortpath",
    "edition": "10/03/2024 technical reference checked against 2026-10-23",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "Use TURN for relay without the older geographic restriction. Current guidance also covers government environments. Shortpath can carry a relayed public UDP flow through TURN when peers cannot connect directly. The managed Shortpath listener accepts UDP on port 3390 unless configured otherwise. Blocking UDP leaves a viable TCP reverse connect path available for the desktop session. A TURN relay is selected using the location of the client device. A managed direct UDP connection using STUN avoids opening a fixed inbound listener port on the session host.",
    "conflict": "https://learn.microsoft.com/en-us/azure/virtual-desktop/rdp-shortpath"
  },
  {
    "kind": "product",
    "topic": "Private link overview",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/private-link-overview.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/private-link-overview",
    "edition": "12/08/2023 technical reference checked against 2026-02-23",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "One global workspace endpoint covers private initial discovery across the deployments. Private feed downloads require the feed subresource on each participating workspace. The number of private connection endpoints follows the number of host pools even when they share a workspace. Private initial discovery resolves through the privatelink-global.wvd.microsoft.com zone."
  },
  {
    "kind": "product",
    "topic": "Proxy server support",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/proxy-server-support.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/proxy-server-support",
    "edition": "08/08/2022 technical reference checked against 2022-08-08",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "A proxy requiring user authentication is incompatible with the operating system context of session host components. The agent can discover its proxy automatically via WPAD. SSL termination at a proxy substitutes certificates and is unsuitable for Azure Virtual Desktop components."
  },
  {
    "kind": "product",
    "topic": "Check access validate required fqdn endpoint",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/check-access-validate-required-fqdn-endpoint.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/check-access-validate-required-fqdn-endpoint",
    "edition": "11/21/2023 technical reference checked against 2023-11-21",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The agent URL tool can pass after checking specific hosts even though required wildcard rules are missing. The connection test executable needs its configuration file in the same directory. Use WVDAgentUrlTool.exe on a session host to test required service URLs."
  },
  {
    "kind": "product",
    "topic": "Required fqdn endpoint",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/required-fqdn-endpoint.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/required-fqdn-endpoint",
    "edition": "11/21/2024 technical reference checked against 2026-09-02",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "An Azure session host reaches its instance metadata service at the link-local address 169.254.169.254. Microsoft updates the set of IP prefixes represented by a service tag as the service changes."
  },
  {
    "kind": "product",
    "topic": "Connection quality monitoring",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/connection-quality-monitoring.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/connection-quality-monitoring",
    "edition": "01/05/2023 technical reference checked against 2023-01-05",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "In connection network logs the estimated round trip field measures latency in milliseconds. Use the available-bandwidth field of connection network data to estimate network capacity by connection."
  },
  {
    "kind": "product",
    "topic": "Rdp quality of service qos",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/rdp-quality-of-service-qos.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/rdp-quality-of-service-qos",
    "edition": "10/18/2021 technical reference checked against 2021-10-18",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "A policy on session hosts can mark delay-sensitive managed Shortpath traffic with DSCP for cooperating routers."
  },
  {
    "kind": "product",
    "topic": "Virtual desktop workloads",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/files/virtual-desktop-workloads.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/storage/files/virtual-desktop-workloads",
    "edition": "10/14/2026 technical reference checked against 2026-10-14",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Azure Files provisioned v2 lets a desktop team size throughput, IOPS and storage capacity separately. Native geo-redundancy is unavailable for SSD Azure file shares. Each operation above provisioned IOPS consumes a credit during credit-based bursting. Distribute containers across additional shares when a single root directory has exhausted its open handles. Metadata caching on SSD file shares can improve access to home directories in a virtual desktop deployment. In the stated one-root-handle-per-user model count simultaneous FSLogix users to size root handles. Best-effort bursting is unsuitable as a guarantee of sustained IOPS after credits are depleted. Prefer SSD Azure file shares to reduce latency when implementing FSLogix Cloud Cache. A separate ODFC container adds one open container file handle per connected user in the documented Azure Files model."
  },
  {
    "kind": "product",
    "topic": "Create fslogix profile container",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/0cb13b5522e83111ca1efbd82f4c40b54735fd3a/articles/virtual-desktop/create-fslogix-profile-container.md",
    "crossCheck": "https://learn.microsoft.com/en-us/fslogix/how-to-configure-profile-container-netapp",
    "edition": "11/05/2024 technical reference checked against 2026-01-22",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "A NetApp capacity pool supplies capacity for profile volumes within an account. Join an Active Directory connection before provisioning the NetApp SMB profile volume. Enable Continuous Availability on a NetApp SMB volume used for FSLogix containers. Use an SMB volume to present the NetApp profile store to Windows session hosts. With DeleteLocalProfileWhenVHDShouldApply enabled a matching local profile can be permanently deleted when a container should apply."
  },
  {
    "kind": "product",
    "topic": "Storage files identity assign share level permissions",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/files/storage-files-identity-assign-share-level-permissions.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-assign-share-level-permissions",
    "edition": "05/14/2026 technical reference checked against 2026-05-14",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The SMB Share Contributor data role allows file deletion without granting permission to edit access lists. A default share permission can admit authenticated AD identities that are not synchronized to Microsoft Entra ID. SMB Share Elevated Contributor adds ACL modification rights without the ACL override of Privileged Contributor. Default share-level access starts at None until configured."
  },
  {
    "kind": "product",
    "topic": "Storage files identity configure file level permissions",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/storage/files/storage-files-identity-configure-file-level-permissions.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-configure-file-level-permissions",
    "edition": "04/14/2026 technical reference checked against 2026-04-14",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "For ordinary SMB access the most restrictive of the share, folder and file permissions limits the user. A CREATOR OWNER access entry applies its permissions to the owner of the object."
  },
  {
    "kind": "product",
    "topic": "Store fslogix profile",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/store-fslogix-profile.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/store-fslogix-profile",
    "edition": "10/27/2022 technical reference checked against 2022-10-27",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Check regional availability before selecting the managed NetApp Files option because it is limited to selected regions. A Storage Spaces Direct profile backend is managed by the customer rather than delivered as a managed file service. Azure NetApp Files offers its own snapshots and backup for stored user profiles."
  },
  {
    "kind": "product",
    "topic": "Licensing",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/licensing.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/licensing",
    "edition": "01/17/2025 technical reference checked against 2025-11-07",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "Treat commercial purpose separately from whether an identity is external. Avoid superseded server licensing examples. An outside contractor performing work for the organization counts as internal use for access licensing. A vendor selling remote access to its application to paying customers can use external per-user pricing. A customer using both RemoteApps and a published desktop during the billing cycle incurs the desktops plus apps tier. The first subscription accessed in a billing period bears the single user access charge across enrolled subscriptions in the tenant. Per-user access rights alone do not license the Office applications delivered to customers. Place eligible internally licensed users in a subscription without per-user pricing to avoid duplicate charges. An enrolled external user incurs an access charge only in a billing cycle with actual use.",
    "conflict": "https://learn.microsoft.com/en-us/azure/virtual-desktop/licensing"
  },
  {
    "kind": "product",
    "topic": "Terminology",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/terminology.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/terminology",
    "edition": "10/01/2024 technical reference checked against 2024-10-01",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Choose a personal pool to provide a dedicated desktop tied to an individual worker. A deployment delivering individual RemoteApps requires a pooled host pool. Simultaneous arrivals can push a pooled host above its configured maximum session count. Use the same source image across hosts in a pool for consistency. A pooled host pool supports only one desktop application group while permitting several RemoteApp groups. Associate an application group with a workspace to make its resources visible to users."
  },
  {
    "kind": "product",
    "topic": "Prerequisites",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/prerequisites.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/prerequisites",
    "edition": "09/17/2024 technical reference checked against 2026-09-29",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Target a network round trip of less than 150 ms between the user network and the hosting region. Use a supported 64-bit Windows image on an x64 host. Neither 32-bit systems nor Arm64-based Azure VMs qualify. Session host compute can reside in a different Azure region from its host pool metadata. Azure Virtual Desktop does not support ephemeral OS disks for Azure session host VMs. An Entra-joined Windows Server host is ineligible for Intune enrollment. Disabling Windows Installer by policy interferes with desktop agent updates. Prepare the virtual network before portal creation of hosts with their pool so it appears in the selection list. An AD DS deployment requires session host network routes to domain controllers and appropriate DNS servers."
  },
  {
    "kind": "product",
    "topic": "Configure host pool load balancing",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/configure-host-pool-load-balancing.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/configure-host-pool-load-balancing",
    "edition": "03/20/2025 technical reference checked against 2025-03-20",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Breadth-first selects randomly among the less loaded half of eligible hosts rather than always choosing the lightest host. Depth-first placement concentrates sessions to reduce the number of powered hosts when demand is low. A disconnected user can return to the existing session even while its host is draining. Lowering the pool session limit does not terminate active sessions above the new cap. Depth-first load balancing requires an explicit maximum session limit. A host in drain mode is excluded for a new user without a session on it. A single pooled host pool uses only one load balancing algorithm at a time."
  },
  {
    "kind": "product",
    "topic": "Add session hosts host pool",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/add-session-hosts-host-pool.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/add-session-hosts-host-pool",
    "edition": "06/11/2025 technical reference checked against 2026-07-02",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "A registration key permits joining hosts to its particular pool for a limited time. A VM built outside the service requires both the agent and the boot loader to register as a session host. New-AzWvdRegistrationInfo issues host pool registration information with a chosen expiry. The custom configuration script URL lets the portal run PowerShell on the new host during deployment. An ARM deployment through the desktop service automatically adds the AADLoginForWindows extension for Entra join. Use the hostpool retrieve-registration-token CLI operation to read a current registration token. The Windows agent installers can register an externally provisioned host silently with msiexec. Desktop Virtualization Host Pool Contributor on the resource group can generate a registration key. Get-AzWvdHostPoolRegistrationToken retrieves an already issued key in PowerShell."
  },
  {
    "kind": "product",
    "topic": "Configure host pool personal desktop assignment type",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/configure-host-pool-personal-desktop-assignment-type.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/configure-host-pool-personal-desktop-assignment-type",
    "edition": "05/28/2025 technical reference checked against 2025-05-28",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Automatic assignment allocates a personal desktop when the entitled user first connects. Direct personal assignment needs an individual session host assignment as well as access to the pool. Assigning several personal desktops to one user within a single host pool requires direct assignment. Azure PowerShell or the portal supports personal desktop reassignment, unlike Azure CLI."
  },
  {
    "kind": "product",
    "topic": "Configure validation environment",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/configure-validation-environment.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/configure-validation-environment",
    "edition": "12/03/2024 technical reference checked against 2024-12-03",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Designating a pool for validation lets administrators observe service updates before standard pools receive them."
  },
  {
    "kind": "product",
    "topic": "Deploy azure virtual desktop",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/deploy-azure-virtual-desktop.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/deploy-azure-virtual-desktop",
    "edition": "06/11/2025 technical reference checked against 2026-10-01",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "New-AzWvdHostPool creates the host pool resource in Azure PowerShell. Grant Desktop Virtualization User on the application group for nonadministrative application access."
  },
  {
    "kind": "product",
    "topic": "Include session hosts post deployment",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/includes/include-session-hosts-post-deployment.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/add-session-hosts-host-pool",
    "edition": "04/17/2024 technical reference checked against 2026-07-02",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "For Windows Server session hosts in a CAL-based deployment, an RDS license server issues client access licenses."
  },
  {
    "kind": "product",
    "topic": "Set up golden image",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/set-up-golden-image.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/set-up-golden-image",
    "edition": "12/01/2021 technical reference checked against 2021-12-01",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Leave the Entra login flag off when deploying the golden image source VM. A final disk snapshot after customization lets the team recover its work if generalization or capture fails. Do not register the golden image machine in a host pool using the desktop agent. Remove a temporarily domain-joined image machine from its domain before generalization. Disable Unified Write Filter in the image because session hosts do not support it. Generalize the image machine with Sysprep and shut it down before portal capture. For subsequent patching create a fresh base VM from the last snapshot instead of reusing the captured machine."
  },
  {
    "kind": "product",
    "topic": "Custom image templates",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/custom-image-templates.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/custom-image-templates",
    "edition": "05/29/2024 technical reference checked against 2024-05-29",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Azure Image Builder consumes a JSON template of source, distribution, build and customization settings. Image Builder uses a user-assigned managed identity to create and distribute the custom image. The packerlogs container holds customization.log for diagnosing image customizations. Azure Compute Gallery provides managed versioning, cross-region replication and sharing for production images. After a successful build the temporary template resource group can be removed when its logs are no longer needed. The shell container in image build storage holds custom scripts."
  },
  {
    "kind": "product",
    "topic": "Create custom image templates",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/create-custom-image-templates.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/create-custom-image-templates",
    "edition": "01/24/2024 technical reference checked against 2024-01-24",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Exclude a test gallery version from latest to keep unpinned deployments from using it. Regional replication of gallery output automatically includes the custom image template region. Leaving the version field empty when configuring gallery output generates a version automatically. The build timeout must also allow time for validation and distribution after customization. Resolve dependencies between customization scripts by changing their execution order on the template. Built-in language pack installation invokes Windows Update and warrants extra build time."
  },
  {
    "kind": "product",
    "topic": "Authentication",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/authentication.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/authentication",
    "edition": "07/16/2024 technical reference checked against 2026-07-30",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "Changes to external identity support preclude old blanket exclusions. Use the regular internal user sign-in flow. Use the same user account for Microsoft Entra sign-in and Windows session authentication. An on-premises-only account must become discoverable in Microsoft Entra ID for desktop service access. Smart card use inside the session requires host drivers and smart card redirection.",
    "conflict": "https://learn.microsoft.com/en-us/azure/virtual-desktop/authentication"
  },
  {
    "kind": "product",
    "topic": "Rbac",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/rbac.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/rbac",
    "edition": "09/23/2024 technical reference checked against 2024-09-23",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "A support team limited to messaging and ending user sessions can use Desktop Virtualization User Session Operator. Desktop Virtualization Session Host Operator can change drain mode and remove registered hosts. A Workspace Contributor needs Application Group Reader access to inspect applications belonging to a related group. Application Group Contributor alone cannot grant users access to the group. A Host Pool Contributor needs additional virtual machine creation permissions such as Virtual Machine Contributor to deploy VMs. Desktop Virtualization Reader provides read-only visibility across virtual desktop resources at the assigned scope."
  },
  {
    "kind": "product",
    "topic": "Azure ad joined session hosts",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/azure-ad-joined-session-hosts.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/azure-ad-joined-session-hosts",
    "edition": "06/11/2025 technical reference checked against 2026-05-15",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "For Entra-joined VMs without a pool session host configuration, grant ordinary users Virtual Machine User Login. A local administrator on an Entra-joined session VM without session host configuration needs Virtual Machine Administrator Login. A VM login assignment scoped to the resource group can cover every pool VM in that dedicated group. Assign access to application groups through user groups where possible to simplify changing memberships."
  },
  {
    "kind": "product",
    "topic": "Configure single sign on",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/configure-single-sign-on.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/configure-single-sign-on",
    "edition": "09/17/2024 technical reference checked against 2026-06-24",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "Windows Cloud Login is the current target for trusted devices. Do not require the older second service principal. For Entra SSO to hybrid-joined hosts create a Kerberos server object for domain controller authentication. Set enablerdsaadauth to 1 when configuring the host pool property for Entra SSO. Trust a device group containing the session hosts to suppress the SSO consent dialog. With Entra SSO the default response to locking the remote session is to disconnect it. Reconnecting after a lock supports passwordless options such as FIDO2 that the remote lock screen does not. Entra-joined session hosts accessing on-premises SMB resources via SSO in an AD environment need a Kerberos server object.",
    "conflict": "https://learn.microsoft.com/en-us/azure/virtual-desktop/configure-single-sign-on"
  },
  {
    "kind": "product",
    "topic": "Set up mfa",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/set-up-mfa.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/set-up-mfa",
    "edition": "04/02/2025 technical reference checked against 2026-07-28",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Azure Virtual Desktop Conditional Access target covers subscription and gateway authentication. Browser is the Conditional Access client selection for the web client. The Azure Virtual Desktop Azure Resource Manager Provider retrieves feeds and should be excluded from MFA targeting. Conditional Access session lifetime policies control how frequently a user must reauthenticate."
  },
  {
    "kind": "product",
    "topic": "Security recommendations",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/security-recommendations.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/security-recommendations",
    "edition": "12/11/2024 technical reference checked against 2026-10-19",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Defender for Cloud can assess compliance with common frameworks such as PCI. Use application control on hosts to restrict execution because publishing only selected RemoteApps does not enforce an allowlist. Trusted launch addresses boot integrity by verifying startup components such as boot loaders. Add endpoint detection and response capability for investigation and response beyond traditional antivirus. When direct administrative access is necessary use just-in-time access to limit its exposure window. Confidential VMs encrypt the virtual desktop in memory while data is in use. Include the base image in the patch cycle to avoid reintroducing fixed vulnerabilities with fresh hosts. Azure Firewall filtering of session host internet traffic must preserve required service destinations. Avoid placing workers from competing organizations on the same multi-session environment. Secure Score prioritizes recommended security improvements for administrators. Apply antivirus protection to all session hosts even in a pooled deployment. Use separate personal session hosts for users who must have administrative privileges in their desktop. An idle screen lock with authentication preserves the session while protecting the unattended desktop. Endpoint device security remains the customer's or partner's responsibility under the service model. Apply least privilege through access control lists for user access to local and remote files."
  },
  {
    "kind": "product",
    "topic": "Screen capture protection",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/screen-capture-protection.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/screen-capture-protection",
    "edition": "06/06/2025 technical reference checked against 2026-09-29",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Choose capture blocking on both client and server to cover capture utilities running inside the remote machine."
  },
  {
    "kind": "product",
    "topic": "Watermarking",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/watermarking.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/watermarking",
    "edition": "10/08/2024 technical reference checked against 2024-10-08",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Device ID watermarking requires a personal host pool and Entra-joined or hybrid-joined hosts. Investigate a watermark connection identifier by matching the CorrelationId field in Log Analytics. Adjust the QR bitmap opacity when watermark transparency needs to change without altering the spacing."
  },
  {
    "kind": "product",
    "topic": "Fslogix profile containers",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/fslogix-profile-containers.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/fslogix-profile-containers",
    "edition": "08/22/2024 technical reference checked against 2024-08-22",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "At sign-in the full user profile attaches dynamically as a virtual hard disk and appears local to Windows. OneDrive in a nonpersistent Azure desktop environment needs FSLogix profile containers for support. For a single-region profile deployment place the Azure Files account in the region hosting the session VMs. Profile containers address performance obstacles to using Outlook in cached Exchange mode. An FSLogix user profile can be extended to include additional folders. Separating a remote profile from the operating system allows user data to persist independently of VM replacement."
  },
  {
    "kind": "product",
    "topic": "Fslogix profile container configure azure files active directory",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/0cb13b5522e83111ca1efbd82f4c40b54735fd3a/articles/virtual-desktop/fslogix-profile-container-configure-azure-files-active-directory.md",
    "crossCheck": "https://learn.microsoft.com/en-us/fslogix/how-to-configure-profile-container-azure-files-active-directory",
    "edition": "07/29/2022 technical reference checked against 2026-12-10",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "For ordinary SMB profile containers the VHDLocations multi-string identifies the UNC share. A previously established local profile can mask the effect of a new container setup when testing with an existing account. Group Policy Preferences can apply the required profile registry entries across the host fleet. A profiles Enabled DWORD set to 1 activates profile containers on a configured host. Confirm that a new user's profile directory was actually created on the configured share after sign-in. Configure directory permissions so a user can create a profile without accessing profiles belonging to colleagues. A domain-joined Azure Files profile backend needs its domain password refreshed before enforced expiry to preserve access. The machine-wide Profiles registry path under HKLM controls host configuration for profile containers. Install or update FSLogix Apps with FSLogixAppsSetup.exe on hosts lacking the profile software."
  },
  {
    "kind": "product",
    "topic": "Fslogix assignment behavior",
    "authority": "https://learn.microsoft.com/en-us/fslogix/tutorial-application-rule-sets",
    "crossCheck": "https://raw.githubusercontent.com/FSLogix/FSLogix.Powershell.Rules/master/FSLogix.PowerShell.Rules/functions/Public/Get-FslAssignment.ps1",
    "edition": "accessed 2026-12-31 technical reference checked against 2026-12-10",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "To change which security group receives an existing application hiding rule set adjust its assignment."
  },
  {
    "kind": "product",
    "topic": "Redirection configure clipboard",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-clipboard.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-clipboard",
    "edition": "04/29/2024 technical reference checked against 2026-12-08",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "A host policy blocking clipboard redirection wins over a pool setting that permits it."
  },
  {
    "kind": "product",
    "topic": "Redirection configure printers",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-printers.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-printers",
    "edition": "07/02/2024 technical reference checked against 2026-12-08",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "For redirected printers using Easy Print install the device-specific driver on the local machine. High-level printer redirection allows concurrent local and remote use of the printer. Universal Print is an alternative to redirecting client printers into remote desktops. Checking the Easy Print driver on a session printer helps identify a redirected device."
  },
  {
    "kind": "product",
    "topic": "Multimedia redirection video playback calls",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/multimedia-redirection-video-playback-calls.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/multimedia-redirection-video-playback-calls",
    "edition": "09/30/2024 technical reference checked against 2026-11-11",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "In browser video redirection the remote browser retrieves the content and the client processes the stream. Redirection of supported WebRTC calls connects the local device to the telephony service. Multimedia redirection requires a supported browser extension as well as the redirection service. Manage multimedia redirection extensions centrally through browser policy rather than requiring each user to enable them."
  },
  {
    "kind": "product",
    "topic": "Start virtual machine connect",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/start-virtual-machine-connect.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/start-virtual-machine-connect",
    "edition": "10/07/2024 technical reference checked against 2026-09-01",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "Earlier instructions overstated subscription scoping. The current correction allows a suitable narrower scope. Use only the role name for a specified service principal. A personal pool can power up a VM already assigned or assignable to the connecting user. In a pooled configuration Start VM on Connect waits until the first host reaches its session limit before powering on more. When using the service principal for Start VM on Connect assign Desktop Virtualization Power On Contributor.",
    "conflict": "https://learn.microsoft.com/en-us/azure/virtual-desktop/start-virtual-machine-connect"
  },
  {
    "kind": "product",
    "topic": "Redirection configure drives storage",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-drives-storage.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-drives-storage",
    "edition": "04/29/2024 technical reference checked against 2026-12-08",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Disabling drive redirection through Group Policy also blocks file transfers using the clipboard."
  },
  {
    "kind": "product",
    "topic": "Redirection configure usb",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-usb.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-usb",
    "edition": "08/08/2024 technical reference checked against 2026-12-08",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Low-level USB redirection is designed for network latency below 20 milliseconds."
  },
  {
    "kind": "product",
    "topic": "Customize rdp properties",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/customize-rdp-properties.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/customize-rdp-properties",
    "edition": "08/22/2024 technical reference checked against 2024-08-22",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Separate host pool custom connection properties with semicolons. To preserve existing custom properties read and combine them with the additions before updating the pool. Update-AzWvdHostPool accepts the combined connection settings through CustomRdpProperty."
  },
  {
    "kind": "product",
    "topic": "Redirection configure webauthn",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-configure-webauthn.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-configure-webauthn",
    "edition": "06/25/2024 technical reference checked against 2024-06-25",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "WebAuthn redirection sends authentication requests from the remote session to the local device."
  },
  {
    "kind": "product",
    "topic": "Redirection remote desktop protocol",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/redirection-remote-desktop-protocol.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/redirection-remote-desktop-protocol",
    "edition": "08/06/2024 technical reference checked against 2026-09-17",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Prefer high-level device redirection when the peripheral supports it for the best performance and experience."
  },
  {
    "kind": "product",
    "topic": "App attach overview",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/app-attach-overview.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/app-attach-overview",
    "edition": "06/04/2025 technical reference checked against 2026-08-26",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "The VHDX mount uses the machine context. Storage sizing guidance warns of additional handles, so ignore the simplified fixed count. On-demand registration defers full registration until the user starts an attached application. Copy a complete CimFS image because the cim metadata file depends on companion files. Store App Attach images on an SMB share reachable from the session hosts. The code signing certificate chain for an attached MSIX package must be trusted by the session hosts. VHDX App Attach images mount in the session host computer context rather than separately as each user. Log on blocking completes registration of all assigned attached apps at sign-in and can delay entry. Dynamic attachment makes a packaged application available to a session without baking it into the base image.",
    "conflict": "https://learn.microsoft.com/en-us/azure/virtual-desktop/app-attach-overview"
  },
  {
    "kind": "product",
    "topic": "Install office on wvd master image",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/install-office-on-wvd-master-image.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/install-office-on-wvd-master-image",
    "edition": "05/08/2024 technical reference checked against 2024-05-08",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use shared computer activation for Microsoft 365 Apps for enterprise on machines used by multiple workers."
  },
  {
    "kind": "product",
    "topic": "Onedrive remoteapp",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/onedrive-remoteapp.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/onedrive-remoteapp",
    "edition": "11/26/2024 technical reference checked against 2024-11-26",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Starting OneDrive alongside RemoteApp requires enhanced shell policy and the startup registry value. After the last RemoteApp closes OneDrive normally exits within minutes unless its Action Center is open. Deploy the OneDrive sync client per machine for RemoteApp integration. Silent OneDrive account configuration works for Entra-joined session hosts."
  },
  {
    "kind": "product",
    "topic": "Preferred application group type",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/preferred-application-group-type.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/preferred-application-group-type",
    "edition": "06/07/2024 technical reference checked against 2024-06-07",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "A user assigned several RemoteApp groups in the same pool gets their combined applications. For users assigned both resource types in the same pool the preferred type determines what appears in the feed. The portal creates a desktop group for a new pool even if RemoteApp is the preferred type."
  },
  {
    "kind": "product",
    "topic": "Teams on avd",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/teams-on-avd.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/teams-on-avd",
    "edition": "06/03/2025 technical reference checked against 2026-06-18",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "Use current Teams only. The updated notice ends classic Teams availability in VDI on April 1, 2027. Install Teams per machine on pooled session hosts. For a deployment using the WebRTC Redirector Service for Teams optimization, install it on every session host.",
    "conflict": "https://learn.microsoft.com/en-us/azure/virtual-desktop/teams-on-avd"
  },
  {
    "kind": "product",
    "topic": "App attach create msix image",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/app-attach-create-msix-image.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/app-attach-create-msix-image",
    "edition": "06/04/2024 technical reference checked against 2026-04-22",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "MSIXMGR converts a packaged MSIX application to an image for App Attach."
  },
  {
    "kind": "product",
    "topic": "Insights",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/insights.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/insights",
    "edition": "01/17/2025 technical reference checked against 2025-01-17",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Install Azure Monitor Agent on session hosts to collect their telemetry for Insights. A data collection rule defines which host telemetry to collect. A Desktop Virtualization Reader also needs Log Analytics read access to view the backing Insights data. Use the Insights configuration workbook to check the monitoring environment after setup. Use a dedicated Log Analytics workspace for Insights to keep unrelated host performance data separate."
  },
  {
    "kind": "product",
    "topic": "Diagnostics log analytics",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/diagnostics-log-analytics.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/diagnostics-log-analytics",
    "edition": "05/27/2020 technical reference checked against 2020-05-27",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Count Connected events to measure successful VM connections instead of user launch attempts. Management activities reveal the success of attempts to modify desktop service objects through PowerShell. The Completed state records disconnection of the session by the user or server. Diagnostic categories vary according to the type of desktop resource being configured."
  },
  {
    "kind": "product",
    "topic": "Autoscale create assign scaling plan",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/autoscale-create-assign-scaling-plan.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/autoscale-create-assign-scaling-plan",
    "edition": "04/29/2025 technical reference checked against 2026-09-01",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Round a fractional result up to determine the minimum number of hosts kept on during ramp-up. Tag a host with the plan exclusion tag so autoscaling does not override drain mode during maintenance. A pooled schedule inherits its peak hours capacity threshold from ramp-up. Compute used capacity against the total session slots of powered hosts when assessing the pooled scaling threshold. A pooled scale-in must leave used capacity at or below the phase threshold. When ramp-down forces sign-out it targets a host with the fewest combined active and disconnected sessions."
  },
  {
    "kind": "product",
    "topic": "Session host status health checks",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/session-host-status-health-checks.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/session-host-status-health-checks",
    "edition": "03/05/2024 technical reference checked against 2024-03-05",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Inspect the side-by-side stack listener check to verify readiness to receive connections. The domain trust check assesses trust that can affect authentication on an AD DS joined host, distinct from the membership check. A failed fatal health check can leave a running host in the unavailable state."
  },
  {
    "kind": "product",
    "topic": "Autoscale diagnostics",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/autoscale-diagnostics.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/autoscale-diagnostics",
    "edition": "11/01/2023 technical reference checked against 2023-11-01",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the Autoscale diagnostic data integrated with Insights to examine pooled scaling behavior."
  },
  {
    "kind": "product",
    "topic": "Scheduled agent updates",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/scheduled-agent-updates.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/scheduled-agent-updates",
    "edition": "07/20/2022 technical reference checked against 2022-07-20",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Keep session hosts powered on during agent maintenance or their component updates will fail. Use host local time to keep the same wall-clock maintenance time on hosts in different time zones. A scheduled agent maintenance window lasts two hours to allow all three components to update. Scheduled Agent Updates covers the desktop agent, side-by-side stack and Geneva monitoring agent. A second maintenance window is allowed but optional when scheduling agent updates. Log Analytics can report available updates or failures for desktop agent components."
  },
  {
    "kind": "product",
    "topic": "Service architecture resilience",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/service-architecture-resilience.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/virtual-desktop/service-architecture-resilience",
    "edition": "10/19/2023 technical reference checked against 2026-09-30",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Regional gateway service failure causes traffic to move to a nearby available instance for new connections. Use Azure Site Recovery to replicate session hosts to another region for disaster recovery. During geographic database failover new connections can briefly fail while existing connections continue. Distribute session hosts across availability zones within one region to isolate them from localized datacenter outages. Azure Front Door routes the gateway service while Traffic Manager routes the web service."
  },
  {
    "kind": "product",
    "topic": "Azure file share backup overview",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/main/articles/backup/azure-file-share-backup-overview.md",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/backup/azure-file-share-backup-overview",
    "edition": "02/17/2026 technical reference checked against 2026-02-17",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Vault-Standard tier transfers changed Azure Files data blocks to a vault after the snapshot. A source share snapshot can restore a single lost file without rolling back the whole profile share. If a vaulted recovery point loses its corresponding snapshot the vault supports a full share restore to an alternate location."
  }
]
```
