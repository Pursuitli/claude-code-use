import type { Chapter } from '../../types';

/* The bank itself lives in questions-a.ts / questions-b.ts and is rendered by
   the 'interview/bank' widget so it can be filtered by category. */
export const chapter: Chapter = {
  id: 'interview/questions',
  title: { zh: '面試題庫', en: 'Question bank' },
  summary: {
    zh: '五十幾條貼近呢個職位嘅題目。每條都有：面試官想知咩、點樣推理、強答案（英文連中文對照）、弱答案同點解弱、同埋追問。用法：先遮住答案自己用英文講九十秒，再撳開對照。',
    en: 'Fifty-plus questions close to this role. Each has: what is being assessed, how to reason, a strong answer (English with Chinese), a weak answer and why, and follow-ups. Method: answer aloud in English for ninety seconds first, then open the card.',
  },
  minutes: 90,
  outcomes: [
    { zh: '任何一類題目都有一套推理次序，而唔係背答案', en: 'Have a reasoning order for every question type instead of memorised answers' },
    { zh: '用英文喺九十秒內講完一個有結論、有理由、有 trade-off 嘅答案', en: 'Deliver a conclusion, the reasons and the trade-off in ninety seconds of English' },
    { zh: '分得出強答案同弱答案嘅差別', en: 'Tell a strong answer from a weak one' },
  ],
  blocks: [
    { t: 'callout', kind: 'tip', body: { zh: '示範答案係**示意**，唔係標準答案。入面嘅數字同產品名以 2026-12-12 嘅公開資料為準；面試前請再核實一次，並換成你自己嘅真實經歷。', en: 'Model answers are **illustrative**, not canonical. Numbers and product names follow public information as of 2026-12-12; re-verify before the interview and substitute your own real experience.' } },
    { t: 'widget', id: 'interview/bank' },
  ],
};
