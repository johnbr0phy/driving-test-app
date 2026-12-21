# AWS Certified CloudOps Engineer - Associate (SOA-C03) sources

All 200 questions are original, written by Tigertest from the public AWS SOA-C03 exam guide and AWS product documentation. No item is copied or reworded from AWS sample questions, the AWS Skill Builder official practice question set or practice exam, any prep provider, forum or other question bank. The certification was renamed from AWS Certified SysOps Administrator - Associate; the exam code stays SOA. Each question's key traces to a source tag below (keysources.json maps question IDs to tags).

## Outline
- [GUIDE] **AWS Certified CloudOps Engineer - Associate (SOA-C03) Exam Guide** (PDF, AWS documentation), https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.pdf, fetched 2026-12-04. Response types: multiple choice (one of four) and multiple response (two or more of five or more). 50 scored and 15 unscored questions; unanswered counts as wrong, no penalty for guessing. Scaled score 100 to 1,000, minimum 720, compensatory. Domains: 1 Monitoring, Logging, Analysis, Remediation, and Performance Optimization 22%; 2 Reliability and Business Continuity 22%; 3 Deployment, Provisioning, and Automation 22%; 4 Security and Compliance 16%; 5 Networking and Content Delivery 18%. Task statements 1.1 to 5.3 and their skills, in-scope and out-of-scope services, out-of-scope job tasks (designing architectures, CI/CD pipelines and hybrid networks, developing software, defining governance requirements, ransomware strategy, capacity planning, TCO and billing).
- [REV] **SOA-C03 revisions page**, https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/soa-03-revisions.html, fetched 2026-12-04. Guide versions 1.0 (2025-09-30), 1.1 (2026-06-01), 1.2 (2026-10-29); revisions are published at least a month before they take effect.

## Format and status
- [CERT] **AWS Certified CloudOps Engineer - Associate** certification page, https://aws.amazon.com/certification/certified-cloudops-engineer-associate, fetched 2026-12-03. SOA-C03; 65 questions, multiple choice or multiple response; 130 minutes; Pearson VUE test center or online proctored; English, Japanese, Korean and Simplified Chinese (Korean and Simplified Chinese retire after 2026-11-19); valid 3 years. Renamed from SysOps Administrator - Associate; existing SysOps holders keep their credential.

## Domain 1 sources: monitoring, logging, remediation, performance
- [CW-ALARM] CloudWatch alarms, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html, fetched 2026-12-04. Alarm types and states; composite alarms cannot run EC2 or Auto Scaling actions; actions run on state change except Auto Scaling repeats each minute; 30 days of history; set-alarm-state for testing.
- [CW-MISSING] Missing data treatment, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html, fetched 2026-12-04. notBreaching, breaching, ignore, missing (default); datapoints to alarm (M of N).
- [CW-CONCEPTS] CloudWatch concepts, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html, fetched 2026-12-04. Resolution, retention (under 60 s 3 hours, 60 s 15 days, 300 s 63 days, 1 hour 455 days), metrics cannot be deleted and expire after 15 months, up to 30 dimensions, custom metrics not aggregated across dimensions, percentiles, high-resolution alarm periods of 10 or 30 seconds.
- [CW-ACTIONS] Alarm actions, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html, fetched 2026-12-04. Stop, terminate, reboot, recover; recover for system status check; reboot for instance status check; instance store root can only be terminated; termination protection blocks terminate; recovery keeps IDs and IPs but loses memory; recover 2 and reboot 3 one-minute periods.
- [CW-AGENT] CloudWatch agent, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html, fetched 2026-12-04. Classic configuration publishes to the CWAgent namespace; procstat, StatsD, collectd; logs to CloudWatch Logs.
- [CW-XACCT] Cross-account cross-Region dashboards, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html, fetched 2026-12-04. Monitoring account; sharing accounts create CloudWatch-CrossAccountSharingRole; cross-Region display in one account needs no setup.
- [EC2-MON] EC2 detailed monitoring, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-detailed-monitoring.html, fetched 2026-12-04. Basic monitoring every 5 minutes (status checks every minute) at no charge; detailed monitoring every minute, charged.
- [LOGS-FILTER] Metric filters, https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html, fetched 2026-12-04. Not retroactive; default value avoids gaps; Standard log class only.
- [LOGS-SUB] Subscription filters, https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Subscriptions.html, fetched 2026-12-04. Kinesis Data Streams, Data Firehose, Lambda, OpenSearch Service; five per log group.
- [LOGS-GROUPS] Log groups and retention, https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html, fetched 2026-12-04. Never Expire by default; groups cannot be renamed; account-level retention policies override group settings.
- [CT-CONCEPTS] CloudTrail concepts, https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html, fetched 2026-12-04. Management events logged by default; data, network activity and Insights events opt-in; 90-day event history; organization trails member restrictions; five trails per Region.
- [CT-VALID] Log file integrity validation, https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html, fetched 2026-12-04. SHA-256 hashes, hourly digest files signed with RSA, detects modified or deleted logs.
- [EB-RULES] EventBridge rules, https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rules.html, fetched 2026-12-04. Event pattern rules; scheduled rules are legacy, EventBridge Scheduler recommended; managed rules.
- [SSM-AUTO] Systems Manager Automation, https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation.html, fetched 2026-12-04. Runbooks are Automation documents; aws:executeScript; approvals; rate control by concurrency and error threshold; EventBridge target; AWS-UpdateLinuxAmi.
- [CI] Container Insights, https://docs.aws.amazon.com/en_us/AmazonCloudWatch/latest/monitoring/ContainerInsights.html, fetched 2026-12-04. Collects container metrics and logs; EKS add-on installs the CloudWatch agent; performance log events in embedded metric format.
- [EBS-TYPES] EBS volume types, https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html, fetched 2026-12-04. gp3 up to 80,000 IOPS; io2 for more; io1 supports Multi-Attach; st1 for big data and logs, not a boot volume; sc1 lowest cost cold data.
- [S3-PERF] S3 performance, https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html, fetched 2026-12-04. 3,500 PUT/COPY/POST/DELETE per second per prefix; spread prefixes; 503 Slow Down while scaling.
- [S3-MPU] Multipart upload, https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html, fetched 2026-12-04. Recommended from 100 MB; parts 1 to 10,000; incomplete uploads billed; AbortIncompleteMultipartUpload lifecycle action.
- [S3-TA] Transfer Acceleration, https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html, fetched 2026-12-04. CloudFront edge locations; s3-accelerate endpoint; DNS-compliant names without periods; use cases.
- [EFS-PERF] EFS performance, https://docs.aws.amazon.com/efs/latest/ug/performance.html, fetched 2026-12-04. Elastic throughput for spiky loads; Provisioned; Bursting credits; PercentIOLimit; 24-hour wait after Provisioned changes.
- [EC2-PG] Placement groups, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html, fetched 2026-12-04. Cluster one AZ low latency; partition for HDFS, HBase, Cassandra; spread seven running instances per AZ; capacity errors.
- [RDS-PROXY] RDS Proxy, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html, fetched 2026-12-04. Connection pooling; same VPC, never public; IAM or Secrets Manager auth; writer only.
- [CO] Compute Optimizer, https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html, fetched 2026-12-04. Opt-in required; 14-day default lookback; 93 days with enhanced infrastructure metrics.

## Domain 2 sources: reliability and business continuity
- [ASG-TT] Target tracking, https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html, fetched 2026-12-04. Managed alarms; ALBRequestCountPerTarget; scale out if any policy, in only if all; disable scale-in.
- [ASG-HC] Auto Scaling health checks, https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html, fetched 2026-12-04. Unhealthy InService instances are replaced.
- [ASG-GRACE] Health check grace period, https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html, fetched 2026-12-04. 300 seconds in the console, 0 from CLI or SDK.
- [ASG-HOOKS] Lifecycle hooks, https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html, fetched 2026-12-04. Default heartbeat one hour; CONTINUE and ABANDON; events always go to EventBridge.
- [ASG-WARM] Warm pools, https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html, fetched 2026-12-04. Stopped is lowest cost (EBS and Elastic IPs only); empty pool means cold start.
- [ASG-REFRESH] Instance refresh, https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html, fetched 2026-12-04. Roll out a new AMI with a new launch template version; checkpoints; rollback; skip matching.
- [ASG-SCHED] Scheduled scaling, https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html, fetched 2026-12-04. 125 actions per group; UTC default time zone; policies scale within the scheduled limits.
- [ALB-HC] Target group health checks, https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html, fetched 2026-12-04. Defaults 30 s interval, 5 s timeout, healthy 5, unhealthy 2, code 200; reason codes; fail open when all targets unhealthy.
- [R53-HC] Route 53 health check types, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html, fetched 2026-12-04. Endpoint, private endpoint, calculated, CloudWatch alarm (no high-resolution or M of N), ARC routing control.
- [RDS-MAZ] Multi-AZ DB instance, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html, fetched 2026-12-04. Synchronous standby, not readable; modify to convert.
- [RDS-FAILOVER] Multi-AZ failover, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html, fetched 2026-12-04. DNS record moves to standby; 60 to 120 seconds; reboot with failover; failover completed event; DNS TTL no more than 60 seconds.
- [RDS-RR] Read replicas, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html, fetched 2026-12-04. Asynchronous, readable, promotable, cross-Region.
- [RDS-BACKUP] RDS backups, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html, fetched 2026-12-04. Backup window; manual snapshots survive instance deletion.
- [RDS-RETENTION] Backup retention, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html, fetched 2026-12-04. 0 to 35 days; console default 7, API default 1; 0 disables.
- [RDS-PITR] Point-in-time restore, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html, fetched 2026-12-04. New instance; logs uploaded every 5 minutes; default parameter group on restore.
- [AURORA-REPL] Aurora replication, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html, fetched 2026-12-04. Up to 15 replicas on a shared volume; lag under 100 ms; reader endpoint; promotion on writer failure.
- [DDB-CAP] DynamoDB capacity modes, https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html, fetched 2026-12-04. On-demand default and recommended; provisioned for predictable traffic.
- [DDB-PITR] DynamoDB PITR, https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html, fetched 2026-12-04. 1 to 35 days; restores to a new table; deleted-table system backup kept 35 days.
- [EC-ENGINE] ElastiCache engines, https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SelectEngine.html, fetched 2026-12-04. Memcached multithreaded, no replication; Valkey and Redis OSS replication, failover, backups, Pub/Sub, sorted sets.
- [CF-EXPIRE] CloudFront cache duration, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html, fetched 2026-12-04. Default TTL 24 hours; max-age, s-maxage, Expires; stale-if-error and stale-while-revalidate.
- [BK-LOCK] AWS Backup Vault Lock, https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html, fetched 2026-12-04. Governance and compliance modes; grace time at least 3 days; immutable after.
- [BK-PLAN] Backup plans, https://docs.aws.amazon.com/aws-backup/latest/devguide/creating-a-backup-plan.html, fetched 2026-12-04. Cold storage needs 90 days total retention; continuous backups for PITR; copy to another Region.
- [S3-VER] S3 Versioning, https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html, fetched 2026-12-04. Never back to unversioned; delete markers; noncurrent expiration; each version billed.
- [DR-WP] Disaster recovery options whitepaper, https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html, fetched 2026-12-04. Backup and restore, pilot light, warm standby, multi-site active/active.

## Domain 3 sources: deployment, provisioning, automation
- [CFN-CS] Change sets, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html, fetched 2026-12-04.
- [CFN-DRIFT] Drift detection, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html, fetched 2026-12-04.
- [CFN-POLICY] Stack policies, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html, fetched 2026-12-04.
- [CFN-DELPOL] DeletionPolicy, https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html, fetched 2026-12-04.
- [CFN-TROUBLE] CloudFormation troubleshooting, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html, fetched 2026-12-04.
- [CFN-SETS] StackSets concepts, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html, fetched 2026-12-04.
- [CFN-CREATE] CreationPolicy, https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-creationpolicy.html, fetched 2026-12-04.
- [RAM] AWS RAM, https://docs.aws.amazon.com/ram/latest/userguide/what-is.html, fetched 2026-12-04.
- [AMI-COPY] Copying AMIs, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/CopyingAMIs.html, fetched 2026-12-04.
- [IMGB] EC2 Image Builder, https://docs.aws.amazon.com/imagebuilder/latest/userguide/what-is-image-builder.html, fetched 2026-12-04.
- [CDK-BOOT] CDK bootstrapping, https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping.html, fetched 2026-12-04.
- [VPC-SUBNET] Subnet sizing, https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html, fetched 2026-12-04. /16 to /28; five reserved addresses.
- [SSM-PATCH] Patch Manager, https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager.html, fetched 2026-12-04.
- [SSM-SESSION] Session Manager, https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html, fetched 2026-12-04.
- [SSM-RUN] Run Command, https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html, fetched 2026-12-04.
- [SSM-STATE] State Manager, https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state.html, fetched 2026-12-04.
- [SSM-PARAM] Parameter Store, https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html, fetched 2026-12-04.
- [SSM-MW] Maintenance Windows, https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-maintenance.html, fetched 2026-12-04.
- [SSM-NODE] Managed nodes, https://docs.aws.amazon.com/systems-manager/latest/userguide/managed_instances.html, fetched 2026-12-04.
- [S3-EVENTS] S3 Event Notifications, https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html, fetched 2026-12-04.

## Domain 4 sources: security and compliance
- [IAM-EVAL] Policy evaluation logic, https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html, fetched 2026-12-04.
- [IAM-PWD] Account password policy, https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_account-policy.html, fetched 2026-12-04.
- [IAM-AA] IAM Access Analyzer, https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html, fetched 2026-12-04.
- [IAM-SIM] IAM policy simulator, https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html, fetched 2026-12-04.
- [ORG-SCP] Service control policies, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html, fetched 2026-12-04.
- [ORG-SCP-EVAL] SCP evaluation, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html, fetched 2026-12-04. Deny-by-default model; if FullAWSAccess is removed and not replaced at any level, all OUs and accounts under that level are blocked from taking any actions.
- [IDC-PS] IAM Identity Center permission sets, https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html, fetched 2026-12-04.
- [CFG-CP] AWS Config conformance packs, https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html, fetched 2026-12-04.
- [CFG-REM] AWS Config remediation, https://docs.aws.amazon.com/config/latest/developerguide/remediation.html, fetched 2026-12-04.
- [TA-SEC] Trusted Advisor security checks, https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html, fetched 2026-12-04.
- [KMS-ROT] KMS key rotation, https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html, fetched 2026-12-04.
- [KMS-DEL] Deleting KMS keys, https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html, fetched 2026-12-04.
- [EBS-ENC] EBS encryption, https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption.html, fetched 2026-12-04.
- [RDS-ENC] RDS encryption, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html, fetched 2026-12-04.
- [S3-BKEY] S3 Bucket Keys, https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html, fetched 2026-12-04.
- [S3-DEFENC] S3 default encryption FAQ, https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html, fetched 2026-12-04.
- [ACM-RENEW] ACM managed renewal, https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html, fetched 2026-12-04.
- [ACM-REGION] ACM Regions, https://docs.aws.amazon.com/acm/latest/userguide/acm-regions.html, fetched 2026-12-04. us-east-1 for CloudFront; same Region for ELB.
- [SM-ROT] Secrets Manager rotation, https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html, fetched 2026-12-04.
- [GD] GuardDuty, https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html, fetched 2026-12-04.
- [INSP] Amazon Inspector, https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html, fetched 2026-12-04.
- [MACIE] Amazon Macie, https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html, fetched 2026-12-04.
- [SH] Security Hub CSPM, https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html, fetched 2026-12-04.

## Domain 5 sources: networking and content delivery
- [VPC-SG] Security groups, https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html, fetched 2026-12-04.
- [VPC-NACL] Network ACLs, https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html, fetched 2026-12-04.
- [VPC-NAT] NAT gateways, https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html, fetched 2026-12-04.
- [VPC-NAT-REGIONAL] Regional NAT gateways, https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.md, fetched 2026-12-04. Standard NAT gateways are now called zonal; a regional NAT gateway needs no public subnet and manages IP addresses automatically in automatic mode. Public NAT items therefore name the zonal type.
- [EIGW] Egress-only internet gateway, https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html, fetched 2026-12-04.
- [VPC-GWE] Gateway endpoints, https://docs.aws.amazon.com/vpc/latest/privatelink/vpce-gateway.html, fetched 2026-12-04.
- [VPC-IFE] Interface endpoints, https://docs.aws.amazon.com/vpc/latest/privatelink/vpce-interface.html, fetched 2026-12-04.
- [VPC-PEER] VPC peering basics, https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html, fetched 2026-12-04.
- [TGW] How transit gateways work, https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html, fetched 2026-12-04.
- [TGW-PEER] Transit gateway peering attachments, https://docs.aws.amazon.com/vpc/latest/tgw/tgw-peering.md, fetched 2026-12-04. Intra-Region and inter-Region peering; to route traffic, add a static route that points to the peering attachment; unique ASNs recommended only for future route propagation.
- [VPN-TUN] Site-to-Site VPN tunnels, https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html, fetched 2026-12-04.
- [VPC-FLOW] Flow logs basics, https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-basics.html, fetched 2026-12-04.
- [REACH] How Reachability Analyzer works, https://docs.aws.amazon.com/vpc/latest/reachability/how-reachability-analyzer-works.html, fetched 2026-12-04.
- [R53-ROUTING] Route 53 routing policies, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html, fetched 2026-12-04.
- [R53-ALIAS] Alias and non-alias records, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/CreatingAliasRRSets.html, fetched 2026-12-04.
- [R53-RESOLVER] Resolver endpoints, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-overview-DSN-queries-to-vpc.html, fetched 2026-12-04.
- [DNSFW] Resolver DNS Firewall, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-dns-firewall-overview.html, fetched 2026-12-04.
- [WAF-RATE] WAF rate-based rules, https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html, fetched 2026-12-04.
- [SHIELD] Shield and Shield Advanced, https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html, fetched 2026-12-04.
- [NFW] Network Firewall processing, https://docs.aws.amazon.com/network-firewall/latest/developerguide/firewall-policy-processing.html, fetched 2026-12-04.
- [CF-OAC] CloudFront origin access control, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html, fetched 2026-12-04.
- [CF-INVAL] CloudFront invalidation, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html, fetched 2026-12-04.
- [CF-CACHEKEY] CloudFront cache key, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html, fetched 2026-12-04.
- [GA] How Global Accelerator works, https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html, fetched 2026-12-04.

## Could not be confirmed (left out)
- Facts the fetched pages did not state and that summaries offered only as general knowledge: gp3 baseline IOPS and throughput, gp2 burst rules, ELB health checks being off by default on an Auto Scaling group, instance refresh default minimum healthy percentage, Aurora failover tiers, RDS read replica count limits, CloudFront invalidation pricing and wildcard rules, WAF minimum rate limit, NAT gateway pricing and per-AZ guidance, flow log aggregation interval and immutability, Inspector agent modes, Logs Insights syntax.
- S3 GET request rate per prefix: the fetched page states 11,000 GET/HEAD per second, which differs from older AWS pages, so no item asks the GET figure.
- Whether metric alarms can watch metrics from other accounts: the alarms page and the cross-account page disagree, so no item covers it.
- io2 and sc1 boot and Multi-Attach support were unclear in the volume table, so items use only gp3, gp2, io1 and st1 for those points.

## Left out on purpose
- Exam format facts (question count, time, scoring, languages, fees, retakes): in spec facts, landing and FAQs only, never in questions.
- New 2026 services named in the guide whose docs were not read here (AWS DevOps Agent, AWS Security Agent, Kiro, S3 Files): no items until their documentation is read.
- Out-of-scope tasks in the guide (architecture design, CI/CD pipeline design, billing, TCO) and out-of-scope services (for example AppConfig, CloudHSM, Lightsail, WorkSpaces).
- Prices and quotas that change often.

## Review log (2026-12-04)
Blind review: 191/200 agreement, 9 confident disagreements. Each key was checked against the current AWS page fetched on 2026-12-04:
- SOA-REL-035 (on-demand is default): DynamoDB throughput capacity, https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.md, fetched 2026-12-04: "On-demand mode is the default and recommended throughput option for most DynamoDB workloads." Key stands; the reviewer's provisioned answer is the pre-2024 default.
- SOA-REL-036 (new table): Restore a table in DynamoDB, https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/pointintimerecovery_restores.html, fetched 2026-12-04: "The recovery process restores to a new DynamoDB table." Key stands.
- SOA-REL-043 and SOA-REL-044 (pilot light; multi-site active/active): DR whitepaper, https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html, fetched 2026-12-04. Pilot light keeps databases and object storage on while application servers are switched off; warm standby is a scaled-down but running copy; multi-site active/active gives near-zero RTO and is the most costly. Keys stand.
- SOA-DEP-001 (nothing until executed): Update stacks using change sets, https://docs.aws.amazon.com/us_en/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html, fetched 2026-12-04: CloudFormation "doesn't make changes to your stack at this point." Key stands.
- SOA-IAM-008 (all actions blocked): [ORG-SCP-EVAL]. Key stands; stem now names the OU so the scope is clear.
- SOA-NET-006 (Elastic IP in a public subnet): NAT gateways, https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html, fetched 2026-12-04: "You create a public NAT gateway in a public subnet and must associate an Elastic IP address with the NAT gateway at creation." Stale-fact risk: regional NAT gateways need no public subnet ([VPC-NAT-REGIONAL]), so the stem now says zonal.
- SOA-NET-019 (static routes): [TGW-PEER]. Key stands; stem now asks how to route traffic, and the options are actions.
- SOA-NET-020 (redundancy): Tunnel options, https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html, fetched 2026-12-04: "When one tunnel becomes unavailable ... network traffic is automatically routed to the available tunnel." Key stands.
Other reviewer flags:
- SOA-DEP-022 (AMI copy): [AMI-COPY] refetched 2026-12-04. Launch permissions and S3 bucket permissions are never copied; user-defined tags are copied only if you choose Copy tags, and ec2:SharedTag/ tags are always copied. The "User-defined tags" distractor (two defensible answers) was replaced with "ec2:SharedTag/ tags".
- gp3 and /28: [EBS-TYPES] refetched 2026-12-04, https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html (gp3 80,000 IOPS, io2 256,000 on Nitro); [VPC-SUBNET] refetched 2026-12-04 (five reserved addresses, so a /28 has 11 usable). SOA-MON and SOA-DEP items on these already agree.
- Plain-language rereads rewritten, same concept and key: SOA-REL-002, SOA-REL-017, SOA-REL-041, SOA-DEP-022, SOA-IAM-014.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html

https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/APIReference/API_DeleteStack.html

https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html

https://docs.amazonaws.cn/en_us/systems-manager/latest/APIReference/API_PatchRule.html

https://docs.amazonaws.cn/en_us/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html

https://docs.amazonaws.cn/en_us/IAM/latest/UserGuide/what-is-access-analyzer.html

https://docs.amazonaws.cn/en_us/config/latest/developerguide/remediation.html

https://docs.amazonaws.cn/en_us/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html

https://docs.amazonaws.cn/en_us/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html

https://docs.amazonaws.cn/en_us/systems-manager/latest/userguide/systems-manager-automation.html

https://docs.amazonaws.cn/en_us/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html

https://docs.amazonaws.cn/en_us/AmazonS3/latest/userguide/transfer-acceleration.html

https://docs.amazonaws.cn/en_us/vpc/latest/userguide/egress-only-internet-gateway.html

https://docs.amazonaws.cn/en_us/vpc/latest/privatelink/vpce-interface.html

https://docs.amazonaws.cn/en_us/vpc/latest/tgw/how-transit-gateways-work.html

https://docs.amazonaws.cn/en_us/Route53/latest/DeveloperGuide/routing-policy.html

https://docs.amazonaws.cn/en_us/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html

https://docs.amazonaws.cn/en_us/elasticloadbalancing/latest/application/target-group-health-checks.html

https://docs.amazonaws.cn/en_us/AmazonRDS/latest/UserGuide/USER_RebootInstance.html

https://docs.amazonaws.cn/en_us/AmazonRDS/latest/AuroraUserGuide/Aurora.Endpoints.Reader.html

https://docs.amazonaws.cn/en_us/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html

https://docs.amazonaws.cn/en_us/vpc/latest/privatelink/vpce-gateway.html

https://docs.amazonaws.cn/en_us/vpc/latest/userguide/flow-log-records.html

https://docs.amazonaws.cn/en_us/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html

https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html
  SOA-DEP-006

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/APIReference/API_DeleteStack.html
  SOA-DEP-013

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html
  SOA-DEP-019

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/systems-manager/latest/APIReference/API_PatchRule.html
  SOA-DEP-030

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html
  SOA-DEP-031

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/IAM/latest/UserGuide/what-is-access-analyzer.html
  SOA-IAM-010

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/config/latest/developerguide/remediation.html
  SOA-IAM-016

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html
  SOA-MON-009

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html
  SOA-MON-016, SOA-MON-017

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/systems-manager/latest/userguide/systems-manager-automation.html
  SOA-MON-028, SOA-MON-031

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html
  SOA-MON-038

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AmazonS3/latest/userguide/transfer-acceleration.html
  SOA-MON-039

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/vpc/latest/userguide/egress-only-internet-gateway.html
  SOA-NET-007

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/vpc/latest/privatelink/vpce-interface.html
  SOA-NET-012, SOA-NET-013

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/vpc/latest/tgw/how-transit-gateways-work.html
  SOA-NET-018

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/Route53/latest/DeveloperGuide/routing-policy.html
  SOA-NET-025

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html
  SOA-REL-015

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/elasticloadbalancing/latest/application/target-group-health-checks.html
  SOA-REL-017

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AmazonRDS/latest/UserGuide/USER_RebootInstance.html
  SOA-REL-025

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AmazonRDS/latest/AuroraUserGuide/Aurora.Endpoints.Reader.html
  SOA-REL-029

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html
  SOA-MON-026

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/vpc/latest/privatelink/vpce-gateway.html
  SOA-NET-011

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/vpc/latest/userguide/flow-log-records.html
  SOA-NET-021

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html
  SOA-MON-003

- Amazon Web Services, English developer documentation, read 2026-12-21. https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html
  SOA-DEP-012
