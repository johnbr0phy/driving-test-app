# AWS Certified Solutions Architect - Professional (awssap) sources

Every question in this bank is original, written for Tigertest from the SAP-C03 exam guide and AWS
service documentation. No AWS sample questions, Skill Builder practice questions, commercial prep
or exam dumps were used, not even reworded.

## Exam owner: outline and format

- AWS Certified Solutions Architect - Professional (SAP-C03) exam guide, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html, fetched 2026-12-06: 65 scored and 10 unscored questions; multiple choice (one key, three distractors) and multiple response (two or more keys of five or more options); unanswered counts wrong, no guessing penalty; scaled 100 to 1000, 750 to pass, compensatory scoring. Domains: Architecture Design and Implementation Built for the Cloud 25%, Security, Compliance, and Governance 25%, Cost-Optimized Architecture Design 15%, Resilience, Migration, and Business Continuity 15%, Operational Excellence and Automation 20%. Out of scope: in-depth OS knowledge, ML model training and data science, incident forensics, application code.
- AWS Certified Solutions Architect - Professional certification page, https://aws.amazon.com/certification/certified-solutions-architect-professional/, fetched 2026-12-06: 75 questions, 180 minutes, 300 USD, Pearson VUE test center or online proctored, English, Japanese, Korean, Portuguese (Brazil), Simplified Chinese, Spanish (Latin America), 2+ years of experience recommended, valid 3 years.
- SAP-C02 to SAP-C03 comparison, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-comparison.md, fetched 2026-12-06: SAP-C02 in use until November 16, 2026; SAP-C03 in use beginning November 17, 2026; added and removed services and skills.
- SAP-C03 domain pages 1 to 5 (https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.md to -domain5.md) and in-scope services (https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.md), fetched 2026-12-06: task statements and skills used as the blueprint.
- AWS Certification FAQs, https://aws.amazon.com/certification/faqs/, checked 2026-11-10 (for the aws exam): 14-day wait after a failed attempt.

## Blueprint

Per 75-item test: sapCloudNative 7 (task 1.1), sapAiHybrid 6 (1.2 to 1.3), sapNetworkData 6 (1.4 to 1.5),
sapIdentity 10 (2.1 to 2.2), sapGovernance 9 (2.3 to 2.5), sapCost 11 (domain 3), sapResilience 11
(domain 4), sapOps 15 (domain 5) = D1 19, D2 19, D3 11, D4 11, D5 15. 10 choose-two items per test.
Drill-only items: 50. Not modelled: the 10 unscored items, the scaled score, the exam's short-name
help list, the unscored "emerging topics" pretest items.

Deliberately left out across the bank: prices and discount percentages, exact quotas and limits,
SAP-C02-only topics (IoT, end user computing, media services), services closed to new customers as
keys (Application Discovery Service, Migration Hub Refactor Spaces, Audit Manager), and any fact a
writer could not confirm on a fetched AWS page (listed per domain below).

## Service documentation, by domain

### Sources for sapCloudNative.py (SAP-C03 task 1.1)

- SAP-C03 exam guide, domain 1, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.md, fetched 2026-12-06: task 1.1 scope (event-driven, serverless, durable workflows, containers, service mesh, ECR, edge, WebSocket, multi-tenant).
- Lambda durable functions, https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html, fetched 2026-12-06: checkpoint and replay, runs up to one year, waits suspend without compute charges.
- Durable functions or Step Functions, https://docs.aws.amazon.com/lambda/latest/dg/durable-step-functions.html, fetched 2026-12-06: when to pick code-first durable functions over workflows.
- Step Functions workflow types, https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html, fetched 2026-12-06: Standard up to one year and exactly-once; Express five minutes, async at-least-once, no callback or .sync; Express billing by executions, duration and memory.
- API Gateway WebSocket overview, https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-overview.html, fetched 2026-12-06: backends POST to @connections with a connection ID; $connect and $default routes.
- VPC Lattice, https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html, fetched 2026-12-06: EC2, Lambda, ECS, EKS targets; overlapping CIDRs; IAM auth policies; cross-account sharing; pricing dimensions.
- EventBridge Pipes, https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes.html, fetched 2026-12-06: source, filter, enrichment, target; point-to-point.
- SQS FIFO delivery logic, https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html, fetched 2026-12-06: order within a message group, groups processed in parallel.
- SQS exactly-once processing, https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html, fetched 2026-12-06: deduplication ID, content-based deduplication, deduplication interval.
- Kinesis key concepts, https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html, fetched 2026-12-06: partition keys; queue consumers on On-demand streams with no shards, leases or checkpoints.
- EventBridge cross-account, https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html, fetched 2026-12-06: events forwarded by a receiver to a third account are not delivered.
- EventBridge cross-Region, https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html, fetched 2026-12-06: background on bus-to-bus targets.
- EventBridge archive and replay, https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html, fetched 2026-12-06: replay-name field added to replayed events.
- ECS Service Connect, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html, fetched 2026-12-06: Cloud Map namespace across clusters in a Region, short names, metrics, no extra charge.
- ECR lifecycle policies, https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html, fetched 2026-12-06: distractor behavior.
- ECR image scanning, https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html, fetched 2026-12-06: enhanced (Inspector, continuous, OS and language packages) vs basic (OS, on push or manual).
- CloudFront Functions vs Lambda@Edge, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html, fetched 2026-12-06: viewer-only events, no body access, sub-millisecond, millions of RPS vs Lambda@Edge origin events, body access, lower request rate.
- Lambda provisioned concurrency, https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html, fetched 2026-12-06: scheduled scaling with Application Auto Scaling; not on $LATEST; reserved vs provisioned.
- EKS autoscaling, https://docs.aws.amazon.com/eks/latest/userguide/autoscaling.html, fetched 2026-12-06: Auto Mode, Karpenter, Cluster Autoscaler.
- AWS Load Balancer Controller, https://docs.aws.amazon.com/eks/latest/userguide/aws-load-balancer-controller.html, fetched 2026-12-06: Service type LoadBalancer gets an NLB, Ingress or Gateway gets an ALB, legacy provider makes Classic LBs.
- ECS service auto scaling, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html, fetched 2026-12-06: distractor scope.
- Cognito multi-tenant best practices, https://docs.aws.amazon.com/cognito/latest/developerguide/multi-tenant-application-best-practices.html, fetched 2026-12-06: managed login session cookie shared by app clients in one pool.
- Lambda SQS error handling, https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html, fetched 2026-12-06: background, not used for a key.
- SNS FIFO topics, https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html, fetched 2026-12-06: background, not used for a key.
- DynamoDB fine-grained access conditions, https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html, fetched 2026-12-06: background, not used for a key.
- ElastiCache, https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html, fetched 2026-12-06: background, not used for a key.
- Athena partition projection, https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html, fetched 2026-12-06: computes partitions from table properties, avoids catalog lookups and manual partition management.
- VPC peering basics, https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html, fetched 2026-12-06: no peering between VPCs with overlapping CIDR blocks.
- EKS deployment options, https://docs.aws.amazon.com/eks/latest/userguide/eks-deployment-options.html, fetched 2026-12-06: Auto Mode is AWS-managed.

## Not confirmed, left out
- SaaS Lens silo, pool and bridge pages: fetch returned only the landing page, so no tenancy-model items.
- Lambda maximum timeout and SQS delay limits: not fetched, not used.
- Horizontal Pod Autoscaler details: not on fetched pages.
- Aurora row-level security for tenants: not fetched.
- Lambda@Edge exact per-Region request rate: stated only as lower than CloudFront Functions.
- ECR pull through cache, https://docs.aws.amazon.com/AmazonECR/latest/userguide/pull-through-cache.html, fetched 2026-12-06: Docker Hub upstream with a Secrets Manager secret; caches on first pull; checks upstream for a newer tag at least once every 24 hours; repository creation templates only set settings for new repositories.
- ECR private image replication, https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication.html, fetched 2026-12-06: cross-Region and cross-account replication between ECR private registries only.
- Cognito multi-tenant best practices (recheck), https://docs.aws.amazon.com/cognito/latest/developerguide/multi-tenant-application-best-practices.html, fetched 2026-12-06: managed login cookie signs local users in to all app clients in one pool; fixes are per-tenant user pools or API sign-in.

### Sources for sapAiHybrid.py (SAP-C03 tasks 1.2 and 1.3)

- SAP-C03 exam guide, domain 1, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.md, fetched 2026-12-06: scope of tasks 1.2 (AI and ML integration) and 1.3 (hybrid integration).
- SageMaker AI deploy models, https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html, fetched 2026-12-06: real-time, serverless, async and batch options compared.
- SageMaker Serverless Inference, https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html, fetched 2026-12-06: scales to zero, cold starts, no GPU, multi-model endpoints not supported.
- SageMaker Asynchronous Inference, https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html, fetched 2026-12-06: queued requests, large payloads, long processing, S3 input and output, SNS notifications, scale to zero.
- SageMaker multi-model endpoints, https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html, fetched 2026-12-06: many models loaded from S3 into a shared container on one fleet.
- Bedrock knowledge bases, https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html, fetched 2026-12-06: RAG overview.
- How knowledge bases work, https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html, fetched 2026-12-06: ingestion, embeddings, retrieval.
- Knowledge base chunking, https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html, fetched 2026-12-06: default, fixed-size, hierarchical (child for match, parent returned), semantic, none.
- Knowledge base query configuration, https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html, fetched 2026-12-06: metadata filters, number of source chunks.
- Knowledge base data source sync, https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html, fetched 2026-12-06: sync needed after each change, incremental.
- Bedrock cross-Region inference, https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html, fetched 2026-12-06: geographic profiles keep processing in a geography; global profiles route worldwide.
- Bedrock inference profiles, https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html, fetched 2026-12-06: application inference profiles with cost allocation tags for on-demand use.
- Bedrock batch inference, https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html, fetched 2026-12-06: asynchronous jobs from S3 input to S3 output.
- Bedrock prompt caching, https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html, fetched 2026-12-06: read, left to the cost domain.
- AgentCore overview, https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html, fetched 2026-12-06: Runtime, Gateway, Memory, Code Interpreter.
- AgentCore Runtime, https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html, fetched 2026-12-06: microVM session isolation.
- AgentCore Gateway, https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html, fetched 2026-12-06: semantic tool selection across many tools.
- AgentCore Memory, https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html, fetched 2026-12-06: short and long-term memory, extraction strategies.
- Direct Connect resiliency toolkit, https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html, fetched 2026-12-06: maximum, high, development and test models.
- VPN routing types, https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNRoutingTypes.html, fetched 2026-12-06: static vs BGP.
- VPN route priority, https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html, fetched 2026-12-06: Direct Connect BGP over static VPN over BGP VPN; AS path among VPN routes.
- Transit gateway VPN attachments, https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpn-attachments.html, fetched 2026-12-06: ECMP across tunnels on a transit gateway.
- Route 53 Resolver, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html, fetched 2026-12-06: inbound and outbound endpoints, forwarding rules.
- Private hosted zone considerations, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html, fetched 2026-12-06: a forwarding rule for the same domain takes precedence over a private hosted zone.
- DataSync, https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html, fetched 2026-12-06: other clouds such as Azure Blob as sources, encryption in transit, integrity validation.
- Transfer Family, https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html, fetched 2026-12-06: managed SFTP, FTPS, FTP and AS2 into S3 or EFS.
- S3 File Gateway, https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html, fetched 2026-12-06: on-premises file access to S3, distractor scope.
- ECS Anywhere, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-anywhere.html, fetched 2026-12-06: no load balancing or service discovery, no awsvpc; bridge, host, none modes; ECS Exec supported.
- Outposts, https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html, fetched 2026-12-06: needs a connection to the Region.
- Local Zones, https://docs.aws.amazon.com/local-zones/latest/ug/what-is-aws-local-zones.html, fetched 2026-12-06: background, not used for a key.
- EKS deployment options, https://docs.aws.amazon.com/eks/latest/userguide/eks-deployment-options.html, fetched 2026-12-06: Hybrid Nodes with an AWS-managed control plane; EKS Anywhere customer-managed and air-gapped capable.
- Amazon MQ, https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html, fetched 2026-12-06: distractor scope.

## Not confirmed, left out
- Storage Gateway Volume and Tape details: only the docs landing page came back.
- Exact SageMaker async payload and time limits and serverless concurrency caps: worded without figures.
- Prompt caching: left to the cost domain.
- Amazon MQ, Transfer Family SFTP, File Gateway, Outposts and Local Zones items: skipped to avoid repeating existing banks.
- MAC Security in Direct Connect, https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html, fetched 2026-12-06: Layer 2 point-to-point encryption between customer router and Direct Connect device; 10, 100 and 400 Gbps dedicated connections; not on hosted connections.

### Sources for sapNetworkData.py (SAP-C03 tasks 1.4 and 1.5)

- AWS SAP-C03 exam guide, Domain 1, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.md, fetched 2026-12-06: task 1.4 skills 1.4.1 to 1.4.5 and task 1.5 skills 1.5.1 to 1.5.7.
- Share your services through AWS PrivateLink, https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html, fetched 2026-12-06: endpoint service fronted by a Network Load Balancer, consumers create interface endpoints, permissions per principal.
- What is AWS PrivateLink?, https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html, fetched 2026-12-06: private connection to services without internet gateway, NAT, VPN or Direct Connect.
- AWS PrivateLink concepts, https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html, fetched 2026-12-06: consumer initiates the connection; traffic stays on the AWS network; endpoint types.
- What is IPAM?, https://docs.aws.amazon.com/vpc/latest/ipam/what-it-is-ipam.html, fetched 2026-12-06: plan, track and monitor IPs; automatically allocate CIDRs to VPCs by business rules.
- How IPAM works, https://docs.aws.amazon.com/vpc/latest/ipam/how-it-works-ipam.html, fetched 2026-12-06: scopes, pools, allocations.
- Share an IPAM pool using AWS RAM, https://docs.aws.amazon.com/vpc/latest/ipam/share-pool-ipam.html, fetched 2026-12-06: shared pools let other accounts allocate VPC CIDRs; requires IPAM integration with Organizations.
- What is AWS Global Accelerator?, https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html, fetched 2026-12-06: two static anycast IPv4 addresses, endpoints in multiple Regions, reacts instantly to health changes.
- Global Accelerator use cases, https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-benefits-of-migrating.html, fetched 2026-12-06: allowlist fixed addresses once, instant rerouting to next closest Region on failure.
- What is AWS Lake Formation?, https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html, fetched 2026-12-06: column, row and cell permissions across Athena, Redshift Spectrum, EMR, Glue; LF-Tags; cross-account sharing.
- Using Amazon Aurora Global Database, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html, fetched 2026-12-06: read-only secondary Regions, replication latency typically under a second, switchover and failover, Aurora MySQL and PostgreSQL only.
- Egress-only internet gateway, https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html, fetched 2026-12-06: outbound-only IPv6, route ::/0, no security group association.
- IPv6 support for your VPC, https://docs.aws.amazon.com/vpc/latest/userguide/vpc-migrate-ipv6.html, fetched 2026-12-06: dual-stack; IPv4 cannot be disabled.
- Add IPv6 support for your VPC, https://docs.aws.amazon.com/vpc/latest/userguide/vpc-migrate-ipv6-add.html, fetched 2026-12-06: associate IPv6 CIDR with VPC and /64 per subnet; private subnets route to egress-only gateway because NAT gateways do not support IPv6.
- Choosing a routing policy, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html, fetched 2026-12-06: list of Route 53 routing policies.
- Geolocation routing, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html, fetched 2026-12-06: route by continent, country or US state; limit content to locations with distribution rights.
- What is AWS Network Firewall?, https://docs.aws.amazon.com/network-firewall/latest/developerguide/what-is-aws-network-firewall.html, fetched 2026-12-06: stateful firewall, allowlist trusted domains, domain-based filtering, transit gateway attachments, Firewall Manager.
- How VPC peering connections work, https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html, fetched 2026-12-06: no transitive peering; no overlapping CIDRs.
- What is AWS Transit Gateway?, https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html, fetched 2026-12-06: hub for VPCs and on-premises networks, VPN and Direct Connect gateway attachments.
- DynamoDB Accelerator (DAX), https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html, fetched 2026-12-06: microsecond eventually consistent reads, API-compatible, minimal code change, not for strongly consistent reads.
- Amazon Redshift Spectrum, https://docs.aws.amazon.com/redshift/latest/dg/c-using-spectrum.html, fetched 2026-12-06: query S3 files without loading into Redshift tables.
- What is AWS Clean Rooms?, https://docs.aws.amazon.com/clean-rooms/latest/userguide/what-is.html, fetched 2026-12-06: analyze collective datasets without revealing underlying data; analysis rules.
- Multi-AZ deployments for Amazon RDS, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html, fetched 2026-12-06: Multi-AZ DB instance standby gives failover but no reads.
- Working with DB instance read replicas, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html, fetched 2026-12-06: asynchronous read-only copies for read scaling; standby replica is synchronous and cannot serve reads.
- Infrastructure security in Amazon VPC, https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html, fetched 2026-12-06: security groups allow-only and stateful; network ACLs allow and deny, subnet level, stateless.
- AWS WAF rate-based rule statements, https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html, fetched 2026-12-06: counts requests per aggregation and rate limits when too fast.
- What is a Gateway Load Balancer?, https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html, fetched 2026-12-06: third-party virtual appliances, layer 3, all ports, GENEVE 6081, GWLB endpoints as route next hop.
- Query Apache Iceberg tables (Athena), https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg.html, fetched 2026-12-06: record-level insert, update, delete, time travel; Glue catalog only.
- What is Amazon MSK?, https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html, fetched 2026-12-06: open-source Kafka, existing apps work without code changes.
- What is FSx for Windows File Server?, https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html, fetched 2026-12-06: SMB, Microsoft Active Directory authentication.
- What is Amazon EFS?, https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html, fetched 2026-12-06: NFSv4 shared storage for EC2, ECS, EKS, Lambda, Fargate; Windows EC2 not supported.
- What is Amazon AppFlow?, https://docs.aws.amazon.com/appflow/latest/userguide/what-is-appflow.html, fetched 2026-12-06: SaaS to AWS data flows (fetched, not used in an item).

## Not confirmed, left out
- PrivateLink working with overlapping consumer and provider CIDRs (no fetched page states it), so no item relies on it.
- Global Accelerator UDP support for standard accelerators (not stated on fetched pages); the item avoids protocols.
- WAF attachment targets and Amazon MQ engine list (removed from explanations).
- AWS WAF IP set match, https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-ipset-match.html, fetched 2026-12-06: inspects the web request origin IP by default, or a forwarded IP header.
- AWS WAF forwarded IP addresses, https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-forwarded-ip-address.html, fetched 2026-12-06: behind proxies or load balancers the request origin is the last proxy, not the client.

### Sources for sapIdentity.py (SAP-C03 tasks 2.1 and 2.2)

- AWS SAP-C03 exam guide, Domain 2, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain2.md, fetched 2026-12-06: task 2.1 skills 2.1.1 to 2.1.5 and task 2.2 skills 2.2.1 to 2.2.4.
- Provision users and groups using SCIM, https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-automatically.html, fetched 2026-12-06: SCIM v2.0 automatic provisioning into IAM Identity Center; manual provisioning otherwise.
- Amazon Cognito identity pools, https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-identity.html, fetched 2026-12-06: temporary AWS credentials via IAM roles, session tags, AssumeRoleWithWebIdentity.
- Amazon Cognito user pools, https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools.html, fetched 2026-12-06: user directory, sign-up, Google and Apple sign-in, MFA, managed login.
- The confused deputy problem, https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html, fetched 2026-12-06: sts:ExternalId in trust policy, vendor-issued unique ID.
- Permissions boundaries for IAM entities, https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html, fetched 2026-12-06: maximum permissions, iam:PermissionsBoundary condition for delegated creation.
- EKS Pod Identity, https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html, fetched 2026-12-06: role per service account, no OIDC provider, pods.eks.amazonaws.com principal reusable across clusters.
- What is IAM Roles Anywhere?, https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html, fetched 2026-12-06: X.509 certificates from your CA as trust anchor, temporary credentials, no long-term credentials.
- Rotate AWS KMS keys, https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html, fetched 2026-12-06: automatic rotation for symmetric AWS_KMS-origin customer managed keys, default 365 days, key ID unchanged, old material kept.
- What is AWS CloudHSM?, https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html, fetched 2026-12-06: single-tenant FIPS-validated HSMs, user management outside IAM, PKCS #11.
- What is AWS Private CA?, https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html, fetched 2026-12-06: private root and subordinate CAs issuing certificates for TLS and authentication.
- ABAC authorization, https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html, fetched 2026-12-06: principal tag matches resource tag, fewer policies, no edits for new projects.
- Permission sets, https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html, fetched 2026-12-06: permission set creates managed roles in each assigned account.
- Policies and permissions in IAM, https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html, fetched 2026-12-06: session policies limit sessions; SCPs and RCPs do not grant; VPC endpoint policies as data perimeter boundary.
- Using IAM Access Analyzer, https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html, fetched 2026-12-06: external access with zone of trust, unused access, custom policy checks for new access, policy generation.
- Control access to VPC endpoints using endpoint policies, https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-access.html, fetched 2026-12-06: endpoint policy controls principals and resources through the endpoint; default full access.
- What is AWS Verified Access?, https://docs.aws.amazon.com/verified-access/latest/ug/what-is-verified-access.html, fetched 2026-12-06: no VPN, each request evaluated with identity and device data.
- Asymmetric keys in AWS KMS, https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html, fetched 2026-12-06: ML-DSA keys for signing; ML-KEM keys for encapsulating shared secrets.
- Hybrid post-quantum TLS with AWS KMS, https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html, fetched 2026-12-06: ECDH plus ML-KEM key exchange, harvest now decrypt later.
- Multi-Region keys in AWS KMS, https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html, fetched 2026-12-06: same key ID and material, decrypt in another Region without cross-Region call; not in custom key stores.
- Allowing users in other accounts to use a KMS key, https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html, fetched 2026-12-06: needs both key policy in owner account and IAM policy in external account.
- Create an OIDC identity provider in IAM, https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html, fetched 2026-12-06: trust external OIDC IdP, role for temporary credentials, aud claim.
- Manage your identity source, https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source.html, fetched 2026-12-06: one source; external IdP, on-premises or AWS managed AD, or Identity Center directory; Simple AD not supported.
- AWS CloudHSM key stores, https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html, fetched 2026-12-06: KMS key material in your cluster, works with integrated services; no automatic rotation, multi-Region or imported keys.
- IAM global condition keys, https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html, fetched 2026-12-06: aws:PrincipalOrgID in resource policies; aws:ResourceOrgID in identity policies.

## Not confirmed, left out
- The data perimeter whitepaper objectives table (page returned only its title); the perimeter item relies on the condition-key reference instead.
- AD Connector by name as the Identity Center AD option (fetched page says only on-premises or AWS managed AD), so the key says "Existing AD".
- ACM public certificate exportability and TLS 1.3 specifics, STS GetSessionToken details, Macie scope: no items or explanations rely on them.
- Rotate AWS KMS keys, https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html, fetched 2026-12-06: automatic rotation with a custom rotation period, default 365 days; key ID unchanged; on-demand rotation; alias to a new key is manual rotation.

### Sources for sapGovernance.py (SAP-C03 tasks 2.3, 2.4, 2.5)

- SAP-C03 domain 2, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain2.md, fetched 2026-12-06: task statements 2.3 to 2.5 and their skills.
- Service control policies, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html, fetched 2026-12-06: SCPs grant nothing, skip the management account and service-linked roles, apply to member root users and delegated admin accounts.
- Resource control policies, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html, fetched 2026-12-06: RCPs limit access to member account resources, including by outside principals; supported services.
- RCP examples, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps_examples.html, fetched 2026-12-06: example data perimeter use cases (page links to GitHub for JSON).
- Organization trail, https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html, fetched 2026-12-06: covers all and new member accounts; members cannot delete, stop or change it.
- Log file integrity validation, https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html, fetched 2026-12-06: hourly digest files, SHA-256 hashing, RSA signing, detects changed or deleted files.
- Config aggregator, https://docs.aws.amazon.com/config/latest/developerguide/aggregate-data.html, fetched 2026-12-06: read-only multi-account, multi-Region view; cannot deploy rules.
- Conformance packs, https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html, fetched 2026-12-06: rules plus remediation as one entity, deployable across an organization.
- Security Lake, https://docs.aws.amazon.com/security-lake/latest/userguide/what-is-security-lake.html, fetched 2026-12-06: sources (CloudTrail, VPC Flow Logs, Route 53 Resolver and more), OCSF and Parquet in your S3, rollup Regions.
- Security Hub CSPM, https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html, fetched 2026-12-06: controls run as service-linked Config rules so Config must be on; takes GuardDuty, Inspector and Macie findings.
- Security Hub central configuration, https://docs.aws.amazon.com/securityhub/latest/userguide/central-configuration-intro.html, fetched 2026-12-06: now legacy; not keyed.
- GuardDuty with Organizations, https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html, fetched 2026-12-06: delegated admin is per Region, same account in every Region, members added without invitations.
- Control Tower controls, https://docs.aws.amazon.com/controltower/latest/userguide/controls.html, fetched 2026-12-06: preventive, detective and proactive behavior; guidance levels.
- Control behavior, https://docs.aws.amazon.com/controltower/latest/controlreference/control-behavior.html, fetched 2026-12-06: proactive controls are CloudFormation hooks checked before provisioning.
- Region deny, https://docs.aws.amazon.com/controltower/latest/userguide/region-deny.html, fetched 2026-12-06: global services such as IAM and Organizations exempt; home Region cannot be denied.
- Account Factory, https://docs.aws.amazon.com/controltower/latest/userguide/account-factory.html, fetched 2026-12-06: account provisioning and enrollment requirements.
- RAM sharing, https://docs.aws.amazon.com/ram/latest/userguide/getting-started-sharing.html, fetched 2026-12-06: sharing within an organization needs no invitations once enabled.
- VPC sharing, https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html, fetched 2026-12-06: owner and participants in one organization; participants manage their own resources.
- VPC sharing responsibilities, https://docs.aws.amazon.com/vpc/latest/userguide/vpc-share-limitations.html, fetched 2026-12-06: only the owner manages route tables, NACLs, gateways and subnets.
- Amazon Inspector, https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html, fetched 2026-12-06: continuous scans of EC2, ECR images and Lambda; delegated admin with auto-enable.
- Patch Manager, https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager.html, fetched 2026-12-06: Quick Setup patch policies span accounts and Regions; Host Management scans only; maintenance windows and Patch now are per account-Region.
- AWS Artifact, https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html, fetched 2026-12-06: SOC, ISO, PCI reports and agreements for one account or the organization.
- AWS Audit Manager, https://docs.aws.amazon.com/audit-manager/latest/userguide/what-is.html, fetched 2026-12-06: evidence collection; no longer open to new customers (used only as a distractor).
- Amazon Macie, https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html, fetched 2026-12-06: sensitive data discovery in S3.
- S3 Object Lock, https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html, fetched 2026-12-06: compliance mode binds even root; governance bypass permission; legal hold removal permission.
- S3 replication, https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html, fetched 2026-12-06: Same-Region Replication to other accounts for data sovereignty.
- CloudWatch Logs masking, https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html, fetched 2026-12-06: account-level data protection policies cover future log groups; logs:Unmask.
- Threat modeling, https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/sec_securely_operate_threat_model.html, fetched 2026-12-06: start early, Threat Composer, machine-readable threat model.
- Tag policies, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html, fetched 2026-12-06: enforcement scope (background only, no item keyed).
- Bedrock Guardrails, https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html, fetched 2026-12-06: filter types including Automated Reasoning.
- Guardrails enforcements, https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html, fetched 2026-12-06: Organizations Bedrock policy, numeric version, resource policy with bedrock:ApplyGuardrail, Automated Reasoning unsupported.
- Model invocation logging, https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html, fetched 2026-12-06: off by default; full request and response to CloudWatch Logs or S3.
- AgentCore Identity, https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html, fetched 2026-12-06: token vault, OAuth providers.
- AgentCore Identity overview, https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-overview.html, fetched 2026-12-06: authorization code grant for user consent, client credentials grant.
- AgentCore Identity features, https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/key-features-and-benefits.html, fetched 2026-12-06: KMS-encrypted token vault, no secrets in agent code.
- Step Functions integration patterns, https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html, fetched 2026-12-06: .waitForTaskToken, SendTaskSuccess and SendTaskFailure, heartbeat, Standard only.
- Step Functions workflow types, https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html, fetched 2026-12-06: Standard up to one year, Express up to five minutes.
- Cross-Region inference, https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html, fetched 2026-12-06: geographic profiles stay in the geography; global profiles route worldwide.

## Not confirmed, left out
- Region-deny SCP JSON (the Organizations examples page only links to GitHub).
- Audit Manager as a key (closed to new customers).
- Security Hub central configuration as the recommended option (now legacy).
- Which S3 actions the Control Tower Region deny control exempts (S3 not used as an option).
- Macie automated sensitive data discovery, https://docs.aws.amazon.com/macie/latest/user/discovery-asdd.html, fetched 2026-12-06: continual sampling of S3 buckets, including member accounts' buckets for the Macie administrator of an organization.
- Guardrails enforcements (recheck), https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html, fetched 2026-12-06: steps are guardrail in management account, numeric version, resource-based policy granting bedrock:ApplyGuardrail, member IAM permissions, enable Bedrock policy type, attach policy; no logging step; Automated Reasoning unsupported.

### Sources for sapCost.py (SAP-C03 tasks 3.1 to 3.4)

- SAP-C03 domain 3, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain3.md, fetched 2026-12-06: task statements 3.1 to 3.4 and their skills.
- Savings Plans overview, https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html, fetched 2026-12-06: plan types and 1 or 3 year terms.
- Savings Plans types, https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html, fetched 2026-12-06: Compute covers EC2, Fargate, Lambda; Database covers Aurora, RDS, DynamoDB, ElastiCache, DocumentDB, Neptune, Keyspaces, Timestream, DMS, OpenSearch; SageMaker AI plan.
- Step Functions workflow types, https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html, fetched 2026-12-06: Standard bills per state transition; Express by executions, duration and memory, up to five minutes.
- Compute Optimizer, https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html, fetched 2026-12-06: 14-day default lookback, 93 days with enhanced infrastructure metrics.
- Fargate capacity providers, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-capacity-providers.html, fetched 2026-12-06: base and weight, two-minute warning, Spot tasks not replaced with on-demand.
- Spot allocation strategies, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-allocation-strategy.html, fetched 2026-12-06: price-capacity-optimized recommended; lowest-price not recommended.
- Scheduled scaling, https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html, fetched 2026-12-06: scaling at set times for predictable load.
- Capacity Reservations, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html, fetched 2026-12-06: capacity without discount; combine with Savings Plans or Regional RIs.
- Lambda architectures, https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html, fetched 2026-12-06: arm64 better price performance; packages must be arm64 compatible.
- Bedrock batch inference, https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html, fetched 2026-12-06: background for Bedrock cost options (no item keyed).
- Bedrock prompt caching, https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html, fetched 2026-12-06: background (no item keyed, already in other banks).
- Bedrock service tiers, https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html, fetched 2026-12-06: Flex, Priority, Standard, Reserved via service_tier.
- Bedrock pricing, https://aws.amazon.com/bedrock/pricing/, fetched 2026-12-06: Flex is discounted with longer processing; Priority is premium.
- Cross-Region inference, https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html, fetched 2026-12-06: background on profile pricing (no item keyed here).
- Application inference profiles, https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-create.html, fetched 2026-12-06: tags on profiles to track cost.
- SageMaker inference cost optimization, https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html, fetched 2026-12-06: background (no item keyed).
- CloudFront Origin Shield, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html, fetched 2026-12-06: extra cache layer, fewer origin requests, suits on-premises origins and global viewers.
- Gateway endpoints, https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html, fetched 2026-12-06: S3 and DynamoDB, no charge.
- NAT gateway pricing, https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html, fetched 2026-12-06: per hour and per GB; NAT gateway per AZ avoids cross-AZ charges; use endpoints.
- Transit Gateway pricing, https://aws.amazon.com/transit-gateway/pricing/, fetched 2026-12-06: per attachment hour and per GB processed, charged to the sender's attachment owner.
- PrivateLink pricing, https://aws.amazon.com/privatelink/pricing/, fetched 2026-12-06: interface endpoints billed per AZ hour and per GB.
- VPC peering, https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html, fetched 2026-12-06: no charge to create; same-AZ transfer free; cross-AZ and cross-Region charged.
- DynamoDB global tables, https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html, fetched 2026-12-06: replica Regions.
- Global tables billing, https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/global-tables-billing.html, fetched 2026-12-06: replicated writes billed in each Region; no cross-Region transfer fee for replication.
- S3 replication, https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html, fetched 2026-12-06: replicas into another storage class, RTC 15-minute SLA, Batch Replication for existing objects.
- Cost allocation tags, https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html, fetched 2026-12-06: management account activates tags; up to 24 hours.
- Cost categories, https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html, fetched 2026-12-06: rules by account, tag, service and more; used in Cost Explorer.
- Split cost allocation data, https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html, fetched 2026-12-06: EKS pods and ECS tasks by CPU and memory, in CUR exports.
- Data Exports, https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html, fetched 2026-12-06: CUR 2.0 to S3 with SQL column selection.
- Budget actions, https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html, fetched 2026-12-06: background (no item keyed).
- Cost Anomaly Detection, https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html, fetched 2026-12-06: detects spikes, not a cost split (distractor only).
- Tag policies, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html, fetched 2026-12-06: standardize and enforce tags; do not activate cost allocation tags.
- S3 Intelligent-Tiering, https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html, fetched 2026-12-06: background (distractor only).
- EFS lifecycle, https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html, fetched 2026-12-06: move to IA after days without access; back to Standard on first access.
- EBS General Purpose volumes, https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html, fetched 2026-12-06: background (gp3 already in other banks, no item keyed).
- DynamoDB capacity modes, https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html, fetched 2026-12-06: background (no item keyed).
- DynamoDB table classes, https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.TableClasses.html, fetched 2026-12-06: background (no item keyed).
- Aurora storage, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html, fetched 2026-12-06: I/O-Optimized has no I/O charges at higher instance and storage prices.
- Aurora Serverless v2, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html, fetched 2026-12-06: scales to 0 ACUs with auto-pause; fits dev and test.
- RDS reserved DB instances, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html, fetched 2026-12-06: size flexibility engines, not SQL Server or Oracle License Included.
- AWS Backup plan options, https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html, fetched 2026-12-06: 90 days minimum in cold storage; retention at least 90 days past the transition.
- Data Lifecycle Manager, https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lifecycle.html, fetched 2026-12-06: background (no item keyed).
- EFS lifecycle (recheck), https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html, fetched 2026-12-06: transition into IA and into Archive; by default files stay in IA or Archive when accessed; On first access back to Standard advised for fastest latency.
- CloudWatch Logs log classes, https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html, fetched 2026-12-06: Essentials has lower ingestion price, keeps Insights, drops metric and subscription filters; class fixed at creation.

## Not confirmed, left out
- All prices and discount percentages.
- Any claim that tag activation is not retroactive (a backfill feature exists).
- SageMaker Serverless payload and timeout limits (so no serverless vs asynchronous item).
- Whether DLM versus AWS Backup has different service fees (no snapshot-tool item).
- Global tables billing (recheck), https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/global-tables-billing.html, fetched 2026-12-06: rWRU/rWCU charged in every replica Region; no cross-Region data transfer fee for replication; restore charge when adding a replica.
- DynamoDB on-demand pricing, https://aws.amazon.com/dynamodb/pricing/on-demand/, fetched 2026-12-06: replica storage billed per Region; table restore charge when adding a Region.
- RDS reserved DB instances (recheck), https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html, fetched 2026-12-06: size flexibility for Db2, MariaDB, MySQL, Oracle BYOL and PostgreSQL; not SQL Server or Oracle License Included; applies to Single-AZ and Multi-AZ.

### Sources for sapResilience.py (SAP-C03 domain 4)

- SAP-C03 exam guide, domain 4, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain4.md, fetched 2026-12-06: tasks 4.1 to 4.3 and skills; "AWS Transform MGN [previously known as AWS Application Migration Service]".
- What Is AWS Transform MGN?, https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html, fetched 2026-12-06: current name AWS Transform MGN; continuous block-level replication, cutover in minutes; applications and waves for bulk launch, cutover, archive; test vs cutover instances; finalize cutover stops replication; staging area subnet.
- What is AWS Application Discovery Service?, https://docs.aws.amazon.com/application-discovery/latest/userguide/what-is-appdiscovery.html, fetched 2026-12-06: no longer open to new customers, AWS Transform recommended instead; agent collects network connections.
- What is AWS Transform?, https://docs.aws.amazon.com/transform/latest/userguide/what-is-service.html, fetched 2026-12-06: discovery, dependency mapping, migration waves, server rehost, mainframe and .NET modernization.
- Modernization of mainframe applications (AWS Transform), https://docs.aws.amazon.com/transform/latest/userguide/transform-app-mainframe.html, fetched 2026-12-06: COBOL/PL/I analysis, documentation, domain decomposition, wave planning, COBOL to Java refactor.
- Creating tasks for ongoing replication using AWS DMS, https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html, fetched 2026-12-06: full load plus CDC vs CDC only; CDC reads transaction logs; views only with full-load-only tasks.
- What is AWS DataSync?, https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html, fetched 2026-12-06: NFS/SMB/HDFS/object sources, S3/EFS/FSx targets, encryption and integrity validation.
- Strangler fig pattern, https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html, fetched 2026-12-06: proxy layer, incremental replacement, big bang risk; Refactor Spaces closed to new customers.
- Disaster recovery options in the cloud, https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html, fetched 2026-12-06: four strategies; pilot light vs warm standby; data plane vs control plane; ARC routing control vs weights and traffic dials; scheduled restores; IaC and golden AMIs; Auto Scaling is control plane; caution on automatic failover; Elastic Disaster Recovery uses pilot light.
- What is Elastic Disaster Recovery?, https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html, fetched 2026-12-06: staging area with low-cost storage, drills, recovery in minutes, failback.
- What is AWS Resilience Hub?, https://docs.aws.amazon.com/resilience-hub/latest/userguide/what-is.html, fetched 2026-12-06: resilience goals, assessments, FIS experiments.
- AWS Resilience Hub concepts, https://docs.aws.amazon.com/resilience-hub/latest/userguide/concepts-terms.html, fetched 2026-12-06: resiliency policy RTO/RPO per disruption type (application, infrastructure, AZ, Region), drift, SOPs.
- What is ARC?, https://docs.aws.amazon.com/r53recovery/latest/dg/what-is-route53-recovery.html, fetched 2026-12-06: zonal shift (manual), zonal autoshift (AWS-started), routing control with safety rules, readiness check not for the failover path.
- How AWS Global Accelerator works, https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html, fetched 2026-12-06: static anycast IPs, ALB/NLB endpoints in multiple Regions, health-based failover, traffic dials.
- Active-active and active-passive failover, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-types.html, fetched 2026-12-06: failover routing policy, evaluate target health.
- Using switchover or failover in Aurora Global Database, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html, fetched 2026-12-06: switchover RPO 0 for planned moves; failover may lose data.
- Managing AWS Backup resources across multiple accounts, https://docs.aws.amazon.com/aws-backup/latest/devguide/manage-cross-account.html, fetched 2026-12-06: backup policies with OU override, cross-account monitoring, cross-account backup.
- AWS Backup Vault Lock, https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html, fetched 2026-12-06: governance vs compliance mode, grace time, immutable after grace time even for root and AWS.
- Logically air-gapped vault, https://docs.aws.amazon.com/aws-backup/latest/devguide/logicallyairgappedvault.html, fetched 2026-12-06: compliance-mode lock, RAM sharing, restore via multi-party approval if owning account is inaccessible.
- Locking objects with Object Lock, https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html, fetched 2026-12-06: compliance vs governance, legal hold when duration is unknown, versioning required.
- Amazon EBS snapshot lock and concepts, https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshot-lock.html and https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-concepts.html, fetched 2026-12-06: governance vs compliance, cooling-off period, no deletion while locked.
- What is AWS FIS?, https://docs.aws.amazon.com/fis/latest/userguide/what-is.html, fetched 2026-12-06: experiment templates, actions, targets, CloudWatch alarm stop conditions.
- Planning your AWS FIS experiments, https://docs.aws.amazon.com/fis/latest/userguide/getting-started-planning.html, fetched 2026-12-06: steady state, hypothesis, start in test.
- AZ Availability: Power Interruption, https://docs.aws.amazon.com/fis/latest/userguide/az-availability-scenario.html, fetched 2026-12-06: simulates full AZ power loss; ships with no stop conditions.
- What is AWS Transform? (recheck), https://docs.aws.amazon.com/transform/latest/userguide/what-is-service.html, fetched 2026-12-06: discovery of on-premises inventory, dependencies, prioritized migration waves.
- What Is AWS Migration Hub?, https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html, fetched 2026-12-06: no longer open to new customers as of November 7, 2025; AWS Transform suggested.
- AWS Systems Manager Inventory, https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-inventory.html, fetched 2026-12-06: collects only metadata from managed nodes; no dependency mapping or wave planning.
- S3 Multi-Region Access Point failover controls, https://docs.aws.amazon.com/AmazonS3/latest/userguide/MrapFailover.html, fetched 2026-12-06: active-passive routing, GET and PUT shift to the active bucket, two-way CRR keeps buckets in sync.
- CloudFront origin failover, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html, fetched 2026-12-06: fails over only for GET, HEAD and OPTIONS.
- Strangler fig pattern, https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html, fetched 2026-12-06: proxy layer such as API Gateway routes calls to monolith or new service by API URL; big bang is risky.
- Migration Evaluator, https://aws.amazon.com/migration-evaluator/, fetched 2026-12-06: data-driven business case with projected costs, right-sizing and licensing options; footprint snapshot can show server dependencies; no wave planning mentioned.

Not confirmed, left out: multi-cluster EKS specifics (no EKS multi-cluster page fetched; the one container item uses only Global Accelerator and Route 53 facts); Elastic Disaster Recovery RPO/RTO figures; Resilience Hub CI/CD integration details; AWS Backup restore testing feature.

### Sources for sapOps.py (SAP-C03 domain 5)

- SAP-C03 exam guide, domain 5, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain5.md, fetched 2026-12-06: tasks 5.1 to 5.4 and skills.
- What are CloudFormation Hooks?, https://docs.aws.amazon.com/cloudformation-cli/latest/hooks-userguide/what-is-cloudformation-hooks.html, fetched 2026-12-06: check resources, stacks, change sets before provisioning; fail or warn; Guard, Lambda, Control Tower proactive controls.
- Aspects (CDK v2), https://docs.aws.amazon.com/cdk/v2/guide/aspects.html, fetched 2026-12-06: visitor over constructs at synthesis; Annotations addError blocks deploy.
- Dynamic references, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html (plus -ssm-secure-strings and -secretsmanager subpages), fetched 2026-12-06: only the reference stored, values never returned by API; resolved at resource create/update; not in custom resources.
- StackSets concepts, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html, fetched 2026-12-06: self vs service-managed permissions, automatic deployment to new OU accounts, failure tolerance, max concurrent accounts.
- Remediating noncompliant resources, https://docs.aws.amazon.com/config/latest/developerguide/remediation.html, fetched 2026-12-06: Config remediation runs SSM Automation documents.
- Detect drift on a stack, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html, fetched 2026-12-06: compares live properties with template.
- Rotate Secrets Manager secrets, https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html, fetched 2026-12-06: managed and Lambda rotation (background only).
- Create a pipeline that uses resources from another account, https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html, fetched 2026-12-06: customer managed KMS key, bucket policy, cross-account role; aliases resolve only in owning account.
- Deployment configurations in CodeDeploy, https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html, fetched 2026-12-06: Lambda/ECS canary, linear, all-at-once names; NLB allows only ECSAllAtOnce; EC2 OneAtATime, HalfAtATime, AllAtOnce.
- Redeploy and roll back a deployment, https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html, fetched 2026-12-06: automatic rollback on failure or monitoring threshold, set on deployment group or deployment.
- Scan images for vulnerabilities in ECR, https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html, fetched 2026-12-06: basic (OS, on push/manual) vs enhanced (Inspector, OS and language packages, continuous).
- Signing images in ECR, https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-signing.html, fetched 2026-12-06: managed signing on push with AWS Signer (recommended) vs manual Notation CLI.
- Evaluate Bedrock resources, https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html, fetched 2026-12-06: programmatic, human worker, LLM-as-a-judge with explanations, RAG evaluation.
- ECS deployment circuit breaker, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html, fetched 2026-12-06: rolling updates only; rollback to last COMPLETED deployment.
- CloudWatch cross-account observability, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html, fetched 2026-12-06: monitoring and source accounts, OAM sinks and links, metrics, logs, traces.
- Cross-account log data sharing with subscriptions (Kinesis), https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions-Kinesis.html, fetched 2026-12-06: destination in receiver, subscription filter in sender.
- Container Insights, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContainerInsights.html, fetched 2026-12-06: amazon-cloudwatch-observability add-on; cluster/node/pod/container metrics.
- Synthetics canaries, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html, fetched 2026-12-06: scheduled scripts, as often as once a minute, headless browser.
- CloudWatch RUM, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM.html, fetched 2026-12-06: real user client-side performance and errors via snippet.
- Service level objectives, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html, fetched 2026-12-06: period vs request-based SLOs, burn rate, long plus 1/12 short window composite alarm.
- Create a composite alarm, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html, fetched 2026-12-06: rule over child alarm states.
- ADOT and X-Ray, https://docs.aws.amazon.com/xray/latest/devguide/xray-services-adot.html, fetched 2026-12-06: AWS distribution of OpenTelemetry sending to X-Ray, CloudWatch and others.
- CloudWatch anomaly detection, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html, fetched 2026-12-06: models hourly, daily, weekly patterns; band alarms.
- Predictive scaling, https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html, fetched 2026-12-06: forecasts cyclical load, scales ahead, suits long init.
- Target tracking scaling, https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html, fetched 2026-12-06: do not edit managed alarms; SQS messages visible unsuitable; predefined metrics.
- Health checks for Auto Scaling instances, https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html, fetched 2026-12-06: EC2 vs ELB checks, replacement of unhealthy instances.
- Lambda async error handling, https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html, fetched 2026-12-06: retries, DLQ for discarded events, on-failure destination.
- Service Quotas CloudWatch alarms, https://docs.aws.amazon.com/servicequotas/latest/userguide/configure-cloudwatch.html, fetched 2026-12-06: alarm on quota utilization.
- Retry with backoff pattern, https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html, fetched 2026-12-06: transient errors, growing waits, idempotency.
- Circuit breaker pattern, https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html, fetched 2026-12-06: open circuit fails immediately; test after timeout.
- Patch Manager, https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager.html, fetched 2026-12-06: Quick Setup patch policy recommended, org-wide; maintenance window is one account and Region.
- ECS services, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html, fetched 2026-12-06: scheduler replaces stopped or unhealthy tasks.
- What is EventBridge?, https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html, fetched 2026-12-06: buses, rules, targets (background only).
- Lambda weighted alias, https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html, fetched 2026-12-06: alias splits traffic between two versions; CodeDeploy with SAM manages gradual shift and rollback.
- API Gateway canary release, https://docs.aws.amazon.com/apigateway/latest/developerguide/canary-release.html, fetched 2026-12-06: canary share of stage traffic; promoted after metrics are reviewed, no alarm rollback described.
- CloudWatch RUM, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM.html, fetched 2026-12-06: page load times and client errors from real sessions; X-Ray active tracing links page requests to backend traces.
- Using Internet Monitor, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-InternetMonitor.html, fetched 2026-12-06: internet performance and availability by location and ASN from AWS connectivity data.
- Timeouts, retries and backoff with jitter (Builders' Library), https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter, fetched 2026-12-06: retry at a single point in the stack, retries at each layer multiply, jitter, limit retries, idempotency.
- cloudformation-stack-drift-detection-check, https://docs.aws.amazon.com/config/latest/developerguide/cloudformation-stack-drift-detection-check.html, fetched 2026-12-06: runs DetectStackDrift, NON_COMPLIANT when DRIFTED, configuration change and periodic triggers.
- CloudFormation dynamic references, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html, fetched 2026-12-06: secure values not supported in custom resources.
- Secrets Manager dynamic references, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references-secretsmanager.html, fetched 2026-12-06: value retrieved only on resource create or an update that changes the resource; updating only the secret does not change the resource.
- Stack policies, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html, fetched 2026-12-06: apply only during stack updates; Update:Replace and Update:Delete actions.
- DeletionPolicy attribute, https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html, fetched 2026-12-06: Retain keeps resources on stack delete or removal; does not apply to replacement during updates.
- Termination protection, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html, fetched 2026-12-06: applies only to attempts to delete stacks.
- Import resources into a stack, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resource-import.html and https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources-manually.html, fetched 2026-12-06: import existing resources without delete and recreate via a change set; each imported resource needs a DeletionPolicy; import creates no new resources.
- Circuit breaker pattern, https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html, fetched 2026-12-06: open circuit returns immediate failure; retries during long failures consume threads and add load; expiry then test.
- Metric math functions, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html, fetched 2026-12-06: SERVICE_QUOTA returns the service quota for a usage metric, used to alarm as usage approaches the quota.
- Scanning ECR images with Inspector, https://docs.aws.amazon.com/inspector/latest/user/scanning-ecr.html, fetched 2026-12-06: enhanced scanning covers OS and language packages; continuous scanning rescans on push and when a relevant new CVE is added, for images pushed or in use within the re-scan duration; on push scans only at push.
- Canaries and X-Ray tracing, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html, fetched 2026-12-06: active X-Ray tracing for Puppeteer and Java canaries; canary appears as a client node on the trace map.
- Route 53 health check status, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html, fetched 2026-12-06: requests to one endpoint every 10 or 30 seconds; status code and optional string match in the response body.
- Application Signals, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Monitoring-Sections.html, fetched 2026-12-06: collects metrics and traces from instrumented services on EC2, ECS, EKS, Lambda; SLOs; works with RUM and Synthetics but does not replace them.
- Evaluate Bedrock resources (recheck), https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html, fetched 2026-12-06: programmatic jobs compute metrics; judge model scores and explains each response; human worker jobs use your own staff.
- The confused deputy problem (recheck, used by sapIdentity.py), https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html, fetched 2026-12-06: external ID must be unique among the vendor's customers and controlled by the vendor, not its customers.

Not confirmed, left out: CodeCommit open-to-new-customers status (page did not say; no CodeCommit item written); Systems Manager Automation rate controls (page returned empty); exact CloudFormation Hook invocation points; EventBridge cross-account delivery; jitter specifics (pattern page links out); Config conformance packs and retry settings.
