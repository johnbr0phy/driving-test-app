# AWS Certified DevOps Engineer - Professional (DOP-C02): sources

Every question is original. Nothing is taken from AWS sample questions, official practice exams, past papers or commercial prep. Each fact traces to an AWS page read on the date shown.

## Status of the exam (checked 2026-12-21)

- AWS Certified DevOps Engineer - Professional, certification page. https://aws.amazon.com/certification/certified-devops-engineer-professional fetched 2026-12-21. The exam is offered (the page has "Schedule an exam") and names no retirement or replacement of DOP-C02. It gives 75 questions, multiple choice or multiple response, 180 minutes, Pearson VUE test centre or online proctored, certification valid 3 years. Only the Korean-language version is retired after December 31, 2026; English, Japanese and Simplified Chinese stay. The fee on the page is not used in questions.

## Outline and format

- AWS Certified DevOps Engineer - Professional (DOP-C02) exam guide. https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html fetched 2026-12-21. Gave the format: 65 scored and 10 unscored questions, multiple choice and multiple response, scaled score 100 to 1,000, minimum passing score 750, compensatory scoring. Domain weights: 1 SDLC Automation 22%, 2 Configuration Management and IaC 17%, 3 Resilient Cloud Solutions 15%, 4 Monitoring and Logging 15%, 5 Incident and Event Response 14%, 6 Security and Compliance 17%.
- Domain pages with task statements, knowledge and skills, all fetched 2026-12-21:
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain2.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain3.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain4.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain5.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain6.html
- In-scope AWS services. https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/dop-02-in-scope-services.html fetched 2026-12-21. The service list the topic plan is drawn from.
- Technologies and concepts. https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/dop-technologies-concepts.html fetched 2026-12-21.

Pass mark conversion: AWS states 750 on a scale of 100 to 1,000. `passPct` 75 follows the awsdea convention (cut over the top of the scale) and is a practice target only; AWS does not publish a raw percentage.

No newer guide version or replacement exam (a DOP-C03) is announced on the certification page or the guide as of 2026-12-21.

## AWS service documentation (the standard the guide points to)

Each page below was fetched 2026-12-21 with the repo's source reader (tools/evidence/passages.py), the same reader the quote check uses. The fact ids after each URL are the facts in facts.py whose quoted passage comes from that page.

### AWS CodeDeploy User Guide

- https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html fetched 2026-12-21. Facts F001, F002, F003, F004, F005, F006.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html fetched 2026-12-21. Facts F007.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html fetched 2026-12-21. Facts F008, F012.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/integrations-aws-auto-scaling.html fetched 2026-12-21. Facts F009, F010.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-health.html fetched 2026-12-21. Facts F011.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-create-blue-green.html fetched 2026-12-21. Facts F013.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html fetched 2026-12-21. Facts F190, F191.

### AWS CodePipeline User Guide

- https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html fetched 2026-12-21. Facts F014.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html fetched 2026-12-21. Facts F015, F016.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html fetched 2026-12-21. Facts F017, F018.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html fetched 2026-12-21. Facts F019.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html fetched 2026-12-21. Facts F020.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-rollback.html fetched 2026-12-21. Facts F021.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CloudFormation.html fetched 2026-12-21. Facts F022, F023.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/detect-state-changes-cloudwatch-events.html fetched 2026-12-21. Facts F158.

### AWS CodeBuild User Guide

- https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html fetched 2026-12-21. Facts F024, F025.
- https://docs.aws.amazon.com/codebuild/latest/userguide/vpc-support.html fetched 2026-12-21. Facts F026.
- https://docs.aws.amazon.com/codebuild/latest/userguide/troubleshooting.html fetched 2026-12-21. Facts F027.
- https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html fetched 2026-12-21. Facts F028.

### AWS CodeArtifact User Guide

- https://docs.aws.amazon.com/codeartifact/latest/ug/external-connection.html fetched 2026-12-21. Facts F029.
- https://docs.aws.amazon.com/codeartifact/latest/ug/codeartifact-concepts.html fetched 2026-12-21. Facts F030, F031.

### Amazon ECR User Guide

- https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html fetched 2026-12-21. Facts F032, F033, F034.
- https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication.html fetched 2026-12-21. Facts F035, F036.
- https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html fetched 2026-12-21. Facts F037.

### AWS Lambda Developer Guide

- https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html fetched 2026-12-21. Facts F038.
- https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html fetched 2026-12-21. Facts F143, F144.
- https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html fetched 2026-12-21. Facts F145.
- https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html fetched 2026-12-21. Facts F146.
- https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html fetched 2026-12-21. Facts F147, F148.

### AWS Elastic Beanstalk Developer Guide

- https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html fetched 2026-12-21. Facts F039.
- https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html fetched 2026-12-21. Facts F040, F041.

### Amazon ECS Developer Guide

- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html fetched 2026-12-21. Facts F042.
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html fetched 2026-12-21. Facts F043, F044.
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-auto-scaling.html fetched 2026-12-21. Facts F104.

### AWS SAM Developer Guide

- https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html fetched 2026-12-21. Facts F045.

### AWS CloudFormation User Guide and Template Reference

- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html fetched 2026-12-21. Facts F046, F047.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-manage-auto-deployment.html fetched 2026-12-21. Facts F048.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html fetched 2026-12-21. Facts F049, F050.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html fetched 2026-12-21. Facts F051, F052.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html fetched 2026-12-21. Facts F053, F054.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html fetched 2026-12-21. Facts F055, F056.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html fetched 2026-12-21. Facts F057, F058.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html fetched 2026-12-21. Facts F059.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html fetched 2026-12-21. Facts F060.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html fetched 2026-12-21. Facts F061.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html fetched 2026-12-21. Facts F062.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-creationpolicy.html fetched 2026-12-21. Facts F063.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html fetched 2026-12-21. Facts F064.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html fetched 2026-12-21. Facts F065.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html fetched 2026-12-21. Facts F066.

### AWS Service Catalog Administrator Guide

- https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints-launch.html fetched 2026-12-21. Facts F067, F068.
- https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_sharing.html fetched 2026-12-21. Facts F069.

### AWS Organizations User Guide

- https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html fetched 2026-12-21. Facts F070.
- https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html fetched 2026-12-21. Facts F159, F160, F161.
- https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html fetched 2026-12-21. Facts F162, F163.

### AWS Systems Manager User Guide

- https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html fetched 2026-12-21. Facts F071.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html fetched 2026-12-21. Facts F072.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-multiple-accounts-regions.html fetched 2026-12-21. Facts F073, F074.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-patch-groups.html fetched 2026-12-21. Facts F079.

### AWS AppConfig User Guide

- https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html fetched 2026-12-21. Facts F075.
- https://docs.aws.amazon.com/appconfig/latest/userguide/monitoring-deployments.html fetched 2026-12-21. Facts F076.

### AWS Config Developer Guide

- https://docs.aws.amazon.com/config/latest/developerguide/aggregate-data.html fetched 2026-12-21. Facts F077.
- https://docs.aws.amazon.com/config/latest/developerguide/config-rule-multi-account-deployment.html fetched 2026-12-21. Facts F078.
- https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html fetched 2026-12-21. Facts F157.

### Amazon RDS and Aurora User Guides

- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html fetched 2026-12-21. Facts F080.
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html fetched 2026-12-21. Facts F081.
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html fetched 2026-12-21. Facts F082, F083.
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html fetched 2026-12-21. Facts F084.

### Amazon DynamoDB Developer Guide

- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html fetched 2026-12-21. Facts F085.
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html fetched 2026-12-21. Facts F086.

### Amazon S3 User Guide

- https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html fetched 2026-12-21. Facts F087.
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html fetched 2026-12-21. Facts F088, F089.
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html fetched 2026-12-21. Facts F129.
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html fetched 2026-12-21. Facts F188.

### Amazon Route 53 Developer Guide

- https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-types.html fetched 2026-12-21. Facts F090.
- https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html fetched 2026-12-21. Facts F091, F092.

### Elastic Load Balancing guides

- https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html fetched 2026-12-21. Facts F093.
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html fetched 2026-12-21. Facts F094.
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html fetched 2026-12-21. Facts F095.

### Amazon EC2 Auto Scaling User Guide

- https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html fetched 2026-12-21. Facts F096, F097.
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html fetched 2026-12-21. Facts F098.
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html fetched 2026-12-21. Facts F099.
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-detach-attach-instances.html fetched 2026-12-21. Facts F156.
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html fetched 2026-12-21. Facts F192.

### AWS whitepaper, Disaster Recovery of Workloads on AWS

- https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html fetched 2026-12-21. Facts F100.

### AWS Backup Developer Guide

- https://docs.aws.amazon.com/aws-backup/latest/devguide/cross-region-backup.html fetched 2026-12-21. Facts F101.
- https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html fetched 2026-12-21. Facts F102.

### Amazon CloudFront Developer Guide

- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html fetched 2026-12-21. Facts F103.

### Amazon API Gateway Developer Guide

- https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html fetched 2026-12-21. Facts F105.

### Amazon CloudWatch and CloudWatch Logs User Guides

- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html fetched 2026-12-21. Facts F106, F107, F108.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html fetched 2026-12-21. Facts F109.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html fetched 2026-12-21. Facts F110, F111.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html fetched 2026-12-21. Facts F112.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Metric-Streams.html fetched 2026-12-21. Facts F113.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-combining.html fetched 2026-12-21. Facts F114.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html fetched 2026-12-21. Facts F115.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-common-scenarios.html fetched 2026-12-21. Facts F116.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html fetched 2026-12-21. Facts F117, F118.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/encrypt-log-data-kms.html fetched 2026-12-21. Facts F119, F120.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions.html fetched 2026-12-21. Facts F121.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/S3Export.html fetched 2026-12-21. Facts F122.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html fetched 2026-12-21. Facts F130.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/SubscriptionFilters.html fetched 2026-12-21. Facts F133.

### AWS X-Ray Developer Guide

- https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html fetched 2026-12-21. Facts F123.
- https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html fetched 2026-12-21. Facts F124.
- https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html fetched 2026-12-21. Facts F125.

### AWS CloudTrail User Guide

- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html fetched 2026-12-21. Facts F126.
- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html fetched 2026-12-21. Facts F127.
- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html fetched 2026-12-21. Facts F128.
- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html fetched 2026-12-21. Facts F185.

### Amazon EC2 User Guide

- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html fetched 2026-12-21. Facts F131.

### Amazon Kinesis Data Streams Developer Guide

- https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html fetched 2026-12-21. Facts F132.

### Amazon EventBridge User Guide

- https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html fetched 2026-12-21. Facts F134.
- https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html fetched 2026-12-21. Facts F135.
- https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html fetched 2026-12-21. Facts F136.
- https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-retry-policy.html fetched 2026-12-21. Facts F149.

### AWS Health User Guide

- https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html fetched 2026-12-21. Facts F137.

### Amazon SQS Developer Guide

- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html fetched 2026-12-21. Facts F138.
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html fetched 2026-12-21. Facts F139, F140.
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html fetched 2026-12-21. Facts F141.

### Amazon SNS Developer Guide

- https://docs.aws.amazon.com/sns/latest/dg/sns-dead-letter-queues.html fetched 2026-12-21. Facts F142.

### AWS Step Functions Developer Guide

- https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html fetched 2026-12-21. Facts F150, F151, F152.
- https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html fetched 2026-12-21. Facts F153, F155.
- https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html fetched 2026-12-21. Facts F154.

### IAM User Guide

- https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html fetched 2026-12-21. Facts F164, F165.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html fetched 2026-12-21. Facts F166.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html fetched 2026-12-21. Facts F167.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html fetched 2026-12-21. Facts F168, F169.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html fetched 2026-12-21. Facts F170.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html fetched 2026-12-21. Facts F171.

### IAM Identity Center User Guide

- https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html fetched 2026-12-21. Facts F172.

### AWS Secrets Manager User Guide

- https://docs.aws.amazon.com/secretsmanager/latest/userguide/create-manage-multi-region-secrets.html fetched 2026-12-21. Facts F173.

### AWS KMS Developer Guide

- https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html fetched 2026-12-21. Facts F174, F175, F176.
- https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html fetched 2026-12-21. Facts F177.
- https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-default.html fetched 2026-12-21. Facts F178.
- https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html fetched 2026-12-21. Facts F179.

### AWS Certificate Manager User Guide

- https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html fetched 2026-12-21. Facts F180.
- https://docs.aws.amazon.com/acm/latest/userguide/dns-renewal-validation.html fetched 2026-12-21. Facts F181.

### Amazon VPC User Guide

- https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html fetched 2026-12-21. Facts F182.
- https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html fetched 2026-12-21. Facts F189.

### Amazon GuardDuty User Guide

- https://docs.aws.amazon.com/guardduty/latest/ug/findings_suppression-rule.html fetched 2026-12-21. Facts F183.
- https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_cloudwatch.html fetched 2026-12-21. Facts F184.

### AWS Security Hub User Guide

- https://docs.aws.amazon.com/securityhub/latest/userguide/finding-aggregation.html fetched 2026-12-21. Facts F186.
- https://docs.aws.amazon.com/securityhub/latest/userguide/central-configuration-intro.html fetched 2026-12-21. Facts F187.

### Amazon EKS User Guide

- https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html fetched 2026-12-21. Facts F193.

## Could not be confirmed

- AWS does not publish the number of questions per domain, only the percentage weights, and publishes no raw pass percentage.
- The exam guide page carries no version number in its HTML; the guide is the DOP-C02 guide as published on 2026-12-21.
- Three pages the reader could not open were not used: the Systems Manager SecureString page, the Systems Manager hybrid activations page and the Secrets Manager rotation strategies page. No fact rests on them.

## Left out

- Fees and prices (the exam fee, service pricing), service quotas that AWS adjusts, Region availability lists and console click paths.
- AWS Control Tower landing zone details: the documentation describes different behaviour by landing zone version, so only Organizations, StackSets, Service Catalog and Config facts cover multi-account governance.
- AWS OpsWorks and AWS CodeStar, named in the guide but no longer offered to new customers; AWS CodeCommit specifics.
- Advanced networking, database tuning and full-stack development, which the guide lists as out of scope.
- Multiple-response questions: the real exam has them, the practice bank is single-answer multiple choice.
- Default figures can change. Every number on the sheet was read on the current page on 2026-12-21 and is stated as a default where AWS states it as one.
