import type { Chapter } from '../types';
import { chapter as foundations_landscape } from './foundations/landscape';
import { chapter as foundations_databases } from './foundations/databases';
import { chapter as foundations_storage } from './foundations/storage';
import { chapter as foundations_pipelines } from './foundations/pipelines';
import { chapter as foundations_distributed } from './foundations/distributed';
import { chapter as foundations_governance } from './foundations/governance';
import { chapter as products_map } from './products/map';
import { chapter as products_analytics } from './products/analytics';
import { chapter as products_operational } from './products/operational';
import { chapter as products_pipelines } from './products/pipelines';
import { chapter as products_security } from './products/security';
import { chapter as bigquery_basics } from './bigquery/basics';
import { chapter as bigquery_playground } from './bigquery/playground';
import { chapter as bigquery_performance_cost } from './bigquery/performance-cost';
import { chapter as bigquery_lakehouse_ai } from './bigquery/lakehouse-ai';
import { chapter as bigquery_dashboard } from './bigquery/dashboard';
import { chapter as bigquery_migration_handson } from './bigquery/migration-handson';
import { chapter as architecture_simulator } from './architecture/simulator';
import { chapter as architecture_payment_case } from './architecture/payment-case';
import { chapter as ai_platform } from './ai/platform';
import { chapter as ai_rag_agents } from './ai/rag-agents';
import { chapter as ai_governance } from './ai/governance';
import { chapter as competitive_landscape } from './competitive/landscape';
import { chapter as competitive_head_to_head } from './competitive/head-to-head';
import { chapter as competitive_scenarios } from './competitive/scenarios';
import { chapter as partners_economics } from './partners/economics';
import { chapter as partners_calculators } from './partners/calculators';
import { chapter as partners_alignment } from './partners/alignment';
import { chapter as deals_lifecycle } from './deals/lifecycle';
import { chapter as deals_scenarios } from './deals/scenarios';
import { chapter as roi_rigor } from './roi/rigor';
import { chapter as roi_funnel } from './roi/funnel';
import { chapter as ai_native_playbook } from './ai-native/playbook';
import { chapter as ai_native_dashboard } from './ai-native/dashboard';
import { chapter as interview_reasoning } from './interview/reasoning';
import { chapter as interview_questions } from './interview/questions';
import { chapter as interview_cases } from './interview/cases';

const ALL: Chapter[] = [
  foundations_landscape,
  foundations_databases,
  foundations_storage,
  foundations_pipelines,
  foundations_distributed,
  foundations_governance,
  products_map,
  products_analytics,
  products_operational,
  products_pipelines,
  products_security,
  bigquery_basics,
  bigquery_playground,
  bigquery_performance_cost,
  bigquery_lakehouse_ai,
  bigquery_dashboard,
  bigquery_migration_handson,
  architecture_simulator,
  architecture_payment_case,
  ai_platform,
  ai_rag_agents,
  ai_governance,
  competitive_landscape,
  competitive_head_to_head,
  competitive_scenarios,
  partners_economics,
  partners_calculators,
  partners_alignment,
  deals_lifecycle,
  deals_scenarios,
  roi_rigor,
  roi_funnel,
  ai_native_playbook,
  ai_native_dashboard,
  interview_reasoning,
  interview_questions,
  interview_cases,
];

export const CHAPTERS: Record<string, Chapter> = Object.fromEntries(ALL.filter(Boolean).map((c) => [c.id, c]));
export function getChapter(id: string): Chapter | undefined { return CHAPTERS[id]; }
