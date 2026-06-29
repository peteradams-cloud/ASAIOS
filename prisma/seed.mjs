import {
  PrismaClient,
  AIAssetType,
  ConfidentialityLevel,
  EvidenceType,
  InnovationStatus,
  IPRecommendationType,
  PatentMatterStatus,
  ReportType,
  ReviewStatus,
  RiskLevel,
  StrategicImportance,
  TradeSecretStatus,
  UserRole,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const organizationId = "demo-org-agenticscale";
  const executiveId = "demo-user-executive";
  const counselId = "demo-user-counsel";
  const contributorId = "demo-user-contributor";
  const workspaceProjectId = "demo-project-knowledge-intake";
  const aiProjectId = "demo-project-ai-assets";
  const architectureFileId = "demo-file-architecture-notes";
  const modelFileId = "demo-file-model-eval-notes";
  const architectureEvidenceId = "demo-evidence-architecture-notes";
  const modelEvidenceId = "demo-evidence-model-eval-notes";
  const registryInnovationId = "demo-innovation-evidence-registry";
  const modelInnovationId = "demo-innovation-model-evaluation";
  const patentMatterId = "demo-patent-evidence-registry";
  const tradeSecretId = "demo-trade-secret-model-eval";
  const aiAssetId = "demo-ai-asset-review-agent";
  const competitorId = "demo-competitor-reference";
  const discoveryReportId = "demo-report-discovery";
  const patentReportId = "demo-report-patent-strategy";

  await prisma.organization.upsert({
    where: { id: organizationId },
    update: {
      name: "AgenticScale Demo Organization",
      domain: "agenticscale.example",
    },
    create: {
      id: organizationId,
      name: "AgenticScale Demo Organization",
      domain: "agenticscale.example",
    },
  });

  await prisma.user.upsert({
    where: { id: executiveId },
    update: {
      email: "executive@example.com",
      name: "Jordan Executive",
    },
    create: {
      id: executiveId,
      email: "executive@example.com",
      name: "Jordan Executive",
    },
  });

  await prisma.user.upsert({
    where: { id: counselId },
    update: {
      email: "counsel@example.com",
      name: "Casey Counsel",
    },
    create: {
      id: counselId,
      email: "counsel@example.com",
      name: "Casey Counsel",
    },
  });

  await prisma.user.upsert({
    where: { id: contributorId },
    update: {
      email: "contributor@example.com",
      name: "Taylor Contributor",
    },
    create: {
      id: contributorId,
      email: "contributor@example.com",
      name: "Taylor Contributor",
    },
  });

  await prisma.membership.upsert({
    where: {
      userId_organizationId: {
        userId: executiveId,
        organizationId,
      },
    },
    update: { role: UserRole.EXECUTIVE },
    create: {
      id: "demo-membership-executive",
      userId: executiveId,
      organizationId,
      role: UserRole.EXECUTIVE,
    },
  });

  await prisma.membership.upsert({
    where: {
      userId_organizationId: {
        userId: counselId,
        organizationId,
      },
    },
    update: { role: UserRole.IP_COUNSEL },
    create: {
      id: "demo-membership-counsel",
      userId: counselId,
      organizationId,
      role: UserRole.IP_COUNSEL,
    },
  });

  await prisma.membership.upsert({
    where: {
      userId_organizationId: {
        userId: contributorId,
        organizationId,
      },
    },
    update: { role: UserRole.TECHNICAL_CONTRIBUTOR },
    create: {
      id: "demo-membership-contributor",
      userId: contributorId,
      organizationId,
      role: UserRole.TECHNICAL_CONTRIBUTOR,
    },
  });

  await prisma.project.upsert({
    where: { id: workspaceProjectId },
    update: {
      name: "Knowledge Intake Pilot",
      description: "Demo project for uploaded technical notes and evidence review.",
      status: "active",
    },
    create: {
      id: workspaceProjectId,
      organizationId,
      name: "Knowledge Intake Pilot",
      description: "Demo project for uploaded technical notes and evidence review.",
      status: "active",
    },
  });

  await prisma.project.upsert({
    where: { id: aiProjectId },
    update: {
      name: "AI Asset Review",
      description: "Demo project for tracking AI workflows as strategic assets.",
      status: "active",
    },
    create: {
      id: aiProjectId,
      organizationId,
      name: "AI Asset Review",
      description: "Demo project for tracking AI workflows as strategic assets.",
      status: "active",
    },
  });

  await prisma.uploadedFile.upsert({
    where: { id: architectureFileId },
    update: {
      filename: "architecture-notes.txt",
      originalFilename: "Architecture Notes.txt",
      mimeType: "text/plain",
      storagePath: "local/demo/architecture-notes.txt",
      sizeBytes: BigInt(24576),
      uploadedById: contributorId,
    },
    create: {
      id: architectureFileId,
      organizationId,
      projectId: workspaceProjectId,
      filename: "architecture-notes.txt",
      originalFilename: "Architecture Notes.txt",
      mimeType: "text/plain",
      storagePath: "local/demo/architecture-notes.txt",
      sizeBytes: BigInt(24576),
      uploadedById: contributorId,
    },
  });

  await prisma.uploadedFile.upsert({
    where: { id: modelFileId },
    update: {
      filename: "model-evaluation-notes.md",
      originalFilename: "Model Evaluation Notes.md",
      mimeType: "text/markdown",
      storagePath: "local/demo/model-evaluation-notes.md",
      sizeBytes: BigInt(32768),
      uploadedById: contributorId,
    },
    create: {
      id: modelFileId,
      organizationId,
      projectId: aiProjectId,
      filename: "model-evaluation-notes.md",
      originalFilename: "Model Evaluation Notes.md",
      mimeType: "text/markdown",
      storagePath: "local/demo/model-evaluation-notes.md",
      sizeBytes: BigInt(32768),
      uploadedById: contributorId,
    },
  });

  await prisma.innovationRecord.upsert({
    where: { id: registryInnovationId },
    update: {
      title: "Evidence-linked innovation registry workflow",
      summary: "Potential patent candidate for connecting uploaded evidence, contributors, and review decisions into a structured innovation record.",
      reviewStatus: ReviewStatus.ATTORNEY_REVIEW_REQUIRED,
      innovationStatus: InnovationStatus.POTENTIAL_PATENT_CANDIDATE,
      ipRecommendationType: IPRecommendationType.POTENTIAL_PATENT_CANDIDATE,
      aiGenerated: true,
      confidenceScore: 0.78,
    },
    create: {
      id: registryInnovationId,
      organizationId,
      projectId: workspaceProjectId,
      title: "Evidence-linked innovation registry workflow",
      summary: "Potential patent candidate for connecting uploaded evidence, contributors, and review decisions into a structured innovation record.",
      technicalProblem: "Innovation evidence is often scattered across files, notes, and contributor recollections.",
      technicalSolution: "Create draft records that preserve source evidence, contributor context, and review state together.",
      technicalImprovement: "Improves review traceability by linking candidate innovations directly to supporting materials.",
      commercialValueNotes: "May reduce review cycle time and improve executive visibility into high-value opportunities.",
      strategicImportance: StrategicImportance.HIGH,
      riskLevel: RiskLevel.MEDIUM,
      reviewStatus: ReviewStatus.ATTORNEY_REVIEW_REQUIRED,
      innovationStatus: InnovationStatus.POTENTIAL_PATENT_CANDIDATE,
      ipRecommendationType: IPRecommendationType.POTENTIAL_PATENT_CANDIDATE,
      aiGenerated: true,
      confidenceScore: 0.78,
    },
  });

  await prisma.innovationRecord.upsert({
    where: { id: modelInnovationId },
    update: {
      title: "Model evaluation workflow as an AI asset",
      summary: "Potential AI asset that captures repeatable evaluation methods for innovation discovery workflows.",
      reviewStatus: ReviewStatus.TECHNICAL_VALIDATION_REQUIRED,
      innovationStatus: InnovationStatus.AI_ASSET,
      ipRecommendationType: IPRecommendationType.AI_ASSET,
      aiGenerated: true,
      confidenceScore: 0.71,
    },
    create: {
      id: modelInnovationId,
      organizationId,
      projectId: aiProjectId,
      title: "Model evaluation workflow as an AI asset",
      summary: "Potential AI asset that captures repeatable evaluation methods for innovation discovery workflows.",
      technicalProblem: "AI review methods can become valuable know-how but are not always tracked as assets.",
      technicalSolution: "Register evaluation methods, prompts, and review workflows with ownership and evidence notes.",
      technicalImprovement: "Creates a durable record for AI-related operational know-how requiring human review.",
      commercialValueNotes: "May support future reporting and governance of strategically important AI assets.",
      strategicImportance: StrategicImportance.MEDIUM,
      riskLevel: RiskLevel.LOW,
      reviewStatus: ReviewStatus.TECHNICAL_VALIDATION_REQUIRED,
      innovationStatus: InnovationStatus.AI_ASSET,
      ipRecommendationType: IPRecommendationType.AI_ASSET,
      aiGenerated: true,
      confidenceScore: 0.71,
    },
  });

  await prisma.evidenceItem.upsert({
    where: { id: architectureEvidenceId },
    update: {
      innovationRecordId: registryInnovationId,
      title: "Architecture notes excerpt",
      description: "Demo evidence supporting the draft registry workflow.",
      evidenceType: EvidenceType.TECHNICAL_SPECIFICATION,
      source: "Architecture Notes.txt",
      confidentialityLevel: ConfidentialityLevel.CONFIDENTIAL,
    },
    create: {
      id: architectureEvidenceId,
      organizationId,
      projectId: workspaceProjectId,
      uploadedFileId: architectureFileId,
      innovationRecordId: registryInnovationId,
      title: "Architecture notes excerpt",
      description: "Demo evidence supporting the draft registry workflow.",
      evidenceType: EvidenceType.TECHNICAL_SPECIFICATION,
      source: "Architecture Notes.txt",
      confidentialityLevel: ConfidentialityLevel.CONFIDENTIAL,
    },
  });

  await prisma.evidenceItem.upsert({
    where: { id: modelEvidenceId },
    update: {
      innovationRecordId: modelInnovationId,
      title: "Model evaluation review notes",
      description: "Demo evidence describing a repeatable AI evaluation method.",
      evidenceType: EvidenceType.RESEARCH_MATERIAL,
      source: "Model Evaluation Notes.md",
      confidentialityLevel: ConfidentialityLevel.RESTRICTED,
    },
    create: {
      id: modelEvidenceId,
      organizationId,
      projectId: aiProjectId,
      uploadedFileId: modelFileId,
      innovationRecordId: modelInnovationId,
      title: "Model evaluation review notes",
      description: "Demo evidence describing a repeatable AI evaluation method.",
      evidenceType: EvidenceType.RESEARCH_MATERIAL,
      source: "Model Evaluation Notes.md",
      confidentialityLevel: ConfidentialityLevel.RESTRICTED,
    },
  });

  await prisma.inventorContributor.upsert({
    where: { id: "demo-contributor-registry" },
    update: {
      name: "Taylor Contributor",
      email: "contributor@example.com",
      role: "Technical contributor",
      contributionSummary: "Provided architecture notes and workflow context.",
      evidenceBasis: "Architecture notes excerpt",
    },
    create: {
      id: "demo-contributor-registry",
      organizationId,
      innovationRecordId: registryInnovationId,
      name: "Taylor Contributor",
      email: "contributor@example.com",
      role: "Technical contributor",
      contributionSummary: "Provided architecture notes and workflow context.",
      evidenceBasis: "Architecture notes excerpt",
    },
  });

  await prisma.inventorContributor.upsert({
    where: { id: "demo-contributor-ai-asset" },
    update: {
      name: "Casey Counsel",
      email: "counsel@example.com",
      role: "IP counsel reviewer",
      contributionSummary: "Flagged the workflow as requiring human review before IP treatment decisions.",
      evidenceBasis: "Model evaluation review notes",
    },
    create: {
      id: "demo-contributor-ai-asset",
      organizationId,
      innovationRecordId: modelInnovationId,
      name: "Casey Counsel",
      email: "counsel@example.com",
      role: "IP counsel reviewer",
      contributionSummary: "Flagged the workflow as requiring human review before IP treatment decisions.",
      evidenceBasis: "Model evaluation review notes",
    },
  });

  await prisma.iPRecommendation.upsert({
    where: { id: "demo-recommendation-patent-review" },
    update: {
      recommendationType: IPRecommendationType.POTENTIAL_PATENT_CANDIDATE,
      rationale: "Recommended for IP counsel review based on evidence-linked technical workflow improvements. This is not a legal conclusion.",
      reviewerId: counselId,
      reviewedAt: new Date("2026-01-15T15:00:00.000Z"),
    },
    create: {
      id: "demo-recommendation-patent-review",
      organizationId,
      innovationRecordId: registryInnovationId,
      recommendationType: IPRecommendationType.POTENTIAL_PATENT_CANDIDATE,
      rationale: "Recommended for IP counsel review based on evidence-linked technical workflow improvements. This is not a legal conclusion.",
      reviewerId: counselId,
      reviewedAt: new Date("2026-01-15T15:00:00.000Z"),
    },
  });

  await prisma.iPRecommendation.upsert({
    where: { id: "demo-recommendation-ai-review" },
    update: {
      recommendationType: IPRecommendationType.AI_ASSET,
      rationale: "Recommended for review as a potential AI asset requiring technical validation.",
      reviewerId: counselId,
      reviewedAt: new Date("2026-01-16T15:00:00.000Z"),
    },
    create: {
      id: "demo-recommendation-ai-review",
      organizationId,
      innovationRecordId: modelInnovationId,
      recommendationType: IPRecommendationType.AI_ASSET,
      rationale: "Recommended for review as a potential AI asset requiring technical validation.",
      reviewerId: counselId,
      reviewedAt: new Date("2026-01-16T15:00:00.000Z"),
    },
  });

  await prisma.patentMatter.upsert({
    where: { id: patentMatterId },
    update: {
      title: "Evidence-linked registry workflow review",
      status: PatentMatterStatus.COUNSEL_REVIEW,
      filingType: "Provisional candidate",
      notes: "Potential patent candidate requiring attorney review before any filing decision.",
    },
    create: {
      id: patentMatterId,
      organizationId,
      innovationRecordId: registryInnovationId,
      title: "Evidence-linked registry workflow review",
      status: PatentMatterStatus.COUNSEL_REVIEW,
      filingType: "Provisional candidate",
      notes: "Potential patent candidate requiring attorney review before any filing decision.",
    },
  });

  await prisma.tradeSecretRecord.upsert({
    where: { id: tradeSecretId },
    update: {
      title: "AI model evaluation workflow handling",
      protectionMeasures: "Limit access to the innovation team and IP counsel while review is pending.",
      accessRestrictions: "Restricted demo access only.",
      status: TradeSecretStatus.UNDER_REVIEW,
      notes: "Potential trade secret candidate; requires human review before final classification.",
    },
    create: {
      id: tradeSecretId,
      organizationId,
      innovationRecordId: modelInnovationId,
      title: "AI model evaluation workflow handling",
      protectionMeasures: "Limit access to the innovation team and IP counsel while review is pending.",
      accessRestrictions: "Restricted demo access only.",
      status: TradeSecretStatus.UNDER_REVIEW,
      notes: "Potential trade secret candidate; requires human review before final classification.",
    },
  });

  await prisma.aIAsset.upsert({
    where: { id: aiAssetId },
    update: {
      name: "Innovation review assistant workflow",
      assetType: AIAssetType.AGENT,
      description: "Demo AI asset record for a review-assistance workflow.",
      owner: "Innovation team",
      notes: "Tracked as an AI asset candidate pending governance review.",
    },
    create: {
      id: aiAssetId,
      organizationId,
      relatedInnovationRecordId: modelInnovationId,
      name: "Innovation review assistant workflow",
      assetType: AIAssetType.AGENT,
      description: "Demo AI asset record for a review-assistance workflow.",
      owner: "Innovation team",
      notes: "Tracked as an AI asset candidate pending governance review.",
    },
  });

  await prisma.competitor.upsert({
    where: { id: competitorId },
    update: {
      name: "Example Market Participant",
      website: "https://example.com",
      notes: "Demo competitor reference for future strategy workflows.",
    },
    create: {
      id: competitorId,
      organizationId,
      name: "Example Market Participant",
      website: "https://example.com",
      notes: "Demo competitor reference for future strategy workflows.",
    },
  });

  await prisma.report.upsert({
    where: { id: discoveryReportId },
    update: {
      reportType: ReportType.INNOVATION_DISCOVERY,
      title: "Demo Innovation Discovery Report",
      content: "Draft report showing potential patent candidates, potential trade secret candidates, and AI assets requiring human review.",
      generatedById: executiveId,
    },
    create: {
      id: discoveryReportId,
      organizationId,
      reportType: ReportType.INNOVATION_DISCOVERY,
      title: "Demo Innovation Discovery Report",
      content: "Draft report showing potential patent candidates, potential trade secret candidates, and AI assets requiring human review.",
      generatedById: executiveId,
    },
  });

  await prisma.report.upsert({
    where: { id: patentReportId },
    update: {
      reportType: ReportType.PATENT_STRATEGY_RECOMMENDATION,
      title: "Demo Patent Strategy and Recommendation Report",
      content: "Draft strategy report for IP counsel review. The report does not state that any AI output is legally final.",
      generatedById: counselId,
    },
    create: {
      id: patentReportId,
      organizationId,
      reportType: ReportType.PATENT_STRATEGY_RECOMMENDATION,
      title: "Demo Patent Strategy and Recommendation Report",
      content: "Draft strategy report for IP counsel review. The report does not state that any AI output is legally final.",
      generatedById: counselId,
    },
  });

  await prisma.auditLog.upsert({
    where: { id: "demo-audit-file-upload" },
    update: {
      userId: contributorId,
      action: "uploaded_file",
      entityType: "UploadedFile",
      entityId: architectureFileId,
      metadata: { filename: "architecture-notes.txt", demo: true },
    },
    create: {
      id: "demo-audit-file-upload",
      organizationId,
      userId: contributorId,
      action: "uploaded_file",
      entityType: "UploadedFile",
      entityId: architectureFileId,
      metadata: { filename: "architecture-notes.txt", demo: true },
    },
  });

  await prisma.auditLog.upsert({
    where: { id: "demo-audit-draft-innovation" },
    update: {
      userId: counselId,
      action: "created_draft_innovation",
      entityType: "InnovationRecord",
      entityId: registryInnovationId,
      metadata: { source: "mock_ai_provider", requiresHumanReview: true },
    },
    create: {
      id: "demo-audit-draft-innovation",
      organizationId,
      userId: counselId,
      action: "created_draft_innovation",
      entityType: "InnovationRecord",
      entityId: registryInnovationId,
      metadata: { source: "mock_ai_provider", requiresHumanReview: true },
    },
  });

  await prisma.auditLog.upsert({
    where: { id: "demo-audit-report-generated" },
    update: {
      userId: executiveId,
      action: "generated_report",
      entityType: "Report",
      entityId: discoveryReportId,
      metadata: { reportType: "INNOVATION_DISCOVERY", demo: true },
    },
    create: {
      id: "demo-audit-report-generated",
      organizationId,
      userId: executiveId,
      action: "generated_report",
      entityType: "Report",
      entityId: discoveryReportId,
      metadata: { reportType: "INNOVATION_DISCOVERY", demo: true },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
