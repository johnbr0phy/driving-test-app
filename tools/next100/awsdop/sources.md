# AWS Certified DevOps Engineer - Professional (DOP-C02): sources

Every question is original. Nothing is taken from AWS sample questions, official practice exams, past papers or commercial prep. Each fact traces to an AWS page read on the date shown.

## Status of the exam (checked 2026-12-28)

- AWS Certified DevOps Engineer - Professional, certification page. https://aws.amazon.com/certification/certified-devops-engineer-professional fetched 2026-12-28. The exam is offered (the page has "Schedule an exam") and names no retirement or replacement of DOP-C02. It gives 75 questions, multiple choice or multiple response, 180 minutes, Pearson VUE test centre or online proctored, certification valid 3 years. Only the Korean-language version is retired after December 31, 2026; English, Japanese and Simplified Chinese stay. The fee on the page is not used in questions.

## Outline and format

- AWS Certified DevOps Engineer - Professional (DOP-C02) exam guide. https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html fetched 2026-12-28. Gave the format: 65 scored and 10 unscored questions, multiple choice and multiple response, scaled score 100 to 1,000, minimum passing score 750, compensatory scoring. Domain weights: 1 SDLC Automation 22%, 2 Configuration Management and IaC 17%, 3 Resilient Cloud Solutions 15%, 4 Monitoring and Logging 15%, 5 Incident and Event Response 14%, 6 Security and Compliance 17%.
- Domain pages with task statements, knowledge and skills, all fetched 2026-12-28:
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain2.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain3.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain4.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain5.html
  - https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain6.html
- In-scope AWS services. https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/dop-02-in-scope-services.html fetched 2026-12-28. The service list the topic plan is drawn from.
- Technologies and concepts. https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/dop-technologies-concepts.html fetched 2026-12-28.

AWS gives 750 as the passing score on a scale from 100 to 1,000. The 75% practice target does not convert that score into a raw pass percentage. A 50-question form approximates the published weights with 11, 9, 7, 7, 7 and 9 questions in domain order.

No newer guide version or replacement exam (a DOP-C03) is announced on the certification page or the guide as of 2026-12-28.

## AWS service documentation (the standard the guide points to)

The December 28 check reopened the AWS pages used for the original draft. Fact IDs refer to the retained fact sheet. Additional sources for the revised questions are listed after the service guides.

### AWS CodeDeploy User Guide

- https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html fetched 2026-12-28. Facts F001, F002, F003, F004, F005.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html fetched 2026-12-28. Facts F007.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html fetched 2026-12-28. Facts F008, F012.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/integrations-aws-auto-scaling.html fetched 2026-12-28. Facts F009, F010.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-health.html fetched 2026-12-28. Facts F011.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-create-blue-green.html fetched 2026-12-28. Facts F013.
- https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html fetched 2026-12-28. Facts F190.

### AWS CodePipeline User Guide

- https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html fetched 2026-12-28. Facts F014.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html fetched 2026-12-28. Facts F015, F016.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html fetched 2026-12-28. Facts F017, F018.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html fetched 2026-12-28. Facts F019.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html fetched 2026-12-28. Facts F014, F020.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-rollback.html fetched 2026-12-28. Facts F021.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CloudFormation.html fetched 2026-12-28. Facts F023.
- https://docs.aws.amazon.com/codepipeline/latest/userguide/detect-state-changes-cloudwatch-events.html fetched 2026-12-28. Facts F158.

### AWS CodeBuild User Guide

- https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html fetched 2026-12-28. Facts F025, F028.
- https://docs.aws.amazon.com/codebuild/latest/userguide/vpc-support.html fetched 2026-12-28. Facts F026.
- https://docs.aws.amazon.com/codebuild/latest/userguide/troubleshooting.html fetched 2026-12-28. Facts F027.
- https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html fetched 2026-12-28. Facts F028.

### AWS CodeArtifact User Guide

- https://docs.aws.amazon.com/codeartifact/latest/ug/external-connection.html fetched 2026-12-28. Facts F029.
- https://docs.aws.amazon.com/codeartifact/latest/ug/codeartifact-concepts.html fetched 2026-12-28. Facts F030, F031.

### Amazon ECR User Guide

- https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html fetched 2026-12-28. Facts F032, F033, F034.
- https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication.html fetched 2026-12-28. Facts F035, F036.
- https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html fetched 2026-12-28. Facts F037.

### AWS Lambda Developer Guide

- https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html fetched 2026-12-28. Facts F038.
- https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html fetched 2026-12-28. Facts F143, F144.
- https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html fetched 2026-12-28. Facts F145.
- https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html fetched 2026-12-28. Facts F146.
- https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html fetched 2026-12-28. Facts F147, F148.

### AWS Elastic Beanstalk Developer Guide

- https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html fetched 2026-12-28. Facts F039.
- https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html fetched 2026-12-28. Facts F040, F041.

### Amazon ECS Developer Guide

- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html fetched 2026-12-28. Checked for scope only.
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html fetched 2026-12-28. Facts F044.
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-auto-scaling.html fetched 2026-12-28. Facts F104.

### AWS SAM Developer Guide

- https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html fetched 2026-12-28. Facts F045.

### AWS CloudFormation User Guide and Template Reference

- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html fetched 2026-12-28. Facts F046, F047.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-manage-auto-deployment.html fetched 2026-12-28. Facts F048.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html fetched 2026-12-28. Facts F049, F050.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html fetched 2026-12-28. Facts F051, F052.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html fetched 2026-12-28. Facts F053, F054.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html fetched 2026-12-28. Facts F055.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html fetched 2026-12-28. Facts F057, F058.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html fetched 2026-12-28. Facts F059.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html fetched 2026-12-28. Facts F060.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html fetched 2026-12-28. Facts F061.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html fetched 2026-12-28. Facts F062.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-creationpolicy.html fetched 2026-12-28. Facts F063.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html fetched 2026-12-28. Facts F064.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html fetched 2026-12-28. Facts F065.
- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html fetched 2026-12-28. Facts F066.

### AWS Service Catalog Administrator Guide

- https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints-launch.html fetched 2026-12-28. Facts F067, F068.
- https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_sharing.html fetched 2026-12-28. Facts F069.

### AWS Organizations User Guide

- https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html fetched 2026-12-28. Facts F070.
- https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html fetched 2026-12-28. Facts F159, F160, F161.
- https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html fetched 2026-12-28. Facts F162.

### AWS Systems Manager User Guide

- https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html fetched 2026-12-28. Facts F071.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html fetched 2026-12-28. Checked for scope only.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-multiple-accounts-regions.html fetched 2026-12-28. Facts F073, F074.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-patch-groups.html fetched 2026-12-28. Facts F079.

### AWS AppConfig User Guide

- https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html fetched 2026-12-28. Facts F075.
- https://docs.aws.amazon.com/appconfig/latest/userguide/monitoring-deployments.html fetched 2026-12-28. Facts F076.

### AWS Config Developer Guide

- https://docs.aws.amazon.com/config/latest/developerguide/aggregate-data.html fetched 2026-12-28. Facts F077.
- https://docs.aws.amazon.com/config/latest/developerguide/config-rule-multi-account-deployment.html fetched 2026-12-28. Facts F078.
- https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html fetched 2026-12-28. Checked for scope only.

### Amazon RDS and Aurora User Guides

- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html fetched 2026-12-28. Checked for scope only.
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html fetched 2026-12-28. Facts F081.
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html fetched 2026-12-28. Facts F082, F083.
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html fetched 2026-12-28. Facts F084.

### Amazon DynamoDB Developer Guide

- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html fetched 2026-12-28. Facts F085.
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html fetched 2026-12-28. Facts F086.

### Amazon S3 User Guide

- https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html fetched 2026-12-28. Facts F087.
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html fetched 2026-12-28. Facts F088, F089.
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html fetched 2026-12-28. Facts F129.
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html fetched 2026-12-28. Facts F188.

### Amazon Route 53 Developer Guide

- https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-types.html fetched 2026-12-28. Facts F090.
- https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html fetched 2026-12-28. Facts F091, F092.

### Elastic Load Balancing guides

- https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html fetched 2026-12-28. Facts F093.
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html fetched 2026-12-28. Facts F094.
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html fetched 2026-12-28. Facts F095.

### Amazon EC2 Auto Scaling User Guide

- https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html fetched 2026-12-28. Facts F096, F097.
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html fetched 2026-12-28. Facts F098.
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html fetched 2026-12-28. Checked for scope only.
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-detach-attach-instances.html fetched 2026-12-28. Facts F156.
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html fetched 2026-12-28. Facts F192.

### AWS whitepaper, Disaster Recovery of Workloads on AWS

- https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html fetched 2026-12-28. Checked for scope only.

### AWS Backup Developer Guide

- https://docs.aws.amazon.com/aws-backup/latest/devguide/cross-region-backup.html fetched 2026-12-28. Checked for scope only.
- https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html fetched 2026-12-28. Facts F102.

### Amazon CloudFront Developer Guide

- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html fetched 2026-12-28. Facts F103.

### Amazon API Gateway Developer Guide

- https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html fetched 2026-12-28. Facts F105.

### Amazon CloudWatch and CloudWatch Logs User Guides

- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html fetched 2026-12-28. Facts F106, F107, F108.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html fetched 2026-12-28. Facts F109.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html fetched 2026-12-28. Facts F110, F111.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html fetched 2026-12-28. Facts F112.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Metric-Streams.html fetched 2026-12-28. Facts F113.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-combining.html fetched 2026-12-28. Checked for scope only.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html fetched 2026-12-28. Checked for scope only.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-common-scenarios.html fetched 2026-12-28. Facts F116.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html fetched 2026-12-28. Facts F117, F118.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/encrypt-log-data-kms.html fetched 2026-12-28. Facts F119, F120.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions.html fetched 2026-12-28. Facts F121.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/S3Export.html fetched 2026-12-28. Facts F122.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html fetched 2026-12-28. Facts F130.
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/SubscriptionFilters.html fetched 2026-12-28. Facts F133.

### AWS X-Ray Developer Guide

- https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html fetched 2026-12-28. Facts F123.
- https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html fetched 2026-12-28. Facts F124.
- https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html fetched 2026-12-28. Checked for scope only.

### AWS CloudTrail User Guide

- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html fetched 2026-12-28. Facts F126.
- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html fetched 2026-12-28. Facts F127.
- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html fetched 2026-12-28. Facts F128.
- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html fetched 2026-12-28. Facts F185.

### Amazon EC2 User Guide

- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html fetched 2026-12-28. Facts F131.

### Amazon Kinesis Data Streams Developer Guide

- https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html fetched 2026-12-28. Facts F132.

### Amazon EventBridge User Guide

- https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html fetched 2026-12-28. Facts F134.
- https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html fetched 2026-12-28. Facts F135.
- https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html fetched 2026-12-28. Facts F136.
- https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-retry-policy.html fetched 2026-12-28. Checked for scope only.

### AWS Health User Guide

- https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html fetched 2026-12-28. F137 cross-check for standard event rules.

### Amazon SQS Developer Guide

- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html fetched 2026-12-28. Facts F138.
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html fetched 2026-12-28. Facts F140.
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html fetched 2026-12-28. Facts F141.

### Amazon SNS Developer Guide

- https://docs.aws.amazon.com/sns/latest/dg/sns-dead-letter-queues.html fetched 2026-12-28. Facts F142.

### AWS Step Functions Developer Guide

- https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html fetched 2026-12-28. Facts F150, F151, F152.
- https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html fetched 2026-12-28. Facts F153, F155.
- https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html fetched 2026-12-28. Facts F154.

### IAM User Guide

- https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html fetched 2026-12-28. Facts F164, F165.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html fetched 2026-12-28. Facts F166.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html fetched 2026-12-28. Facts F167.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html fetched 2026-12-28. Facts F168, F169.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html fetched 2026-12-28. Facts F170.
- https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html fetched 2026-12-28. Facts F171.

### IAM Identity Center User Guide

- https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html fetched 2026-12-28. Facts F172.

### AWS Secrets Manager User Guide

- https://docs.aws.amazon.com/secretsmanager/latest/userguide/create-manage-multi-region-secrets.html fetched 2026-12-28. F173 redirect to the current replication guide.

### AWS KMS Developer Guide

- https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html fetched 2026-12-28. Facts F174, F175, F176.
- https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html fetched 2026-12-28. Facts F177.
- https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-default.html fetched 2026-12-28. Facts F178.
- https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html fetched 2026-12-28. Facts F179.

### AWS Certificate Manager User Guide

- https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html fetched 2026-12-28. Facts F180.
- https://docs.aws.amazon.com/acm/latest/userguide/dns-renewal-validation.html fetched 2026-12-28. Facts F181.

### Amazon VPC User Guide

- https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html fetched 2026-12-28. Checked for scope only.
- https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html fetched 2026-12-28. Facts F189.

### Amazon GuardDuty User Guide

- https://docs.aws.amazon.com/guardduty/latest/ug/findings_suppression-rule.html fetched 2026-12-28. Facts F183.
- https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_cloudwatch.html fetched 2026-12-28. Facts F184.

### AWS Security Hub User Guide

- https://docs.aws.amazon.com/securityhub/latest/userguide/finding-aggregation.html fetched 2026-12-28. Checked for scope only.
- https://docs.aws.amazon.com/securityhub/latest/userguide/central-configuration-intro.html fetched 2026-12-28. Facts F187.

### Amazon EKS User Guide

- https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html fetched 2026-12-28. Facts F193.

## Could not be confirmed

- AWS does not publish the number of questions per domain, only the percentage weights, and publishes no raw pass percentage.
- The exam guide page carries no version number in its HTML; the guide is the DOP-C02 guide as published on 2026-12-28.
- Three pages the reader could not open were not used: the Systems Manager SecureString page, the Systems Manager hybrid activations page and the Secrets Manager rotation strategies page. No fact rests on them.

## Left out

- Fees and prices (the exam fee, service pricing), service quotas that AWS adjusts, Region availability lists and console click paths.
- AWS Control Tower landing zone details: the documentation describes different behaviour by landing zone version, so only Organizations, StackSets, Service Catalog and Config facts cover multi-account governance.
- AWS OpsWorks and AWS CodeStar, named in the guide but no longer offered to new customers; AWS CodeCommit specifics.
- Advanced networking, database tuning and full-stack development, which the guide lists as out of scope.
- Multiple-response questions: the real exam has them, the practice bank is single-answer multiple choice.
- Default figures can change. The December 28 check distinguishes configured values from service defaults.

## December 28 edition review

The original question sources and their supporting product pages were reopened on 2026-12-28. The product documentation is continuously maintained and has no single effective date. Use the feature-specific conditions below.

- Upcoming AWS Certification changes. https://aws.amazon.com/certification/coming-soon/ . Fetched 2026-12-28. Checked the current English exam code and announcements.
- AWS service announcements. https://aws.amazon.com/about-aws/whats-new/ . Fetched 2026-12-28. Checked service changes separately from the exam outline.

### Further checks of service behavior

- AWS Training and Certification, updated DevOps Engineer Professional registration. https://aws.amazon.com/blogs/training-and-certification/updated-aws-certified-devops-engineer-professional-registration-now-open/ fetched 2026-12-28. DOP-C02 took effect March 7, 2023.
- CodePipeline action timeouts. https://docs.aws.amazon.com/codepipeline/latest/userguide/limits.html fetched 2026-12-28. F015 uses seven days as the default. The action can override the account timeout.
- CloudFormation blue/green hook syntax. https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/blue-green-hook-syntax.html fetched 2026-12-28. F006 concerns the hook's linear step size. The hook properties govern that setting, separate from creating a named CodeDeploy configuration.
- Aurora global database requirements. https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.configuration.requirements.html fetched 2026-12-28. F081 assumes the primary has no reader instances when testing the secondary Region ceiling.
- Network Load Balancer routing. https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html fetched 2026-12-28. F093 tests the target selected for a TCP connection. Equal shares per target are not guaranteed.
- CloudWatch Logs event size announcement. https://aws.amazon.com/about-aws/whats-new/2025/04/amazon-cloudwatch-logs-increases-log-event-size-1-mb/ fetched 2026-12-28. CloudWatch Logs increased its limit to 1 MB.
- AWS Compute Blog, larger payloads. https://aws.amazon.com/blogs/compute/more-room-to-build-serverless-services-now-support-payloads-up-to-1-mb/ fetched 2026-12-28. EventBridge also increased to 1 MB. The CloudTrail guide's older statement about both limits was excluded. F128 now tests organization trail configuration.
- AWS Config remediation configuration. https://docs.aws.amazon.com/config/latest/APIReference/API_RemediationConfiguration.html fetched 2026-12-28. F191 covers an exception for repeated failures within a retry window.
- AWS Config automatic remediation. https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html fetched 2026-12-28. Retry attempts apply to failed remediations within the specified period.
- AWS Health aggregation. https://docs.aws.amazon.com/health/latest/ug/aggregating-health-events.html fetched 2026-12-28. F137 distinguishes the management account and delegated administrators.
- EKS cluster access. https://docs.aws.amazon.com/eks/latest/userguide/auth-configmap.html fetched 2026-12-28. F193 is limited to clusters using the deprecated ConfigMap method.
- Organizations DetachPolicy API. https://docs.aws.amazon.com/organizations/latest/APIReference/API_DetachPolicy.html fetched 2026-12-28. F163 covers the one-SCP minimum.
- CloudTrail S3 bucket policy. https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create-s3-bucket-policy-for-cloudtrail.html fetched 2026-12-28. F169 uses the trail ARN to restrict log delivery to a single trail.
- Secrets Manager replication. https://docs.aws.amazon.com/secretsmanager/latest/userguide/replicate-secrets.html fetched 2026-12-28. F173 uses the current destination of the earlier replication guide link.
- ACM renewal eligibility differs for exported certificates. F181 is limited to a non-exportable, ACM-issued, DNS-validated public certificate. The KMS rotation items use AWS-generated material where automatic rotation is required.

### December 28 independent review

- CloudFormation action modes. https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline-action-reference.html . Fetched 2026-12-28. Confirmed ROLLBACK_COMPLETE is a failed state for replacement actions.
- DynamoDB multi-Region strong consistency. https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/global-tables-mrsc.html . Fetched 2026-12-28. Confirmed the path from a single-Region table.

Rechecked fleet-wide CodeDeploy batch limits, linear deployment increments, the Parameter Store tier table, cross-account permissions and the EventBridge regional restriction. Specified the latest successful deployment, an empty DynamoDB table and the scope of the organization trail.

```source-review
[
  {
    "kind": "exam",
    "topic": "DOP-C02 English outline and format",
    "authority": "https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html",
    "crossCheck": "https://aws.amazon.com/certification/certified-devops-engineer-professional",
    "edition": "DOP-C02, English",
    "checked": "2026-12-28",
    "effective": "2023-03-07",
    "outcome": "confirmed",
    "finding": "AWS first offered DOP-C02 on March 7, 2023. The current guide and certification page confirm six domains, 65 scored and 10 unscored items, 180 minutes and a 750 scaled passing score. Only the Korean edition has a December 31, 2026 retirement notice."
  },
  {
    "kind": "product",
    "topic": "Software delivery",
    "authority": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html",
    "crossCheck": "https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Deployment configurations depend on the compute platform. Distinguish defaults from configured rollout settings."
  },
  {
    "kind": "product",
    "topic": "Configuration management and infrastructure as code",
    "authority": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html",
    "crossCheck": "https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain2.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Drift detection compares supported resources with properties explicitly set in the template."
  },
  {
    "kind": "product",
    "topic": "Resilience and recovery",
    "authority": "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html",
    "crossCheck": "https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain3.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Planned switchover and recovery from an unplanned outage have different data-loss implications."
  },
  {
    "kind": "product",
    "topic": "Monitoring and logging",
    "authority": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html",
    "crossCheck": "https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain4.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Alarm evaluation depends on the period, available data and number of breaches required."
  },
  {
    "kind": "product",
    "topic": "Event and incident response",
    "authority": "https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html",
    "crossCheck": "https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain5.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Retry behavior for an asynchronous invocation differs by error type."
  },
  {
    "kind": "product",
    "topic": "Security and compliance",
    "authority": "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html",
    "crossCheck": "https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain6.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Service control policies bound permissions in member accounts rather than granting access."
  },
  {
    "kind": "product",
    "topic": "CloudFormation ECS traffic shifting",
    "authority": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/blue-green-hook-syntax.html",
    "crossCheck": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the CloudFormation hook specification for StepPercentage. Its linear steps can be specified directly and must be at least 14%. Omit the broad claim that CloudFormation rules out custom traffic steps."
  },
  {
    "kind": "product",
    "topic": "Manual approval timeout",
    "authority": "https://docs.aws.amazon.com/codepipeline/latest/userguide/limits.html",
    "crossCheck": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The quota table clarifies that seven days is the account default and an action can override it."
  },
  {
    "kind": "product",
    "topic": "Log event size statements",
    "authority": "https://aws.amazon.com/about-aws/whats-new/2025/04/amazon-cloudwatch-logs-increases-log-event-size-1-mb/",
    "crossCheck": "https://aws.amazon.com/blogs/compute/more-room-to-build-serverless-services-now-support-payloads-up-to-1-mb/",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "resolved",
    "finding": "The service announcements supersede the 256 KB claims in the CloudTrail page. Exclude the limit and do not infer how CloudTrail handles oversized events.",
    "conflict": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/send-cloudtrail-events-to-cloudwatch-logs.html"
  },
  {
    "kind": "product",
    "topic": "Automated remediation",
    "authority": "https://docs.aws.amazon.com/config/latest/APIReference/API_RemediationConfiguration.html",
    "crossCheck": "https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The AWS Config API specifies when repeated remediation failures trigger an exception for a resource."
  },
  {
    "kind": "product",
    "topic": "Certificate renewal",
    "authority": "https://docs.aws.amazon.com/acm/latest/userguide/dns-renewal-validation.html",
    "crossCheck": "https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html",
    "edition": "AWS service guides for DOP-C02, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The managed renewal guide allows recent exports to count. The DNS renewal question explicitly excludes exportable certificates."
  }
]
```

## Added when questions were rechecked, December 30, 2026

- [Amazon SQS API Reference: SetQueueAttributes](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SetQueueAttributes.html) (fetched 2026-12-30).
- [CodeArtifact User Guide: Copy packages between repositories](https://docs.aws.amazon.com/codeartifact/latest/ug/copy-package.html) (fetched 2026-12-30).
- [CodeArtifact User Guide: Domain policies](https://docs.aws.amazon.com/codeartifact/latest/ug/domain-policies.html) (fetched 2026-12-30).
