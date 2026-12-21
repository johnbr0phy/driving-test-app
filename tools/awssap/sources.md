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
(domain 4), sapOps 15 (domain 5) = D1 19, D2 19, D3 11, D4 11, D5 15. 8 choose-two and 2 choose-three items per test.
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

- DNS64 and NAT64, https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html, fetched 2026-12-06: a NAT gateway translates IPv6 to IPv4 (NAT64).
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
- Amazon EFS pricing, https://aws.amazon.com/efs/pricing/, fetched 2026-12-06: Infrequent Access reads carry an incremental charge per GB on top of the normal read charge.
- Transit Gateway pricing, https://aws.amazon.com/transit-gateway/pricing/, fetched 2026-12-06: data processing is charged to the VPC owner who sends the traffic to the gateway.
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

### Rewrites after the owner asked for a harder bank (fetched 2026-12-06)

#### sapCloudNative
- Restrict access with VPC origins, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html, fetched 2026-12-06: CloudFront reaches ALBs, NLBs and EC2 instances in private subnets over a private connection, with no public access to the origin.
- Decide to use signed URLs or signed cookies, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-choosing-signed-urls-cookies.html, fetched 2026-12-06: signed cookies suit many restricted files (such as HLS) and unchanged URLs; signed URLs suit individual files.
- Restrict access to Application Load Balancers, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/restrict-access-to-load-balancer.html, fetched 2026-12-06: the managed prefix list and custom header protect an internet-facing ALB.
- Secure VPC connections in AWS Global Accelerator, https://docs.aws.amazon.com/global-accelerator/latest/dg/secure-vpc-connections.html, fetched 2026-12-06: an internal ALB can be an endpoint with no public IP address.
- AWS Global Accelerator FAQs, https://aws.amazon.com/global-accelerator/faqs/, fetched 2026-12-06: CloudFront handles cacheable content; Global Accelerator proxies packets to applications in Regions.
- Route application and HTTP traffic with Application Load Balancers, https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html, fetched 2026-12-06: an ingress group merges Ingress rules onto one ALB, needs one trust boundary; instance targets register nodes; Fargate pods need IP targets.
- Simplify compute management with AWS Fargate, https://docs.aws.amazon.com/eks/latest/userguide/fargate.html, fetched 2026-12-06: load balancers work with Fargate pods through IP targets only.

#### sapAiHybrid
- What are Amazon Route 53 Profiles?, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/profiles.html, fetched 2026-12-06: a Profile holds private hosted zones, Resolver rules and DNS Firewall groups, is shared with AWS RAM and applies to associated VPCs.
- Resolving DNS queries between VPCs and your network, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-overview-DSN-queries-to-vpc.html, fetched 2026-12-06: inbound endpoints take queries from the network; outbound endpoints forward queries to it.
- Managing forwarding rules, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-rules-managing.html, fetched 2026-12-06: Resolver rules are shared with AWS RAM and then associated with VPCs.
- Associating a VPC and a private hosted zone in different accounts, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-associate-vpcs-different-accounts.html, fetched 2026-12-06: each cross-account zone association is authorized and made separately.
- Scale an endpoint to zero instances, https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html, fetched 2026-12-06: only endpoints that host inference components scale to zero, MinInstanceCount must be 0, and calls fail until an instance is provisioned.
- Deploy models for real-time inference, https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html, fetched 2026-12-06: inference components share instances and accelerators, and each model is scaled independently.
- Multi-model endpoints, https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html, fetched 2026-12-06: models share one fleet and serving container, on CPU or GPU.
- Serverless Inference, https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html, fetched 2026-12-06: GPUs are not supported.
- Asynchronous inference, https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html, fetched 2026-12-06: requests are queued and results are written to S3.

#### sapNetworkData
- Geolocation routing, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html, fetched 2026-12-06: records by continent, country or US state, plus a default record.
- Latency-based routing, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-latency.html, fetched 2026-12-06: answers with the Region that has the lowest latency among the records.
- Geoproximity routing, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geoproximity.html, fetched 2026-12-06: bias expands or shrinks the area served by a resource.
- How health checks work in complex configurations, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-complex-configs.html, fetched 2026-12-06: alias records combine routing policies into a decision tree (its example is latency alias over weighted).
- Aurora zero-ETL integrations, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.html, fetched 2026-12-06: fully managed, near real-time Aurora data in Redshift.
- Zero-ETL integrations in Redshift, https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html, fetched 2026-12-06: target is a provisioned cluster or a Serverless workgroup.
- Data sharing in Amazon Redshift, https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html, fetched 2026-12-06: live data across accounts, provisioned and serverless, without copying; workload chargeback.
- Sharing data across AWS accounts, https://docs.aws.amazon.com/redshift/latest/dg/across-account.html, fetched 2026-12-06: the producer authorizes and the consumer account associates the datashare.
- What is Amazon Redshift Serverless?, https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-whatis.html, fetched 2026-12-06: pay only when the data warehouse is in use.
- Amazon Redshift snapshots, https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html, fetched 2026-12-06: a restore creates a new cluster and loads the data into it.
- Concurrency scaling, https://docs.aws.amazon.com/redshift/latest/dg/concurrency-scaling.html, fetched 2026-12-06: adds capacity to the cluster for its queued queries.
- AWS WAF Fraud Control account takeover prevention, https://docs.aws.amazon.com/waf/latest/developerguide/waf-atp.html, fetched 2026-12-06: checks login attempts against a stolen credential database.
- SecurityServicePolicyData, https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_SecurityServicePolicyData.html, fetched 2026-12-06: a Firewall Manager WAF policy can use AWSManagedRulesATPRuleSet.
- Using AWS WAF policies with Firewall Manager, https://docs.aws.amazon.com/waf/latest/developerguide/waf-policies.html, fetched 2026-12-06: accounts can manage their own rules in the managed web ACLs.
- AWS Firewall Manager, https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html, fetched 2026-12-06: protection is applied automatically to new accounts and resources.
- Rate-based rule statements, https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html, fetched 2026-12-06: limits a source only when requests come too fast.
- AWS Shield Advanced overview, https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary.html, fetched 2026-12-06: expanded DDoS protection.
- Automatic deployments for StackSets, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-manage-auto-deployment.html, fetched 2026-12-06: triggered when accounts are added, removed or moved.
- What is AWS Cloud WAN?, https://docs.aws.amazon.com/network-manager/latest/cloudwan/what-is-cloudwan.html, fetched 2026-12-06: segments are routing domains consistent across Regions, attachments map by tag, segment actions share routes, the core network is shared with RAM.
- Cloud WAN attachment policies, https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policy-attachments.html, fetched 2026-12-06: rules match attachment tags to segments.
- Transit gateway peering attachments, https://docs.aws.amazon.com/vpc/latest/tgw/tgw-peering.html, fetched 2026-12-06: routing between peered transit gateways uses static routes.

#### sapIdentity
- Multi-tenancy considerations, Verified Permissions, https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/design-multi-tenancy-considerations.html, fetched 2026-12-06: per-tenant stores isolate policies and are deleted at off-boarding; a shared store needs one schema for all and tenant policies found and deleted.
- Verified Permissions policy stores, https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/policy-stores.html, fetched 2026-12-06: each store has its own policies and schema; one per tenant is recommended for multi-tenant applications.
- What is Amazon Verified Permissions?, https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/what-is-avp.html, fetched 2026-12-06: fine-grained permissions kept outside the application code.
- Adding groups to a user pool, https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-user-groups.html, fetched 2026-12-06: groups represent types of users and appear in the cognito:groups claim.
- Importing users with a user migration Lambda trigger, https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-import-using-lambda.html, fetched 2026-12-06: verifies the password in the old directory at first sign-in, creates the profile and keeps the password.
- Importing users from a CSV file, https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-using-import-tool.html, fetched 2026-12-06: users must reset passwords unless password hashes are imported.
- User pool sign-in with third party identity providers, https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-identity-federation.html, fetched 2026-12-06: the external IdP authenticates federated users.
- Developer-authenticated identities, https://docs.aws.amazon.com/cognito/latest/developerguide/developer-authenticated-identities.html, fetched 2026-12-06: the developer's own authentication process signs users in.

#### sapGovernance
- AI services opt-out policies, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html, fetched 2026-12-06: AWS AI services may store and use content for service improvement, and an Organizations policy opts accounts out.
- AI services opt-out policy syntax and examples, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out_syntax.html, fetched 2026-12-06: Transcribe and Comprehend are supported; a root policy sets the default; operators_allowed_for_child_policies set to none stops child policies changing it, and without it they can override.
- Declarative policies in AWS Organizations, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_declarative_policies.html, fetched 2026-12-06: AI opt-out is a declarative policy type, accounts that join inherit attached policies, and declarative policies enforce service configuration such as blocking public internet access to VPCs.
- Resource control policies, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html, fetched 2026-12-06: RCPs limit external principals on member account resources even if a resource policy allows everyone, support S3, and have no effect on management account resources.
- Service control policies, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html, fetched 2026-12-06: SCPs do not affect users or roles from accounts outside the organization.
- Establish permissions guardrails using data perimeters, https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_data-perimeters.html, fetched 2026-12-06: RCPs with aws:PrincipalOrgID and aws:PrincipalIsAWSService let trusted identities and AWS service principals through.
- AWS global condition context keys, https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html, fetched 2026-12-06: CloudTrail writes logs to S3 with its service principal, for which aws:PrincipalIsAWSService is true.
- Register an existing organizational unit with AWS Control Tower, https://docs.aws.amazon.com/controltower/latest/userguide/importing-existing.html, fetched 2026-12-06: registering an OU enrolls its member accounts; a landing zone must exist first.
- Extend governance to an existing organization, https://docs.aws.amazon.com/controltower/latest/userguide/about-extending-governance.html, fetched 2026-12-06: a landing zone can be set up in an existing organization with its current management account.
- Overview of Account Factory for Terraform, https://docs.aws.amazon.com/controltower/latest/userguide/aft-overview.html, fetched 2026-12-06: account request files and a git push start account creation in a GitOps model.
- Provision and manage accounts with Account Factory, https://docs.aws.amazon.com/controltower/latest/userguide/account-factory.html, fetched 2026-12-06: Account Factory lets administrators and Identity Center users provision accounts.
- Block public access to VPCs and subnets, https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html, fetched 2026-12-06: bidirectional mode blocks all traffic to and from internet gateways.
- VPC BPA basics, https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa-basics.html, fetched 2026-12-06: a declarative policy can enforce VPC BPA across the organization, and the setting then cannot be modified at the account level.

#### sapCost
- Reserved Instances and Savings Plans discount sharing, https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html, fetched 2026-12-06: how open, prioritized and restricted sharing apply, that groups come from a cost category using only the Accounts dimension, and that sharing can be deactivated per account.
- Understanding how Savings Plans apply to your usage, https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-applying.html, fetched 2026-12-06: plans apply to the owner account first, then by sharing preference; each hour's commitment cannot be carried over.
- Centralized access to VPC private endpoints, https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html, fetched 2026-12-06: interface endpoints cost per hour, can be shared from one VPC over Transit Gateway, the private DNS option works only in the endpoint's VPC so private hosted zones are associated with the others, and gateway endpoints serve S3 and DynamoDB.
- Splitting charges within cost categories, https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html, fetched 2026-12-06: the proportional, fixed and even split methods.
- Understanding split cost allocation data, https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html, fetched 2026-12-06: it covers ECS, EKS and PCS containers, supported networking charges and S3 prefixes.
- What is AWS Billing Conductor, https://docs.aws.amazon.com/billingconductor/latest/userguide/what-is-billingconductor.html, fetched 2026-12-06: billing groups produce pro forma costs with markups or discounts.
- Savings Plans types, https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html, fetched 2026-12-06: Compute Savings Plans apply to any instance family; EC2 Instance Savings Plans commit to one family in a Region.
- Spot Instances, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html, fetched 2026-12-06: EC2 can interrupt Spot Instances when it needs the capacity back.
- Scheduled scaling for Amazon EC2 Auto Scaling, https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html, fetched 2026-12-06: scheduled actions change desired capacity at set times.

#### sapResilience
- Migrating to FSx for ONTAP using NetApp SnapMirror, https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/migrating-fsx-ontap-snapmirror.html, fetched 2026-12-06: block-level replication, source snapshots preserved, scheduled updates, then a final transfer and break at cutover.
- Filtering data transferred by DataSync, https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html, fetched 2026-12-06: DataSync ignores paths ending with .snapshot.
- What is Amazon FSx for OpenZFS, https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/what-is-fsx.html, fetched 2026-12-06: access is through NFS.
- Using Babelfish for Aurora PostgreSQL, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/babelfish.html, fetched 2026-12-06: accepts SQL Server client connections and T-SQL with few code changes and no driver change.
- Using a PostgreSQL database as a target for AWS DMS, https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html, fetched 2026-12-06: DMS migrates SQL Server to Babelfish, including ongoing replication; Babelfish has no additional cost.
- Creating tasks for ongoing replication using AWS DMS, https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html, fetched 2026-12-06: full load plus CDC copies existing data and then applies ongoing changes.
- Licensing Microsoft SQL Server on Amazon RDS, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/SQLServer.Concepts.General.Licensing.html, fetched 2026-12-06: License Included pricing contains the SQL Server license; the other model is Bring Your Own Media.
- Creating a headless Aurora DB cluster in a secondary Region, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-attach.console.headless.html, fetched 2026-12-06: no DB instance means storage charges only, and the volume stays in sync.
- Using switchover or failover in Aurora Global Database, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html, fetched 2026-12-06: RPO is typically seconds, and a DB instance must be added to a headless cluster before failover.
- Installing the Agent on a secured network, https://docs.aws.amazon.com/mgn/latest/ug/installing-agent-blocked.html, fetched 2026-12-06: the installer needs MGN and S3, reachable over Direct Connect through interface endpoints, with private IP set in the replication settings.
- Replication template reference, https://docs.aws.amazon.com/mgn/latest/ug/replication-server-settings.html, fetched 2026-12-06: the private IP option and the per-server bandwidth throttle.
- Gateway endpoints for Amazon S3, https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html, fetched 2026-12-06: gateway endpoints do not allow access from on-premises networks.
- Continuous backups and point-in-time recovery, https://docs.aws.amazon.com/aws-backup/latest/devguide/point-in-time-recovery.html, fetched 2026-12-06: one-second precision, 35-day maximum, snapshots up to 100 years, AWS recommends both, RDS DB instances supported.
- Backup policy syntax and examples, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup_syntax.html, fetched 2026-12-06: enable_continuous_backup can be set in an Organizations backup policy rule.

#### sapOps
- Running automations in multiple AWS Regions and accounts, https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-multiple-accounts-regions.html, fetched 2026-12-06: run from a central account across accounts or OUs; execution role in each target account; an applied CloudWatch alarm in ALARM state cancels the automation.
- TargetLocation, https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_TargetLocation.html, fetched 2026-12-06: limits on accounts and Regions running at once, error limits, per-location alarm configuration.
- Control automations at scale, https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-scale-controls.html, fetched 2026-12-06: error threshold counts failed automations.
- aws:approve, https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html, fetched 2026-12-06: pauses a runbook for approval; not supported in multi-account and Region automations.
- aws:executeAutomation, https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-executeAutomation.html, fetched 2026-12-06: a runbook can start a second runbook with TargetLocations.
- Run automations based on EventBridge events, https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-event-bridge.html, fetched 2026-12-06: a runbook can be a rule target.
- State Manager associations, https://docs.aws.amazon.com/systems-manager/latest/userguide/state-manager-associations-creating.html, fetched 2026-12-06: rate controls and an optional alarm on an association.
- AWS Config SsmControls, https://docs.aws.amazon.com/config/latest/APIReference/API_SsmControls.html, fetched 2026-12-06: concurrency and error percentages apply to the noncompliant resources of one rule.
- Alarm events and EventBridge, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html, fetched 2026-12-06: alarm state changes are sent to EventBridge.
- EventBridge cross-account events, https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html, fetched 2026-12-06: receiver bus policy can allow an organization; sender needs a rule and an IAM role.
- StackSets automatic deployments, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-manage-auto-deployment.html, fetched 2026-12-06: service-managed StackSets deploy to accounts added to target OUs.
- CloudWatch cross-account observability, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html, fetched 2026-12-06: shared telemetry types (metrics, logs, traces and others), no alarm state events.
- How do stage conditions work?, https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works-conditions.html, fetched 2026-12-06: entry results are fail or skip; on-success results are rollback or fail, checked before proceeding.
- CloudWatchAlarm rule, https://docs.aws.amazon.com/codepipeline/latest/userguide/rule-reference-CloudWatchAlarm.html, fetched 2026-12-06: alarm rule with a wait time in minutes.
- Automatic stage rollback, https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-rollback-auto.html, fetched 2026-12-06: rolls back to the latest successful execution when the stage fails.
- Model Registry, https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html, fetched 2026-12-06: versions, lineage, approval status, CI/CD deployment.
- Model Registry approval status, https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html, fetched 2026-12-06: setting Approved can initiate CI/CD deployment.
- Deploy a model from the registry, https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-deploy.html, fetched 2026-12-06: resource policies (model group, ECR, S3) let another account deploy a version.
- ADOT advanced sampling, https://aws.amazon.com/about-aws/whats-new/2023/05/aws-distro-opentelemetry-advanced-sampling/, fetched 2026-12-06: collector tail sampling decides after all spans complete; example keeps 100% of errors and a small share of successes.
- ADOT and X-Ray, https://docs.aws.amazon.com/xray/latest/devguide/xray-services-adot.html, fetched 2026-12-06: instrument once, send to X-Ray, OpenSearch Service and others.
- X-Ray adaptive sampling, https://docs.aws.amazon.com/xray/latest/devguide/xray-adaptive-sampling.html, fetched 2026-12-06: sampling boost is head-based and may not capture every anomaly trace.
- Service Quotas request templates, https://docs.aws.amazon.com/servicequotas/latest/userguide/organization-templates.html, fetched 2026-12-06: requests increases for new organization accounts by Region; not for existing accounts or opt-in Regions.
- Service Quotas Automatic Management, https://docs.aws.amazon.com/servicequotas/latest/userguide/automatic-management.html, fetched 2026-12-06: auto-adjust requests increases after usage passes a threshold.
- Instance maintenance policy, https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-maintenance-policy-overview-and-considerations.html, fetched 2026-12-06: covers health check, maximum lifetime, refresh and rebalancing replacements; launch before terminating; warmup counts.
- Instance refresh defaults, https://docs.aws.amazon.com/autoscaling/ec2/userguide/understand-instance-refresh-default-values.html, fetched 2026-12-06: minimum healthy percentage is a setting of the refresh.
- Auto Scaling lifecycle hooks, https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html, fetched 2026-12-06: launch hook holds the new instance in a wait state.
- SQS event source scaling, https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html, fetched 2026-12-06: maximum concurrency caps concurrent instances per event source.
- SQS event source configuration, https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html, fetched 2026-12-06: dead-letter queue through the source queue's redrive policy.
- Dead-letter queue redrive, https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html, fetched 2026-12-06: moves messages back to the source queue.
- Lambda best practices, https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html, fetched 2026-12-06: event source mappings deliver at least once; write idempotent code.
- Lambda async error handling, https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html and https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-configuring.html, fetched 2026-12-06: events that expire or exhaust retries are discarded; maximum age 6 hours, at most 2 retries.
- SQS exactly-once processing, https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html, fetched 2026-12-06: deduplication covers repeated sends within the deduplication interval.
- Running a canary on a VPC, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html, fetched 2026-12-06: CloudWatch and S3 endpoints keep the VPC private; a NAT gateway is the internet route.
- Synthetic monitoring (canaries), https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html, fetched 2026-12-06: scheduled scripts that follow user journeys without customer traffic.
- CloudWatch RUM, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM.html, fetched 2026-12-06: data comes from actual user sessions.
- Stack refactoring, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-refactoring.html, fetched 2026-12-06: moves resources between stacks, keeps properties and data, previews actions; some resource types not supported.
- Moving resources between stacks by import, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/refactor-stacks.html, fetched 2026-12-06: retain, remove from source stack, then import into the target.
- Nested stacks, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html, fetched 2026-12-06: updates should start from the root stack.
- ECS task scale-in protection, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-scale-in-protection.html, fetched 2026-12-06: protects tasks from service auto scaling and deployments; set and cleared from inside the task.
- ECS task definition parameters for Fargate, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html, fetched 2026-12-06: stopTimeout maximum is 120 seconds.
- ECS DeploymentConfiguration, https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DeploymentConfiguration.html, fetched 2026-12-06: minimum healthy percent is a count of running tasks; bake time; canary strategy.
- ECS blue/green workflow, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/blue-green-deployment-how-it-works.html, fetched 2026-12-06: test traffic stage before production shift; both revisions run in bake time; alarms trigger rollback.
- ECS pause hooks, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/pause-lifecycle-hooks.html, fetched 2026-12-06: deployment waits until continued or rolled back.
- AWS Signer revocation, https://docs.aws.amazon.com/signer/latest/developerguide/revocation.html, fetched 2026-12-06: revoking a container image signature makes validation fail at deployment.
- Validate image signatures in EKS, https://docs.aws.amazon.com/eks/latest/userguide/image-verification.html, fetched 2026-12-06: admission controllers with a Signer plugin verify images at deployment.
- AWS Signer overview, https://docs.aws.amazon.com/signer/latest/developerguide/Welcome.html, fetched 2026-12-06: signatures verify authenticity and integrity of images.
- ECR tag immutability, https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html, fetched 2026-12-06: stops tags being overwritten in a repository.
- Service control policies, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html, fetched 2026-12-06: SCPs limit permissions of IAM users and roles in member accounts.

### Independent fact check of all 200 keys and explanations (fetched 2026-12-06)

Five reviewers who did not write the bank compared every key and the main explanation claims with AWS pages. Pages behind the corrections:

- SAP-D-044, https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-autoscale.html, fetched 2026-12-06: Says Asynchronous Inference endpoints can be scaled down to zero instances (MinCapacity 0 on the variant). The real-time page (endpoint-auto-scaling-zero-instances) requires inference components and ManagedInstanceScaling MinInstanceCount 0, so a multi-model endpoint without them cannot reach zero.
- SAP-T1-068, https://docs.aws.amazon.com/bedrock/latest/userguide/kb-direct-ingestion.html, fetched 2026-12-06: For S3 and custom data sources, files can be added, updated or deleted directly and are available without the need to sync. The sync page still says you must sync after changing files in the source.
- SAP-T1-036, https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-what-is.html, fetched 2026-12-06: The new Custom Event Bus is shared through AWS RAM and consumer accounts create their own subscribers. The third-account forwarding limit is on eb-cross-account, in the "default and Classic" chapter.
- SAP-D-003, https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-replay.html, fetched 2026-12-06: On the Custom Event Bus there is no separate replay API and replayed events carry SystemMetadata aws:DeliveryType = REPLAY. replay-name is documented on eb-archive for archive replays.
- SAP-T2-061, https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-overview.html, fetched 2026-12-06: $connect is called when a persistent connection is being initiated; $default is called when no route matches a message.
- SAP-D-005, https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc_secure-by-default.html, fetched 2026-12-06: For recognized shared OIDC IdPs, IAM requires evaluation of specific claims in role trust policies; without them role creation or update fails.
- SAP-T2-024, https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-iam-principal-tracking.html, fetched 2026-12-06: Bedrock captures the calling IAM user or role for every inference request and passes it to Cost Explorer and CUR 2.0, with optional principal tags. The cost-management overview lists IAM principal attribution as the method for 'Per-user or per-team dollars on your bill', and application inference profiles for per-application dollars.
- SAP-T1-062, https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html, fetched 2026-12-06: Account-level enforcement: designate a guardrail version within an account for all Bedrock model invocations from that account (PutEnforcedGuardrailConfiguration, per Region).
- SAP-T1-016, https://aws.amazon.com/savingsplans/faqs/, fetched 2026-12-06: 'Database Savings Plans offer coverage for Generation 7 and newer instances across all eligible services. Coverage is limited to Valkey instances for ElastiCache'; commitment is over a 1-year term.
- SAP-T2-022, https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-setup-prereqs.html, fetched 2026-12-06: With both enabled, CSPM creates the service-linked configuration recorder and you don't need to enable Config manually. With CSPM enabled without Security Hub, you must manually enable Config and resource recording.
- SAP-D-007, https://aws.amazon.com/about-aws/whats-new/2025/04/amazon-route-53-profiles-vpc-endpoints/, fetched 2026-12-06: Profiles can create, manage and share private hosted zones for interface VPC endpoints across VPCs and accounts, removing the manual creation and association of zones.
- SAP-D-006, https://docs.aws.amazon.com/AmazonS3/latest/userguide/BucketRestrictions.html, fetched 2026-12-06: 'Bucket ownership is not transferable to another account.'
- SAP-T1-005, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ec2_syntax.html, fetched 2026-12-06: exclusions_allowed 'enabled': exclusions can be created by the account; 'disabled': they cannot.
- SAP-D-030, https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html, fetched 2026-12-06: Logging is only supported for calls through the bedrock-runtime endpoint; calls through other endpoints such as bedrock-mantle are not currently captured.
- SAP-D-023, https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html, fetched 2026-12-06: Covers ECS, EKS and AWS PCS jobs, supported networking charges, and S3 prefixes.
- SAP-D-032, https://docs.aws.amazon.com/r53recovery/latest/dg/arc-readiness-availability-change.html, fetched 2026-12-06: Readiness check is no longer open to new customers; AWS recommends ARC Region switch, whose plan evaluation regularly monitors the plan for readiness. Routing control, zonal shift, autoshift and Region switch are unchanged.
- SAP-T2-066, https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html, fetched 2026-12-06: Retention can be fixed or variable. With variable retention you defer the retain-until-date: the object stays protected while the event hold is on, and the date is set to release time plus duration when you release it. Legal hold is still what AWS suggests when you are unsure how long objects must stay immutable, and it has no duration after removal.
- SAP-T1-003, https://aws.amazon.com/migration-evaluator/faqs/, fetched 2026-12-06: FAQ "Does the solution do application dependency mapping?" answers No and points to AWS Migration Hub. The features page also places dependency visualization in Migration Hub, and the AWS maintenance list (https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html) includes Migration Hub (November 7, 2025).
- SAP-T1-066, https://docs.aws.amazon.com/r53recovery/latest/dg/recovery-readiness.html, fetched 2026-12-06: Readiness check is no longer open to new customers.
- SAP-T1-001, https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html, fetched 2026-12-06: SSE-S3 is automatically applied to all new buckets (since January 5, 2023). Config managed-rules-by-evaluation-mode page: proactive rules evaluate resources not yet deployed but do not prevent them from being deployed.
- SAP-T1-042, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM-modify-snippet.html, fetched 2026-12-06: 'By default, these client-side traces are not connected to downstream server-side traces.' Set addXRayTraceIdHeader to true in the web client to connect them.
- SAP-T2-018, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/canary-deployment-implementation.html, fetched 2026-12-06: ECS native canary prerequisites: service uses an Application Load Balancer, Network Load Balancer, Service Connect or VPC Lattice. CodeDeploy type page (deployment-type-bluegreen): with an NLB only CodeDeployDefault.ECSAllAtOnce is supported.
- SAP-T2-001, https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-evaluation-mode.html, fetched 2026-12-06: Proactive rules support evaluation of 'resources that have not been deployed', but do not prevent them from being deployed. (The managed s3-bucket-versioning-enabled rule is listed as detective only.)
- SAP-T1-009, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html, fetched 2026-12-06: 'CloudFormation may use the actual plaintext value in the primary resource identifier.' The no-API-return sentence is on dynamic-references-ssm-secure-strings; security-best-practices says CloudFormation 'never stores the actual reference value'.
- Region switch plan evaluation, https://docs.aws.amazon.com/r53recovery/latest/dg/working-with-rs-plan-evaluation.html, fetched 2026-12-06: plans are evaluated automatically several times an hour for resource access, permissions and capacity.

### Questions changed so that the less obvious option is right (fetched 2026-12-06)

- EKS Pod Identity, https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html, fetched 2026-12-06: only pods on Linux EC2 instances; Fargate is not supported.
- EKS on Fargate considerations, https://docs.aws.amazon.com/eks/latest/userguide/fargate.html, fetched 2026-12-06: pods on Fargate that need IAM credentials use IAM roles for service accounts.
- Savings Plans types, https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html, fetched 2026-12-06: EC2 Instance plans save more than Compute plans in exchange for one instance family in one Region.
- S3 Object Lock, https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html, fetched 2026-12-06: governance mode lets chosen users delete or change retention; compliance mode lets nobody.
- Zonal shift, https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-shift.html, fetched 2026-12-06: you start it and set an expiry of one minute to three days; traffic then returns.
- ALB ingress groups, https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html, fetched 2026-12-06: use a group only when everyone who can edit Ingresses is inside one trust boundary.
- Systems Manager TargetLocation, https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_TargetLocation.html, fetched 2026-12-06: location concurrency and location maximum errors.
- Aurora global database recovery, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html, fetched 2026-12-06: managed failover for outages keeps the topology; switchover waits for full synchronization.
- AI services opt-out policy syntax, https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out_syntax.html, fetched 2026-12-06: child policies may override unless the parent blocks child operators.
- Split charge rules, https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html, fetched 2026-12-06: proportional, fixed and even methods.
- Service Quotas Automatic Management, https://docs.aws.amazon.com/servicequotas/latest/userguide/automatic-management.html, fetched 2026-12-06: Notify and Auto-Adjust mode requests increases from usage.
- Cross-Region inference, https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html, fetched 2026-12-06: geographic profiles stay in one geography; global profiles use commercial Regions worldwide.
- Capacity Reservations, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html, fetched 2026-12-06: immediate reservations have no term commitment and can be canceled any time.
- DMS CDC tasks, https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html, fetched 2026-12-06: CDC-only tasks apply changes after the target holds the data and can start from a chosen point.
- DMS SQL Server CDC, https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.CDC.html, fetched 2026-12-06: ongoing replication relies on MS-Replication or MS-CDC on the source.
- Step Functions workflow types, https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html, fetched 2026-12-06: asynchronous Express returns only a start confirmation; synchronous waits.
- OU Region deny control, https://docs.aws.amazon.com/controltower/latest/controlreference/ou-region-deny.html, fetched 2026-12-06: allowed Regions (any governed subset with the home Region) and optional exempted principals, per OU.
- Landing zone Region deny control, https://docs.aws.amazon.com/controltower/latest/userguide/region-deny.html, fetched 2026-12-06: applies to the landing zone as a whole and cannot be configured for individual OUs.

### Shorter scenarios (checked 2026-12-15)

The wording edits retain the choices in their published order. The AWS pages below confirm the constraints that distinguish the answers.

- SAP-D-007, Centralized access to VPC private endpoints, https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html, checked 2026-12-15. Shared interface endpoints require DNS that works in the other VPCs.
- SAP-D-010, Running a canary on a VPC, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html, checked 2026-12-15. VPC endpoints allow the canary to reach CloudWatch and S3 privately.
- SAP-D-016, Installing the Agent on a secured network, https://docs.aws.amazon.com/mgn/latest/ug/installing-agent-blocked.html, checked 2026-12-15. The replication agent installer must reach both MGN and S3.
- SAP-D-023, Splitting charges within cost categories, https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html, checked 2026-12-15. The fixed method splits costs by specified percentages.
- SAP-D-025, What is AWS Cloud WAN?, https://docs.aws.amazon.com/network-manager/latest/cloudwan/what-is-cloudwan.html, checked 2026-12-15. Segments isolate traffic and attachment policies use tags.
- SAP-D-026, Stack refactoring, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-refactoring.html, checked 2026-12-15. Refactoring moves resources while preserving data and management.
- SAP-D-031, Amazon EFS pricing, https://aws.amazon.com/efs/pricing/, checked 2026-12-15. Archive suits infrequently read files that tolerate millisecond access.
- SAP-D-040, Continuous backups and point-in-time recovery, https://docs.aws.amazon.com/aws-backup/latest/devguide/point-in-time-recovery.html, checked 2026-12-15. Continuous backups support second-level recovery for up to 35 days.
- SAP-D-042, ECS task scale-in protection, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-scale-in-protection.html, checked 2026-12-15. Busy tasks can enable protection during scale-in and deployment.
- SAP-D-044, Scale an endpoint to zero instances, https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html, checked 2026-12-15. Real-time endpoints need inference components and a zero minimum to scale to zero.
- SAP-D-050, ECS blue/green workflow, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/blue-green-deployment-how-it-works.html, checked 2026-12-15. Blue/green test traffic and bake time keep the old tasks available for rollback.
- SAP-T1-024, Step Functions workflow types, https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html, checked 2026-12-15. Asynchronous Express acknowledges the start without waiting for completion.
- SAP-T1-055, What are Amazon Route 53 Profiles?, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/profiles.html, checked 2026-12-15. A single Profile can apply both private zones and Resolver rules to each VPC.
- SAP-T1-067, aws:approve, https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html, checked 2026-12-15. Approval belongs in the central runbook because multi-account automation does not support the approval action.
- SAP-T1-070, Decide to use signed URLs or signed cookies, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-choosing-signed-urls-cookies.html, checked 2026-12-15. Signed cookies cover multiple files without changing the URLs.
- SAP-T2-003, Migrating to FSx for ONTAP using NetApp SnapMirror, https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/migrating-fsx-ontap-snapmirror.html, checked 2026-12-15. ONTAP SnapMirror preserves snapshots during migration.
- SAP-T2-008, How health checks work in complex configurations, https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-complex-configs.html, checked 2026-12-15. Route 53 alias records can nest routing policies.
- SAP-T2-010, Reserved Instances and Savings Plans discount sharing, https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html, checked 2026-12-15. Only restricted group sharing keeps unused discounts within the group.
- SAP-T2-011, Using Babelfish for Aurora PostgreSQL, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/babelfish.html, checked 2026-12-15. Babelfish accepts SQL Server client connections and supported T-SQL.
- SAP-T2-014, TargetLocation, https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_TargetLocation.html, checked 2026-12-15. Location concurrency limits and error thresholds apply across accounts.
- SAP-T2-015, Route application and HTTP traffic with Application Load Balancers, https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html, checked 2026-12-15. Sharing an IngressGroup across teams allows conflicting rules.
- SAP-T2-025, Creating a headless Aurora DB cluster in a secondary Region, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-attach.console.headless.html, checked 2026-12-15. The secondary volume stays in sync without paying for an idle DB instance.
- SAP-T2-028, CloudWatchAlarm rule, https://docs.aws.amazon.com/codepipeline/latest/userguide/rule-reference-CloudWatchAlarm.html, checked 2026-12-15. An alarm rule can wait for a state change before CodePipeline acts.
- SAP-T2-031, Using switchover or failover in Aurora Global Database, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html, checked 2026-12-15. Failover can retain the database topology after an outage with some data loss.
- SAP-T2-034, Model Registry approval status, https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html, checked 2026-12-15. An approved model version can trigger deployment.
- SAP-T2-048, ADOT advanced sampling, https://aws.amazon.com/about-aws/whats-new/2023/05/aws-distro-opentelemetry-advanced-sampling/, checked 2026-12-15. Tail sampling can select completed traces based on errors.
- SAP-T2-053, Service Quotas Automatic Management, https://docs.aws.amazon.com/servicequotas/latest/userguide/automatic-management.html, checked 2026-12-15. Notify and Auto-Adjust requests increases for supported quotas.
- SAP-T2-058, Instance maintenance policy, https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-maintenance-policy-overview-and-considerations.html, checked 2026-12-15. Launch before termination and account for warmup across replacement types.
- SAP-T2-059, Savings Plans types, https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html, checked 2026-12-15. An EC2 Instance Savings Plan commits to a family and Region.
- SAP-T2-069, Data sharing in Amazon Redshift, https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html, checked 2026-12-15. A datashare exposes live warehouse data across accounts without copying it.
- SAP-T2-075, SQS event source scaling, https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html, checked 2026-12-15. Maximum concurrency on the SQS event source caps concurrent invocations.

- SAP-T1-055, Amazon Route 53 pricing, https://aws.amazon.com/route53/pricing/, fetched 2026-12-15. Multiple accounts can share the outbound endpoint. An unnecessary inbound endpoint adds billable network interfaces.
- SAP-T2-059, Savings Plans FAQs, https://aws.amazon.com/savingsplans/faqs/, fetched 2026-12-15. The commitment is hourly spend for one or three years.
- SAP-D-031, EFS LifecyclePolicy, https://docs.aws.amazon.com/efs/latest/ug/API_LifecyclePolicy.html, fetched 2026-12-15. Both Archive and IA allow a 60-day transition since the last Standard access.

## Question review, 2026-12-21

Consulted the English AWS guides and API references for the individual behaviours below. Use these for feature semantics only. Regional service availability varies.

- SAP-D-002 https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/APIReference/API_StackSetOperationPreferences.html

- SAP-D-002 https://docs.amazonaws.cn/en_us/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html

- SAP-D-003 https://docs.amazonaws.cn/en_us/eventbridge/latest/userguide/eb-archive.html

- SAP-D-011, SAP-D-011 https://docs.amazonaws.cn/en_us/eventbridge/latest/userguide/eb-pipes.html

- SAP-D-013 https://docs.amazonaws.cn/en_us/singlesignon/latest/userguide/manage-your-identity-source.html

- SAP-D-018, SAP-D-018 https://docs.amazonaws.cn/en_us/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html

- SAP-D-029 https://docs.amazonaws.cn/en_us/kms/latest/developerguide/keystore-cloudhsm.html

- SAP-D-037 https://docs.amazonaws.cn/en_us/IAM/latest/UserGuide/what-is-access-analyzer.html

- SAP-D-040, SAP-D-040 https://docs.amazonaws.cn/en_us/aws-backup/latest/devguide/point-in-time-recovery.html

- SAP-D-040 https://docs.amazonaws.cn/en_us/aws-backup/latest/devguide/plan-options-and-configuration.html

- SAP-D-042, SAP-D-042, SAP-D-042 https://docs.amazonaws.cn/en_us/AmazonECS/latest/developerguide/task-scale-in-protection.html

- SAP-D-043 https://docs.amazonaws.cn/en_us/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html

- SAP-D-043 https://docs.amazonaws.cn/en_us/AWSSimpleQueueService/latest/APIReference/API_SendMessage.html

- SAP-D-045, SAP-D-045 https://docs.amazonaws.cn/en_us/IAM/latest/UserGuide/reference_policies_condition-keys.html

- SAP-D-050 https://docs.amazonaws.cn/en_us/AmazonECS/latest/developerguide/blue-green-deployment-how-it-works.html

- SAP-T1-017 https://docs.amazonaws.cn/en_us/dms/latest/userguide/CHAP_Task.CDC.html

- SAP-T1-030, SAP-T1-030 https://docs.amazonaws.cn/en_us/AmazonECS/latest/APIReference/API_CapacityProviderStrategyItem.html

- SAP-T1-040 https://docs.amazonaws.cn/en_us/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html

- SAP-T1-047, SAP-T1-047, SAP-T1-047 https://docs.amazonaws.cn/en_us/AmazonS3/latest/userguide/replication.html

- SAP-T1-049, SAP-T1-049 https://docs.amazonaws.cn/en_us/AmazonECR/latest/userguide/pull-through-cache.html

- SAP-T1-050 https://docs.amazonaws.cn/en_us/kms/latest/APIReference/API_EnableKeyRotation.html

- SAP-T1-050 https://docs.amazonaws.cn/en_us/kms/latest/developerguide/rotate-keys.html

- SAP-T1-063, SAP-T1-063 https://docs.amazonaws.cn/en_us/AmazonECS/latest/developerguide/deployment-circuit-breaker.html

- SAP-T1-063 https://docs.amazonaws.cn/en_us/AmazonECS/latest/APIReference/API_DeploymentCircuitBreaker.html

- SAP-T1-072 https://docs.amazonaws.cn/en_us/IAM/latest/UserGuide/introduction_attribute-based-access-control.html

- SAP-T2-007 https://docs.amazonaws.cn/en_us/bedrock-agentcore/latest/devguide/gateway.html

- SAP-T2-023, SAP-T2-023 https://docs.amazonaws.cn/en_us/AmazonECR/latest/userguide/image-signing.html

- SAP-T2-053, SAP-T2-053 https://docs.amazonaws.cn/en_us/servicequotas/latest/userguide/automatic-management.html

- SAP-T2-066, SAP-T2-066, SAP-T1-074, SAP-T1-074 https://docs.amazonaws.cn/en_us/AmazonS3/latest/userguide/object-lock.html

- SAP-T2-073, SAP-T2-073 https://docs.amazonaws.cn/en_us/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html

- SAP-T2-031, SAP-T2-031 https://docs.amazonaws.cn/en_us/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html

- SAP-T1-074, SAP-T1-074 https://docs.amazonaws.cn/en_us/ebs/latest/userguide/snapshot-lock-concepts.html
