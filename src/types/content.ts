/**
 * Core educational domain types for PhantomYar (Phase 5).
 * Supports competency-based preclinical progression, transparent epistemic
 * classifications, interactive dental atlas, structured rubrics, and
 * adaptive/spaced-repetition learning without sacrificing backwards compatibility.
 */

export type ContentStatus =
  | 'planned'
  | 'draft'
  | 'source-required'
  | 'needs-review'
  | 'reviewed';

export type VerificationStatus =
  | 'source-verified'
  | 'source-unverified'
  | 'faculty-review-pending'
  | 'faculty-reviewed';

export type ContentReviewWorkflowStatus =
  | 'draft'
  | 'needs-source-verification'
  | 'needs-scientific-review'
  | 'ready-for-educational-review'
  | 'reviewed-for-educational-use';

export type BloomLevel =
  | 'remember'
  | 'understand'
  | 'apply-simulation'
  | 'analyze'
  | 'evaluate'
  | 'reflect';

export type EvidenceClassification =
  | 'established-science'
  | 'educational-simplification'
  | 'model-specific'
  | 'instructor-verification-required';

export type DifficultyMode = 'beginner' | 'intermediate' | 'advanced' | 'mastery';

export type CategoryIconKey =
  | 'drill'
  | 'git-branch'
  | 'crown'
  | 'layers'
  | 'component'
  | 'activity'
  | 'scissors'
  | 'smile'
  | 'align-center'
  | 'scan'
  | 'shapes'
  | 'flask-conical'
  | 'shield-check'
  | 'armchair';

export interface Category {
  id: string;
  slug: string;
  titleFa: string;
  titleEn: string;
  descriptionFa: string;
  icon: CategoryIconKey;
  order: number;
  contentStatus: ContentStatus;
  taskIds: string[];
  keywords?: string[];
  competencyIds?: string[];
}

export type DifficultyLevel = 'introductory' | 'intermediate' | 'advanced';

export type ChecklistCategoryType =
  | 'preparation'
  | 'instruments'
  | 'materials'
  | 'steps'
  | 'quality-control'
  | 'deliverables'
  | 'final-review';

export interface ChecklistItemDefinition {
  id: string;
  checklistType: ChecklistCategoryType;
  title: string;
  description?: string;
  isRequired: boolean;
  relatedStepId?: string;
}

export interface TaskSection {
  id: string;
  titleFa: string;
  titleEn?: string;
  content: string;
  referenceIds: string[];
}

export interface EducationalStep {
  id: string;
  order: number;
  titleFa: string;
  titleEn: string;
  explanation: string;
  substeps: string[];
  importantNotes: string[];
  qualityChecks: string[];
  imageIds: string[];
  referenceIds: string[];
}

export interface TaskCheckpoint {
  id: string;
  title: string;
  description: string;
  relatedStepIds: string[];
  referenceIds: string[];
}

export interface CommonMistake {
  id: string;
  title: string;
  cause: string;
  whyItMatters?: string;
  prevention: string;
  correction?: string;
  relatedStepIds: string[];
  referenceIds: string[];
}

export interface EvaluationCriterion {
  id: string;
  title: string;
  acceptanceThreshold: string;
  rejectionCriteria?: string;
  referenceIds: string[];
}

export interface Deliverable {
  id: string;
  title: string;
  description: string;
  requiredCount: number;
  criteria: string[];
  isMandatory: boolean;
  relatedStepIds: string[];
}

export interface GlossaryTerm {
  termFa: string;
  termEn: string;
  definitionFa?: string;
}

export interface ComparisonTableData {
  titleFa: string;
  captionFa?: string;
  headers: string[];
  rows: string[][];
}

export type RubricCriterionLevel =
  | 'not-demonstrated'
  | 'developing'
  | 'competent'
  | 'mastered';

export interface RubricLevelDescriptor {
  level: RubricCriterionLevel;
  labelFa: string;
  descriptorFa: string;
  points: number;
}

export interface RubricCriterion {
  id: string;
  titleFa: string;
  titleEn?: string;
  weight: number;
  levels: RubricLevelDescriptor[];
}

export type ImagePipelineStatus = 'image-pending' | 'image-integrated';
export type AcademicReviewStatus = 'academic-review-pending' | 'academically-reviewed';

export interface PracticalTask {
  id: string;
  slug: string;
  categoryId: string;
  titleFa: string;
  titleEn: string;
  shortDescription: string;
  fullIntroduction?: string;
  educationalRelevance?: string;
  difficulty: DifficultyLevel;
  estimatedDuration: string;
  modelRequirement?: string;
  toothSpecification?: string;
  learningObjectives: string[];
  prerequisites: string[];
  prerequisiteTaskIds?: string[];
  competencyIds?: string[];
  bloomLevel?: BloomLevel;
  evidenceClassification?: EvidenceClassification;
  epistemicNoteFa?: string;
  reviewStatus?: ContentReviewWorkflowStatus;
  contentVersion?: string;
  requiredInstruments: string[];
  requiredMaterials: string[];
  instrumentIds?: string[];
  materialIds?: string[];
  preparation: string[];
  conceptualOverview?: string;
  sections: TaskSection[];
  steps: EducationalStep[];
  clinicalLabNotes?: string[];
  checkpoints: TaskCheckpoint[];
  commonMistakes: CommonMistake[];
  evaluationCriteria: EvaluationCriterion[];
  rubricCriteria?: RubricCriterion[];
  completionIndicators?: string[];
  deliverables: Deliverable[];
  sampleCountPolicy?: string;
  institutionalVariationNote?: string;
  safetyNotice?: string;
  checklists?: ChecklistItemDefinition[];
  comparisonTable?: ComparisonTableData;
  furtherStudyTopics?: string[];
  glossary?: GlossaryTerm[];
  keywords?: string[];
  questionIds?: string[];
  atlasIds?: string[];
  images: string[];
  referenceIds: string[];
  relatedTaskIds: string[];
  contentStatus: ContentStatus;
  verificationStatus: VerificationStatus;
  imageStatus?: ImagePipelineStatus;
  academicReviewStatus?: AcademicReviewStatus;
  lastReviewed: string | null;
}

export type ReferenceType =
  | 'textbook'
  | 'university-manual'
  | 'clinical-guideline'
  | 'journal-article'
  | 'atlas'
  | 'open-textbook';

export interface Reference {
  id: string;
  title: string;
  authors: string[];
  edition: string;
  publisher: string;
  publicationYear: number;
  isbn?: string;
  doi?: string;
  officialUrl?: string;
  chapter?: string;
  pageRange?: string;
  dateAccessed?: string;
  verificationNote?: string;
  referenceType: ReferenceType;
  verificationStatus: VerificationStatus;
  evidenceClassification?: EvidenceClassification;
  relatedCategoryIds?: string[];
}

export type ImageType =
  | 'main-task'
  | 'step'
  | 'photograph'
  | 'diagram'
  | 'instrument'
  | 'material'
  | 'radiograph'
  | 'anatomy-model'
  | 'reference-illustration'
  | 'comparison-before'
  | 'comparison-after';

export type ImageModificationStatus =
  | 'unmodified-original'
  | 'resized-or-cropped'
  | 'original-diagram';

export interface EducationalImage {
  id: string;
  assetId?: string;
  filename: string;
  localPath: string;
  titleEn?: string;
  altFa: string;
  captionFa: string;
  associatedCategoryId?: string;
  associatedTaskId?: string;
  associatedStepId?: string;
  comparisonGroupId?: string;
  source: string;
  sourcePageUrl?: string;
  directFileUrl?: string;
  creator: string;
  license: string;
  licenseUrl?: string;
  attribution?: string;
  usageRights: string;
  modificationStatus?: ImageModificationStatus;
  dateAccessed?: string;
  imageType: ImageType;
  order: number;
  downloadStatus?: 'verified' | 'pending' | 'failed';
  downloadedAt?: string;
}

export interface InstrumentItem {
  id: string;
  slug: string;
  nameFa: string;
  nameEn: string;
  abbreviation?: string;
  categoryFa: string;
  identificationDescriptionFa: string;
  educationalPurposeFa: string;
  componentsFa?: string[];
  commonNamingMistakesFa?: string[];
  handlingNotesFa?: string;
  relatedCategoryIds: string[];
  relatedTaskIds: string[];
  imageIds: string[];
  referenceIds: string[];
  verificationStatus: VerificationStatus;
  keywords?: string[];
}

export interface MaterialItem {
  id: string;
  slug: string;
  nameFa: string;
  nameEn: string;
  classificationFa: string;
  compositionFa?: string;
  physicalPropertiesFa: string[];
  educationalApplicationsFa: string[];
  handlingAndStorageFa?: string;
  precautionsFa?: string[];
  ifuReminderFa?: string;
  relatedCategoryIds: string[];
  relatedTaskIds: string[];
  imageIds: string[];
  referenceIds: string[];
  verificationStatus: VerificationStatus;
  keywords?: string[];
}

export interface GlossaryEntry {
  id: string;
  termFa: string;
  termEn: string;
  abbreviation?: string;
  definitionFa: string;
  categoryId: string;
  relatedTaskIds: string[];
  referenceIds: string[];
  synonymsFa?: string[];
  synonymsEn?: string[];
}

export type KnowledgeQuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'fill-blank'
  | 'image-identification'
  | 'label-identification'
  | 'instrument-identification'
  | 'material-classification'
  | 'anatomy-identification'
  | 'sequence-understanding'
  | 'matching'
  | 'error-recognition'
  | 'short-answer'
  | 'comparison'
  | 'scenario';

export interface KnowledgeCheckQuestion {
  id: string;
  categoryId: string;
  questionType: KnowledgeQuestionType;
  difficulty: DifficultyLevel;
  promptFa: string;
  promptEn?: string;
  options?: string[];
  correctAnswer: string;
  correctOptionIndex?: number;
  explanationFa: string;
  relatedTaskId: string;
  relatedImageId?: string;
  competencyId?: string;
  conceptTagFa?: string;
  referenceIds: string[];
}

export interface CompetencyOutcome {
  id: string;
  titleFa: string;
  titleEn: string;
  bloomLevel: BloomLevel;
  descriptionFa: string;
  evidenceIndicatorsFa: string[];
}

export interface Competency {
  id: string;
  code: string;
  titleFa: string;
  titleEn: string;
  domainFa: string;
  domainEn: string;
  frameworkAlignmentNoteFa: string;
  descriptionFa: string;
  relatedCategoryIds: string[];
  outcomes: CompetencyOutcome[];
  requiredTaskIds: string[];
  requiredQuestionIds: string[];
  referenceIds: string[];
}

export interface LearningPathStage {
  id: string;
  order: number;
  titleFa: string;
  descriptionFa: string;
  taskIds: string[];
  recommendedQuestionIds: string[];
  atlasItemIds?: string[];
}

export interface LearningPath {
  id: string;
  slug: string;
  titleFa: string;
  titleEn: string;
  descriptionFa: string;
  targetAudienceFa: string;
  difficultyMode: DifficultyMode;
  estimatedHours: number;
  prerequisitePathIds: string[];
  competencyIds: string[];
  categoryIds: string[];
  stages: LearningPathStage[];
  finalAssessmentQuestionIds: string[];
  referenceIds: string[];
}

export interface AtlasHotspot {
  id: string;
  labelFa: string;
  labelEn: string;
  xPercent: number;
  yPercent: number;
  descriptionFa: string;
  relatedGlossaryId?: string;
}

export interface AtlasCallout {
  labelFa: string;
  labelEn?: string;
  noteFa: string;
}

export interface AtlasItem {
  id: string;
  slug: string;
  domainId: string;
  domainTitleFa: string;
  domainTitleEn: string;
  titleFa: string;
  titleEn: string;
  descriptionFa: string;
  imageId: string;
  comparisonImageId?: string;
  supportsHotspots: boolean;
  hotspots?: AtlasHotspot[];
  structuredCallouts: AtlasCallout[];
  relatedCategoryIds: string[];
  relatedTaskIds: string[];
  relatedGlossaryIds: string[];
  relatedQuestionIds: string[];
  referenceIds: string[];
  evidenceClassification: EvidenceClassification;
}

export type FlashcardSourceType =
  | 'glossary'
  | 'instrument'
  | 'material'
  | 'atlas'
  | 'task-concept'
  | 'custom';

export interface FlashcardItem {
  id: string;
  deckId: string;
  sourceType: FlashcardSourceType;
  categoryId: string;
  frontFa: string;
  frontEn?: string;
  backFa: string;
  backDetailFa?: string;
  imageId?: string;
  relatedTaskId?: string;
  referenceIds: string[];
}
