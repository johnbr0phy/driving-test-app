# FortiManager Administrator primary sources

Every question will be original, written from product documentation. No sample, past, leaked or commercial questions are used.

## Outline and format

- Fortinet Training Institute, NSE 6 FortiManager Administrator, https://training.fortinet.com/local/staticpage/view.php?page=fortimanager_administrator_exam, fetched 2026-11-28. Current available exam: FortiManager 7.6.1 and FortiOS 7.6; 30-40 questions, 70 minutes, English/Japanese, pass/fail. Five domain ranges recorded in spec.json. The current page supersedes the older FCP 35-question PDF. No numeric passing cutoff is published.
- Fortinet Training Institute, NSE 6 in Secure Networking, https://training.fortinet.com/local/staticpage/view.php?page=nse_6_secure_networking, fetched 2026-11-28. Current track includes this exam; multiple choice and drag-and-drop, no partial credit or deduction for incorrect answers. Certification additionally requires active NSE 4; this practice covers the FortiManager exam only.
- Fortinet Training Institute, NSE Exam Release Notices, https://helpdesk.training.fortinet.com/support/solutions/articles/73000659982-nse-exam-release-notices-new-and-discontinued-exams, fetched 2026-11-28 (modified 2026-11-19). NSE 6 FortiManager 7.6 replaced the NSE 5 exam on 2026-07-15. No subsequent FortiManager version is listed. FortiOS 8.0's separate exam release does not change this product pin.

## Product documentation

- Fortinet, FortiManager 7.6.1 Administration Guide, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide, fetched 2026-11-28. Pinned product manual; exact topic URLs and locators will accompany every tested fact in fact-map.json and the source rows.

## Practice model and limits

200 original items: two disjoint 40-item tests in 70 minutes and 120 additional drill-only items. Six disjoint drills and two tests provide eight steps. Only Test 2 is held out. Per test: Administration 7, Device manager 9, Policy and objects 10, Advanced 5, Troubleshooting 9. These allocations lie within all five published ranges. Policy and objects splits into separate policy and object drill domains.

180 single-choice items and 20 tap-based matching matrices are planned. Each test has 36 single-choice and four matrices. This is an editorial practice mix, not a claim about the real exam's distribution or exact interface. All-or-nothing scoring per item; 70% is an editable study goal, not the unpublished official pass cutoff. The bank will not assert fees, actual vendor question wording, unavailable training text, or hands-on lab equivalence. Premium is the standard global USD 9.99 purchase; reuse existing Security+ tiger artwork.

## Pilot product facts

- FortiManager 7.6.1 Administration Guide: ADOM modes, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/77952/adom-modes, fetched 2026-11-28. Locators and exact tested facts are recorded with each editable source row.
- FortiManager 7.6.1 Administration Guide: Viewing configuration revision history, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/871900/viewing-configuration-revision-history, fetched 2026-11-28. Locators and exact tested facts are recorded with each editable source row.
- FortiManager 7.6.1 Administration Guide: Workflow mode, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/424502/workflow-mode, fetched 2026-11-28. Locators and exact tested facts are recorded with each editable source row.
- FortiManager 7.6.1 Administration Guide: Normalized interfaces, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/36781/normalized-interfaces, fetched 2026-11-28. Locators and exact tested facts are recorded with each editable source row.
- FortiManager 7.6.1 Administration Guide: Synchronizing the FortiManager configuration and HA heartbeat, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/248695/synchronizing-the-fortimanager-configuration-and-ha-heartbeat, fetched 2026-11-28. Locators and exact tested facts are recorded with each editable source row.
- FortiManager 7.6.1 Administration Guide: Comparing different configuration files, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/154827/comparing-different-configuration-files, fetched 2026-11-28. Locators and exact tested facts are recorded with each editable source row.
- FortiManager 7.6.1 Administration Guide: Importing policies and objects, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/337348/importing-policies-and-objects, fetched 2026-11-28. Locators and exact tested facts are recorded with each editable source row.
- FortiManager 7.6.1 Administration Guide: Administrator profiles, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/958144/administrator-profiles, fetched 2026-11-28. Locators and exact tested facts are recorded with each editable source row.
- FortiManager 7.6.1 Administration Guide: Viewing configuration status, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/804314/viewing-configuration-status, fetched 2026-11-28. Locators and exact tested facts are recorded with each editable source row.

- FortiManager 7.6.1 Administration Guide, Permissions, https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/392019/permissions, fetched 2026-11-28. Detailed profile permission table. It conflicts with the broad Package_User summary on the administrator-profiles page: device configurations, provisioning templates and other named privileges are writable. Use the detailed setting-level table; never assert all other device privileges are read-only.
- FortiManager 7.6.1 CLI Reference, debug, https://docs.fortinet.com/document/fortimanager/7.6.1/cli-reference/576677/debug, fetched 2026-11-28. Application debug selectors and their documented roles.

## Full bank item-source ledger

All 200 items are original. Each editable source row records the exact tested fact and locator. The following primary pages were read for this build; fetched 2026-11-28. Multi-source matrices retain each row's additional URL and locator in `fact-map.json`. The 7.6 FGFM protocol guide is published under version 7.6.0 and is labelled as such; the administration topics are pinned to 7.6.1.

- https://docs.fortinet.com/document/fortimanager/7.6.0/fortigate-fortimanager-communications-protocol-guide/141304/fgfm-recovery-logic (fetched 2026-11-28): FMGA-TRB-043.
- https://docs.fortinet.com/document/fortimanager/7.6.0/fortigate-fortimanager-communications-protocol-guide/328789/fortigate-to-fortimanager-authentication (fetched 2026-11-28): FMGA-TRB-013, FMGA-TRB-014.
- https://docs.fortinet.com/document/fortimanager/7.6.0/fortigate-fortimanager-communications-protocol-guide/579138/keep-alive-messages (fetched 2026-11-28): FMGA-TRB-011, FMGA-TRB-012.
- https://docs.fortinet.com/document/fortimanager/7.6.0/fortigate-fortimanager-communications-protocol-guide/621612/protocol-components (fetched 2026-11-28): FMGA-TRB-010.
- https://docs.fortinet.com/document/fortimanager/7.6.0/fortigate-fortimanager-communications-protocol-guide/673377/making-changes-to-the-fortigate-management-ip-address (fetched 2026-11-28): FMGA-TRB-019.
- https://docs.fortinet.com/document/fortimanager/7.6.0/fortigate-fortimanager-communications-protocol-guide/810568/protocol-operation-on-fortimanager (fetched 2026-11-28): FMGA-TRB-015, FMGA-TRB-016, FMGA-TRB-017.
- https://docs.fortinet.com/document/fortimanager/7.6.0/fortigate-fortimanager-communications-protocol-guide/971952/scenario-5-both-devices-behind-nat (fetched 2026-11-28): FMGA-TRB-018.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/108680/adding-ssid-per-device-mapping (fetched 2026-11-28): FMGA-OBJ-023.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/112240/backing-up-the-system (fetched 2026-11-28): FMGA-ADM-024, FMGA-ADM-025, FMGA-ADM-026.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/123719/using-the-process-monitor (fetched 2026-11-28): FMGA-TRB-007.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/143484/managing-device-groups (fetched 2026-11-28): FMGA-DEV-014, FMGA-DEV-015.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/153046/installing-policy-packages-and-device-settings (fetched 2026-11-28): FMGA-OBJ-010.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/154827/comparing-different-configuration-files (fetched 2026-11-28): FMGA-PILOT-007.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/164838/configuring-normalized-interface-per-platform-mapping-rules (fetched 2026-11-28): FMGA-OBJ-002, FMGA-OBJ-008.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/180515/managing-objects-and-dynamic-objects (fetched 2026-11-28): FMGA-OBJ-018.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/186508/trusted-hosts (fetched 2026-11-28): FMGA-ADM-020, FMGA-ADM-027.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/203839/edit-an-object (fetched 2026-11-28): FMGA-OBJ-016, FMGA-OBJ-017.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/208717/enabling-and-disabling-the-adom-feature (fetched 2026-11-28): FMGA-ADM-004, FMGA-ADM-005.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/219334/add-a-script (fetched 2026-11-28): FMGA-DEV-038.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/228363/override-administrator-attributes-from-profiles (fetched 2026-11-28): FMGA-ADM-019.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/233367/perform-a-policy-consistency-check (fetched 2026-11-28): FMGA-OBJ-015, FMGA-OBJ-019.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/233813/workspace (fetched 2026-11-28): FMGA-POL-012.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/238730/global-database-version (fetched 2026-11-28): FMGA-ADV-011, FMGA-ADV-012.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/248695/synchronizing-the-fortimanager-configuration-and-ha-heartbeat (fetched 2026-11-28): FMGA-ADV-005, FMGA-PILOT-006.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/261636/find-and-merge-duplicate-objects (fetched 2026-11-28): FMGA-OBJ-007.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/264110/default-device-type-adoms (fetched 2026-11-28): FMGA-ADM-002.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/265384/firmware-images (fetched 2026-11-28): FMGA-ADV-021, FMGA-ADV-022.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/267078/per-device-and-per-platform-dynamic-mapping (fetched 2026-11-28): FMGA-OBJ-001, FMGA-OBJ-022.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/271400/installing-objects (fetched 2026-11-28): FMGA-OBJ-022.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/275511/appending-a-policy-block-to-a-policy-package (fetched 2026-11-28): FMGA-POL-004, FMGA-POL-005.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/27611/using-the-object-selector (fetched 2026-11-28): FMGA-OBJ-012.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/277097/import-model-devices-from-a-csv-file (fetched 2026-11-28): FMGA-DEV-041.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/296482/configuring-devices-to-use-the-built-in-fds (fetched 2026-11-28): FMGA-ADV-015, FMGA-ADV-016.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/302496/workspace-mode (fetched 2026-11-28): FMGA-POL-013.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/322714/remove-an-object (fetched 2026-11-28): FMGA-OBJ-022.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/334482/adding-a-fortigate-ha-cluster (fetched 2026-11-28): FMGA-DEV-023, FMGA-DEV-024, FMGA-DEV-025, FMGA-DEV-026, FMGA-DEV-028.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/337348/importing-policies-and-objects (fetched 2026-11-28): FMGA-OBJ-005, FMGA-OBJ-006, FMGA-OBJ-011, FMGA-OBJ-014, FMGA-PILOT-008.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/354799/import-a-script (fetched 2026-11-28): FMGA-TRB-022.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/357486/locking-an-adom (fetched 2026-11-28): FMGA-POL-014, FMGA-POL-015.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/360034/creating-firmware-templates (fetched 2026-11-28): FMGA-DEV-040.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/36781/normalized-interfaces (fetched 2026-11-28): FMGA-PILOT-005.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/379799/deleting-adoms (fetched 2026-11-28): FMGA-ADM-013, FMGA-ADM-014.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/387482/install-and-unlock-setting-for-workspace-mode (fetched 2026-11-28): FMGA-POL-018.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/392019/permissions (fetched 2026-11-28): FMGA-PILOT-009.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/398671/adding-online-devices-using-discover-mode (fetched 2026-11-28): FMGA-DEV-001, FMGA-DEV-002, FMGA-TRB-028.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/418188/installing-vm-licenses-on-managed-devices (fetched 2026-11-28): FMGA-DEV-030, FMGA-DEV-031, FMGA-DEV-032.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/424502/workflow-mode (fetched 2026-11-28): FMGA-PILOT-004, FMGA-POL-019, FMGA-POL-020, FMGA-POL-021, FMGA-POL-022, FMGA-POL-023, FMGA-POL-024.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/424836/adom-versions (fetched 2026-11-28): FMGA-ADM-030, FMGA-ADM-031.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/453870/appendix-c-re-establishing-the-fgfm-tunnel-after-vm-license-migration (fetched 2026-11-28): FMGA-TRB-005.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/470303/indirect-device-database-editing (fetched 2026-11-28): FMGA-TRB-002.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/478643/adom-level-metadata-variables (fetched 2026-11-28): FMGA-OBJ-003, FMGA-OBJ-004, FMGA-OBJ-019.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/503484/upgrading-an-adom (fetched 2026-11-28): FMGA-ADM-015.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/512274/device-groups (fetched 2026-11-28): FMGA-DEV-016.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/53760/assign-a-global-policy-package (fetched 2026-11-28): FMGA-ADV-010.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/54616/adom-revisions (fetched 2026-11-28): FMGA-POL-007, FMGA-POL-008, FMGA-POL-009, FMGA-POL-010, FMGA-POL-011.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/549422/certificate-templates (fetched 2026-11-28): FMGA-DEV-042.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/55038/using-device-blueprints-for-model-devices (fetched 2026-11-28): FMGA-DEV-010, FMGA-DEV-012.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/551924/adding-custom-device-groups (fetched 2026-11-28): FMGA-DEV-013.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/568591/high-availability (fetched 2026-11-28): FMGA-ADV-001, FMGA-ADV-002, FMGA-ADV-003, FMGA-ADV-004.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/597602/export-a-policy-package (fetched 2026-11-28): FMGA-OBJ-019.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/60090/direct-device-database-editing (fetched 2026-11-28): FMGA-TRB-003.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/601905/global-policy-packages (fetched 2026-11-28): FMGA-ADV-008, FMGA-ADV-009.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/605904/creating-an-ipv6-address-template (fetched 2026-11-28): FMGA-OBJ-021.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/615344/adding-offline-model-devices (fetched 2026-11-28): FMGA-DEV-003, FMGA-DEV-004, FMGA-DEV-005, FMGA-DEV-006, FMGA-DEV-007, FMGA-DEV-008, FMGA-DEV-009, FMGA-DEV-011, FMGA-DEV-043, FMGA-TRB-029.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/625548/system-resources-widget (fetched 2026-11-28): FMGA-TRB-008, FMGA-TRB-009.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/627020/policy-package-installation-targets (fetched 2026-11-28): FMGA-POL-006.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/644092/firmware-upgrades-prevented-for-fortigate-ha-clusters-in-mvc-mode (fetched 2026-11-28): FMGA-TRB-004.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/646724/vip-mapping (fetched 2026-11-28): FMGA-OBJ-020.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/648645/managing-policy-packages (fetched 2026-11-28): FMGA-POL-001.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/66530/adom-device-modes (fetched 2026-11-28): FMGA-ADM-006, FMGA-ADM-007, FMGA-ADM-008.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/667061/creating-adoms (fetched 2026-11-28): FMGA-ADM-009, FMGA-ADM-010.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/675151/creating-administrator-profiles (fetched 2026-11-28): FMGA-ADM-016, FMGA-ADM-017, FMGA-ADM-018.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/680244/sequence-of-operations-for-installation-to-managed-devices (fetched 2026-11-28): FMGA-DEV-019.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/683059/validate-script-syntax (fetched 2026-11-28): FMGA-DEV-037.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/685996/view-licensing-status (fetched 2026-11-28): FMGA-ADV-023, FMGA-ADV-024.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/691604/cli-script-group (fetched 2026-11-28): FMGA-DEV-035.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/707240/workspace-mode-for-restricted-administrators (fetched 2026-11-28): FMGA-POL-017.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/717578/assigning-administrators-to-an-adom (fetched 2026-11-28): FMGA-ADM-011, FMGA-ADM-012.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/71780/cli-scripts (fetched 2026-11-28): FMGA-TRB-023, FMGA-TRB-024, FMGA-TRB-025, FMGA-TRB-034.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/718923/root-adom (fetched 2026-11-28): FMGA-ADM-001.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/759109/cli-templates (fetched 2026-11-28): FMGA-TRB-039.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/760182/previewing-interface-actions (fetched 2026-11-28): FMGA-TRB-030.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/77952/adom-modes (fetched 2026-11-28): FMGA-PILOT-001.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/78362/edit-a-policy-package-or-folder (fetched 2026-11-28): FMGA-POL-003.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/796308/restoring-the-configuration (fetched 2026-11-28): FMGA-ADM-028, FMGA-ADM-029.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/800686/configuring-ha-options (fetched 2026-11-28): FMGA-ADV-006, FMGA-ADV-007.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/80387/configuring-normalized-interface-per-device-mapping-rules (fetched 2026-11-28): FMGA-OBJ-009.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/804314/viewing-configuration-status (fetched 2026-11-28): FMGA-TRB-001, FMGA-TRB-040.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/812355/configuring-model-ha-cluster-members (fetched 2026-11-28): FMGA-DEV-027, FMGA-DEV-029.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/824556/adding-online-devices-using-discover-mode-and-legacy-login (fetched 2026-11-28): FMGA-TRB-027.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/830340/find-and-replace-objects (fetched 2026-11-28): FMGA-OBJ-013.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/858351/creating-administrators (fetched 2026-11-28): FMGA-ADM-021, FMGA-ADM-022, FMGA-ADM-023, FMGA-ADM-032, FMGA-ADM-033.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/865993/accessing-public-fortiguard-web-and-email-filter-servers (fetched 2026-11-28): FMGA-ADV-020.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/871900/viewing-configuration-revision-history (fetched 2026-11-28): FMGA-PILOT-002, FMGA-PILOT-003.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/881037/locking-a-policy-package (fetched 2026-11-28): FMGA-POL-016.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/889421/fortiguard (fetched 2026-11-28): FMGA-ADV-013, FMGA-ADV-014.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/896769/viewing-the-cli-preview-for-provisioning-templates (fetched 2026-11-28): FMGA-DEV-021, FMGA-DEV-022.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/910004/schedule-a-script (fetched 2026-11-28): FMGA-DEV-036.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/91209/create-new-policy-packages (fetched 2026-11-28): FMGA-POL-002.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/978091/enabling-push-updates (fetched 2026-11-28): FMGA-ADV-017, FMGA-ADV-018, FMGA-ADV-019.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/982694/cli-template-groups (fetched 2026-11-28): FMGA-DEV-020.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/984179/assigning-cli-templates-to-managed-devices (fetched 2026-11-28): FMGA-TRB-026.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/990788/scripts (fetched 2026-11-28): FMGA-DEV-033, FMGA-DEV-034, FMGA-TRB-020, FMGA-TRB-021.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/992405/system-templates (fetched 2026-11-28): FMGA-DEV-017, FMGA-DEV-018, FMGA-DEV-039.
- https://docs.fortinet.com/document/fortimanager/7.6.1/administration-guide/993790/administrative-domains-adoms (fetched 2026-11-28): FMGA-ADM-003.
- https://docs.fortinet.com/document/fortimanager/7.6.1/cli-reference/576677/debug (fetched 2026-11-28): FMGA-PILOT-010, FMGA-TRB-035, FMGA-TRB-036, FMGA-TRB-037, FMGA-TRB-038, FMGA-TRB-041.
- https://docs.fortinet.com/document/fortimanager/7.6.1/cli-reference/784395/dm (fetched 2026-11-28): FMGA-TRB-031, FMGA-TRB-032, FMGA-TRB-033, FMGA-TRB-042.
- https://docs.fortinet.com/document/fortimanager/7.6.1/cli-reference/861511/fgfm (fetched 2026-11-28): FMGA-TRB-006.
