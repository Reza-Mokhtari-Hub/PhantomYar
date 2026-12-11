import type { PracticalTask } from '@/src/types/content';
import { TASKS_OPERATIVE_ENDO } from './tasksOperativeEndo';
import { TASKS_FIXED_PROSTHO } from './tasksFixedProstho';
import { TASKS_COMPLETE_DENTURE } from './tasksCompleteDenture';
import { TASKS_RPD } from './tasksRpd';
import { TASKS_PERIO_SURG } from './tasksPerioSurg';
import { TASKS_PED_ORTHO } from './tasksPedOrtho';
import { TASKS_RAD_ANAT } from './tasksRadAnat';
import { TASKS_MATERIALS } from './tasksMat';
import { TASKS_IC_ERG } from './tasksIcErg';
import { TASKS_OP_ENDO_P4 } from './tasksOpEndoP4';
import { TASKS_FIXED_COMPLETE_P4 } from './tasksFixedCompleteP4';
import { TASKS_RPD_PERIO_P4 } from './tasksRpdPerioP4';
import { TASKS_SURG_PED_P4 } from './tasksSurgPedP4';
import { TASKS_ORTHO_RAD_P4 } from './tasksOrthoRadP4';
import { TASKS_ANAT_MAT_P4 } from './tasksAnatMatP4';
import { TASKS_IC_ERG_P4 } from './tasksIcErgP4';
import { TASKS_P5_PART_1 } from './tasksP5Part1';
import { TASKS_P5_PART_2 } from './tasksP5Part2';
import { enrichPracticalTasksP5 } from './taskEnrichmentsP5';

/**
 * Complete PhantomYar practical tasks registry (154 enriched preclinical exercises across 14 modules).
 */
export const PRACTICAL_TASKS: PracticalTask[] = enrichPracticalTasksP5([
  ...TASKS_OPERATIVE_ENDO,
  ...TASKS_FIXED_PROSTHO,
  ...TASKS_COMPLETE_DENTURE,
  ...TASKS_RPD,
  ...TASKS_PERIO_SURG,
  ...TASKS_PED_ORTHO,
  ...TASKS_RAD_ANAT,
  ...TASKS_MATERIALS,
  ...TASKS_IC_ERG,
  ...TASKS_OP_ENDO_P4,
  ...TASKS_FIXED_COMPLETE_P4,
  ...TASKS_RPD_PERIO_P4,
  ...TASKS_SURG_PED_P4,
  ...TASKS_ORTHO_RAD_P4,
  ...TASKS_ANAT_MAT_P4,
  ...TASKS_IC_ERG_P4,
  ...TASKS_P5_PART_1,
  ...TASKS_P5_PART_2,
]);

export interface TaskSectionDescriptor {
  number: number;
  anchorId: string;
  titleFa: string;
  titleEn: string;
  emptyMessageFa: string;
  collapsible?: boolean;
}

/**
 * The 20 required sections of every PracticalTaskPage template.
 * Used for table of contents navigation and consistent structured rendering.
 */
export const PRACTICAL_TASK_TEMPLATE_SECTIONS: TaskSectionDescriptor[] = [
  {
    number: 1,
    anchorId: 'sec-title',
    titleFa: 'عنوان تمرین',
    titleEn: 'Exercise Title',
    emptyMessageFa: 'عنوان فارسی و انگلیسی تمرین پس از ثبت محتوای رسمی در این بخش نمایش داده می‌شود.',
  },
  {
    number: 2,
    anchorId: 'sec-category',
    titleFa: 'نام فانتوم یا درس مربوطه',
    titleEn: 'Related Phantom / Course',
    emptyMessageFa: 'ارتباط تمرین با بخش فانتوم مربوطه و سطح تمرین در اینجا مشخص خواهد شد.',
  },
  {
    number: 3,
    anchorId: 'sec-introduction',
    titleFa: 'معرفی و اهمیت تمرین',
    titleEn: 'Introduction & Clinical Relevance',
    emptyMessageFa: 'توضیح نقش این تمرین در مهارت‌های آزمایشگاه پره‌کلینیک در مرحله بعد تکمیل می‌شود.',
  },
  {
    number: 4,
    anchorId: 'sec-objectives',
    titleFa: 'اهداف آموزشی',
    titleEn: 'Learning Objectives',
    emptyMessageFa: 'فهرست اهداف رفتاری و مهارتی تمرین پس از بازبینی منابع علمی اضافه خواهد شد.',
    collapsible: true,
  },
  {
    number: 5,
    anchorId: 'sec-prerequisites',
    titleFa: 'پیش‌نیازها',
    titleEn: 'Prerequisites',
    emptyMessageFa: 'دروس یا تمرین‌های پیش‌نیاز این مهارت در این قسمت ثبت می‌شوند.',
    collapsible: true,
  },
  {
    number: 6,
    anchorId: 'sec-instruments',
    titleFa: 'ابزارهای موردنیاز',
    titleEn: 'Required Instruments',
    emptyMessageFa: 'فهرست ابزارهای دستی، چرخشی و فرزهای استاندارد پس از تدوین مستندات افزوده می‌شود.',
    collapsible: true,
  },
  {
    number: 7,
    anchorId: 'sec-materials',
    titleFa: 'مواد مصرفی',
    titleEn: 'Required Materials',
    emptyMessageFa: 'مواد مصرفی آزمایشگاهی مورد نیاز این تمرین هنوز ثبت نشده است.',
    collapsible: true,
  },
  {
    number: 8,
    anchorId: 'sec-preparation',
    titleFa: 'آماده‌سازی اولیه',
    titleEn: 'Initial Setup & Preparation',
    emptyMessageFa: 'مراحل آماده‌سازی مدل فانتوم، پوزیشن و تجهیزات ایمنی قبل از شروع کار در اینجا قرار می‌گیرد.',
    collapsible: true,
  },
  {
    number: 9,
    anchorId: 'sec-steps-overview',
    titleFa: 'مراحل انجام کار',
    titleEn: 'Procedure Steps Overview',
    emptyMessageFa: 'ساختار مرحله‌به‌مرحله انجام تمرین (همراه با قابلیت علامت‌گذاری پیشرفت) در مرحله بعد اضافه می‌شود.',
  },
  {
    number: 10,
    anchorId: 'sec-step-explanations',
    titleFa: 'توضیحات هر مرحله',
    titleEn: 'Detailed Step Explanations',
    emptyMessageFa: 'شرح دقیق هر گام همراه با ریزمرحله‌ها و ارجاع به کتاب مرجع در این بخش نمایش داده می‌شود.',
    collapsible: true,
  },
  {
    number: 11,
    anchorId: 'sec-images',
    titleFa: 'تصاویر آموزشی مرتبط',
    titleEn: 'Educational Visual Gallery',
    emptyMessageFa: 'تصاویر مستند با ذکر منبع، پدیدآورنده و مجوز استفاده در مرحله بعد به پروژه افزوده می‌شوند.',
    collapsible: true,
  },
  {
    number: 12,
    anchorId: 'sec-important-notes',
    titleFa: 'نکات مهم هر مرحله',
    titleEn: 'Key Clinical & Lab Notes',
    emptyMessageFa: 'توصیه‌های کلیدی و نکات تکنیکی برای هر گام در این بخش فهرست خواهد شد.',
    collapsible: true,
  },
  {
    number: 13,
    anchorId: 'sec-quality-checkpoints',
    titleFa: 'نقاط کنترل کیفیت',
    titleEn: 'Quality Control Checkpoints',
    emptyMessageFa: 'ایستگاه‌های کنترل کیفیت حین انجام کار برای خودارزیابی دانشجو در اینجا ثبت می‌شوند.',
    collapsible: true,
  },
  {
    number: 14,
    anchorId: 'sec-common-mistakes',
    titleFa: 'اشتباهات رایج',
    titleEn: 'Common Mistakes & Prevention',
    emptyMessageFa: 'خطاهای متداول آزمایشگاهی، علت بروز و راهکار پیشگیری از آن‌ها در مرحله بعد تکمیل می‌شود.',
    collapsible: true,
  },
  {
    number: 15,
    anchorId: 'sec-evaluation-method',
    titleFa: 'نحوه ارزیابی نتیجه',
    titleEn: 'Outcome Evaluation Method',
    emptyMessageFa: 'روش بررسی نهایی کار (معاینه چشمی، پروب، اندازه‌گیری میلی‌متری) در این بخش قرار می‌گیرد.',
    collapsible: true,
  },
  {
    number: 16,
    anchorId: 'sec-acceptance-criteria',
    titleFa: 'معیارهای پذیرش کار',
    titleEn: 'Acceptance Criteria',
    emptyMessageFa: 'شاخص‌های دقیق پذیرش یا نیاز به اصلاح کار پس از اعتبارسنجی منابع افزوده خواهد شد.',
    collapsible: true,
  },
  {
    number: 17,
    anchorId: 'sec-deliverables',
    titleFa: 'کارهای قابل تحویل به استاد',
    titleEn: 'Instructor Deliverables',
    emptyMessageFa: 'موارد الزامی و تعداد نمونه‌های قابل تحویل به استاد راهنما در این قسمت مشخص می‌شود.',
    collapsible: true,
  },
  {
    number: 18,
    anchorId: 'sec-final-checklist',
    titleFa: 'چک‌لیست نهایی',
    titleEn: 'Final Pre-Submission Checklist',
    emptyMessageFa: 'چک‌لیست تعاملی نهایی پیش از ارائه کار به استاد در مرحله بعد فعال خواهد شد.',
    collapsible: true,
  },
  {
    number: 19,
    anchorId: 'sec-references',
    titleFa: 'منابع علمی',
    titleEn: 'Scientific References',
    emptyMessageFa: 'منابع علمی معتبر همراه با نام کتاب، ویرایش، فصل، شماره صفحه و وضعیت اعتبارسنجی در این بخش نمایش داده می‌شوند.',
    collapsible: true,
  },
  {
    number: 20,
    anchorId: 'sec-related-tasks',
    titleFa: 'تمرین‌های مرتبط',
    titleEn: 'Related Exercises',
    emptyMessageFa: 'پیوند به تمرین‌های مرتبط در همین بخش یا بخش‌های مجاور در مرحله بعد تکمیل می‌شود.',
  },
];
