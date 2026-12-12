'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { Check, Copy, Pause, Play, RotateCcw, Save, Shuffle, Trash2, TriangleAlert } from 'lucide-react';
import { useLang } from '@/lib/gcp/store';
import { Button, Eyebrow, Panel, Segmented, Stat, cx } from '../../_components/ui';

type B = { zh: string; en: string };

/* ------------------------------------------------------------------
   answer-builder: a five-part scaffold for a spoken interview answer
------------------------------------------------------------------- */

type QType = 'product' | 'competitive' | 'strategy' | 'investment' | 'behavioural';
type PartKey = 'conclusion' | 'reasons' | 'evidence' | 'tradeoff' | 'ask';
const PART_KEYS: PartKey[] = ['conclusion', 'reasons', 'evidence', 'tradeoff', 'ask'];

const TYPES: Record<QType, { label: B; example: string; parts: Record<PartKey, { label: B; hint: B }> }> = {
  product: {
    label: { zh: '產品選型', en: 'Product selection' },
    example: 'When would you recommend Spanner instead of AlloyDB?',
    parts: {
      conclusion: { label: { zh: '結論（第一句）', en: 'Conclusion (first sentence)' }, hint: { zh: '一句講晒：邊個產品、喺咩條件下。', en: 'One sentence: which product, under which condition.' } },
      reasons: { label: { zh: '理由：workload 形狀同限制', en: 'Reasons: workload shape and constraints' }, hint: { zh: '每行一個理由，最多三個：寫入量、consistency、兼容性、成本下限。', en: 'One reason per line, three at most: write volume, consistency, compatibility, cost floor.' } },
      evidence: { label: { zh: '證據：一個數字或一個客戶', en: 'Evidence: one number or one customer' }, hint: { zh: 'SLA、list price、公開客戶案例，講埋日期。', en: 'An SLA, a list price or a public customer story, with its date.' } },
      tradeoff: { label: { zh: 'Trade-off：幾時我會推薦另一個', en: 'Trade-off: when I would recommend the other one' }, hint: { zh: '講清楚代價，同埋咩情況下答案會反轉。', en: 'Name the cost, and the condition that flips the answer.' } },
      ask: { label: { zh: '收尾：我會問客人嘅一條問題', en: 'Close: the one question I would ask the customer' }, hint: { zh: '最能分辨兩個選項嗰條問題。', en: 'The question that best separates the two options.' } },
    },
  },
  competitive: {
    label: { zh: '競爭對比', en: 'Competitive' },
    example: 'Why should a customer choose BigQuery instead of Snowflake?',
    parts: {
      conclusion: { label: { zh: '結論（先承認，再定位）', en: 'Conclusion (concede, then position)' }, hint: { zh: '承認 competitor 一個真實強項，再講我哋喺咩情況下係更好嘅選擇。', en: 'Concede one real strength, then say in which situation we are the better choice.' } },
      reasons: { label: { zh: '分辨因素（discriminator）', en: 'Discriminators' }, hint: { zh: '每行一個，只講喺呢個客人身上真係有分別嘅嘢。', en: 'One per line; only what actually differs for this customer.' } },
      evidence: { label: { zh: '證明', en: 'Proof' }, hint: { zh: '價錢單位、公開數字、參考客戶。', en: 'Pricing unit, a published number, a reference customer.' } },
      tradeoff: { label: { zh: '幾時我唔會推薦我哋', en: 'When I would NOT recommend us' }, hint: { zh: '一個具體情況。冇呢句，成個答案聽落似宣傳。', en: 'One concrete situation. Without it the answer sounds like marketing.' } },
      ask: { label: { zh: '下一步', en: 'Next step' }, hint: { zh: '建議一個細、可量度嘅驗證。', en: 'Propose a small, measurable test.' } },
    },
  },
  strategy: {
    label: { zh: '策略／增長', en: 'Strategy / growth' },
    example: 'How would you increase Google Cloud consumption across ASEAN?',
    parts: {
      conclusion: { label: { zh: '結論：我會押邊三注', en: 'Conclusion: the three bets' }, hint: { zh: '一句講晒三個押注，唔好由背景講起。', en: 'Name the three bets in one sentence; do not start with background.' } },
      reasons: { label: { zh: '點解係呢三注（driver tree）', en: 'Why these three (driver tree)' }, hint: { zh: '每行一注：佢推動邊個 driver、邊個市場。', en: 'One bet per line: which driver and which market it moves.' } },
      evidence: { label: { zh: 'Metric 同數字', en: 'Metrics and numbers' }, hint: { zh: '一個 leading metric、一個 lagging metric，講明邊啲數係假設。', en: 'One leading and one lagging metric; say which numbers are assumptions.' } },
      tradeoff: { label: { zh: '風險同我唔做嘅嘢', en: 'Risks and what I would not do' }, hint: { zh: '最大風險，同埋你刻意放棄嘅市場或者做法。', en: 'The biggest risk, and the market or motion you deliberately skip.' } },
      ask: { label: { zh: '我需要你決定／支持嘅嘢', en: 'The decision or support I need' }, hint: { zh: '向 VP 提一個清晰嘅要求。', en: 'One clear ask of the VP.' } },
    },
  },
  investment: {
    label: { zh: '投資分配', en: 'Investment allocation' },
    example: 'How would you allocate a $1 million partner investment budget?',
    parts: {
      conclusion: { label: { zh: '結論：分配比例', en: 'Conclusion: the split' }, hint: { zh: '第一句就講比例同目標，例如「大約一半放喺…」。', en: 'Give the split and the objective in the first sentence.' } },
      reasons: { label: { zh: '組合邏輯', en: 'Portfolio logic' }, hint: { zh: '每行一項：預期回報、幾耐見效。', en: 'One line per bucket: expected return and time to impact.' } },
      evidence: { label: { zh: '數字同假設', en: 'Numbers and assumptions' }, hint: { zh: 'Conversion rate、每個 pilot 嘅成本、目標 consumption。講明係假設。', en: 'Conversion rates, cost per pilot, target consumption. Label assumptions.' } },
      tradeoff: { label: { zh: '護欄同停損條件', en: 'Guardrails and kill criteria' }, hint: { zh: '幾時停止加注、幾時將錢調去第二度。', en: 'When you stop funding and where the money moves.' } },
      ask: { label: { zh: '檢討節奏', en: 'Review cadence' }, hint: { zh: '幾時返嚟匯報、用咩數字。', en: 'When you report back and with which numbers.' } },
    },
  },
  behavioural: {
    label: { zh: '行為題', en: 'Behavioural' },
    example: 'Tell me about a time you turned around an underperforming partner.',
    parts: {
      conclusion: { label: { zh: '標題句：結果先行', en: 'Headline: result first' }, hint: { zh: '一句講件事同結果，等面試官知道聽緊乜。', en: 'One sentence with the situation and the result, so the interviewer knows where this goes.' } },
      reasons: { label: { zh: '背景同我嘅決定', en: 'Context and my decision' }, hint: { zh: '兩句背景，然後用「I decided…」講你自己做咗咩，唔好用 we。', en: 'Two sentences of context, then "I decided…": your own action, not "we".' } },
      evidence: { label: { zh: '結果（要有數字）', en: 'Result (with numbers)' }, hint: { zh: '金額、百分比、時間。', en: 'Money, percentage, time.' } },
      tradeoff: { label: { zh: '反思：代價同下次點做', en: 'Reflection: the cost and what I would change' }, hint: { zh: '真實嘅代價或者錯誤，唔好扮完美。', en: 'A real cost or mistake; do not pretend it was perfect.' } },
      ask: { label: { zh: '扣返呢份工', en: 'Link back to this role' }, hint: { zh: '一句：點解呢個經驗對呢個職位有用。', en: 'One sentence on why this matters for the role.' } },
    },
  },
};

type Parts = Record<PartKey, string>;
const EMPTY: Parts = { conclusion: '', reasons: '', evidence: '', tradeoff: '', ask: '' };
interface Draft { id: string; type: QType; question: string; parts: Parts; at: number }
const PREFIX = 'gcp-answer-';
const WPM = 140;

/** Latin words plus CJK characters (each counted as one word). */
function countWords(s: string) {
  const cjk = (s.match(/[㐀-鿿]/g) || []).length;
  const latin = (s.replace(/[㐀-鿿]/g, ' ').match(/[A-Za-z0-9$%€£'’.-]+/g) || []).filter((w) => /[A-Za-z0-9]/.test(w)).length;
  return cjk + latin;
}

function loadDrafts(): Draft[] {
  const out: Draft[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (!k || !k.startsWith(PREFIX)) continue;
      const d = JSON.parse(window.localStorage.getItem(k) || 'null');
      if (d && d.id && d.parts) out.push(d);
    }
  } catch { /* private mode */ }
  return out.sort((a, b) => b.at - a.at);
}

function AnswerBuilder() {
  const lang = useLang(); const zh = lang === 'zh';
  const [type, setType] = useState<QType>('competitive');
  const [question, setQuestion] = useState('');
  const [parts, setParts] = useState<Parts>(EMPTY);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [draftId, setDraftId] = useState<string | null>(null);
  const [note, setNote] = useState('');
  useEffect(() => { setDrafts(loadDrafts()); }, []);

  const def = TYPES[type];
  const assembled = PART_KEYS.map((k) => parts[k].trim()).filter(Boolean).join('\n\n');
  const words = countWords(assembled);
  const seconds = Math.round((words / WPM) * 60);
  const firstSentence = (parts.conclusion.trim().split(/(?<=[.!?。！？])\s+/)[0] || '').trim();
  const reasonLines = parts.reasons.split('\n').filter((l) => l.trim()).length;

  const flags = useMemo(() => {
    const f: { ok: boolean; label: B }[] = [];
    f.push({ ok: !!parts.conclusion.trim(), label: { zh: '第一部分有結論', en: 'A conclusion comes first' } });
    f.push({ ok: !!firstSentence && countWords(firstSentence) <= 30 && !/^(so|well|i think it depends|it depends|that'?s a (good|great) question)\b/i.test(firstSentence), label: { zh: '第一句 ≤ 30 字，而且唔係以 "It depends" / "Well" / "So" 開頭', en: 'First sentence is ≤ 30 words and does not open with "It depends" / "Well" / "So"' } });
    f.push({ ok: reasonLines >= 2 && reasonLines <= 3, label: { zh: `理由有兩至三行（而家 ${reasonLines} 行）`, en: `Two or three reasons, one per line (now ${reasonLines})` } });
    f.push({ ok: /\d/.test(assembled), label: { zh: '最少有一個數字', en: 'At least one number' } });
    f.push({ ok: !!parts.evidence.trim(), label: { zh: '有證據（數字、客戶或者來源）', en: 'Evidence is present (number, customer or source)' } });
    f.push({ ok: !!parts.tradeoff.trim(), label: { zh: '有 trade-off／幾時會推薦相反選擇', en: 'A trade-off, or when you would recommend the opposite' } });
    f.push({ ok: !!parts.ask.trim(), label: { zh: '有收尾（下一步或者要求）', en: 'A close (next step or ask)' } });
    f.push({ ok: words > 0 && seconds <= 120, label: { zh: `兩分鐘內講得完（估計 ${seconds} 秒）`, en: `Fits in two minutes (estimated ${seconds}s)` } });
    return f;
  }, [parts, assembled, firstSentence, reasonLines, words, seconds]);
  const missing = flags.filter((x) => !x.ok).length;

  const flash = (m: string) => { setNote(m); window.setTimeout(() => setNote(''), 1800); };
  const save = () => {
    if (!assembled) return;
    const id = draftId ?? String(Date.now());
    const d: Draft = { id, type, question: question.trim() || def.example, parts, at: Date.now() };
    try { window.localStorage.setItem(PREFIX + id, JSON.stringify(d)); setDraftId(id); setDrafts(loadDrafts()); flash(zh ? '已 storage 喺呢部裝置' : 'Saved on this device'); }
    catch { flash(zh ? 'Storage 唔到（瀏覽器封鎖咗 localStorage）' : 'Could not save (localStorage is blocked)'); }
  };
  const open = (d: Draft) => { setType(d.type); setQuestion(d.question); setParts({ ...EMPTY, ...d.parts }); setDraftId(d.id); };
  const remove = (id: string) => { try { window.localStorage.removeItem(PREFIX + id); } catch { /* ignore */ } if (draftId === id) setDraftId(null); setDrafts(loadDrafts()); };
  const clear = () => { setParts(EMPTY); setQuestion(''); setDraftId(null); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(assembled); flash(zh ? '已複製' : 'Copied'); }
    catch { flash(zh ? 'Replication 唔到，請手動揀選文字' : 'Copy failed; select the text manually'); }
  };

  return (
    <Panel>
      <Eyebrow>{zh ? '答案骨架' : 'Answer scaffold'}</Eyebrow>
      <div className="mt-1 text-[15px] font-semibold text-fg">{zh ? '揀題型，逐格填，然後大聲讀出嚟' : 'Pick a question type, fill each part, then say it aloud'}</div>
      <Segmented className="mt-3" size="sm" value={type} onChange={(v) => setType(v)} options={(Object.keys(TYPES) as QType[]).map((k) => ({ value: k, label: TYPES[k].label[lang] }))} />
      <label className="mt-3 block text-[12.5px] font-medium text-fg2">
        {zh ? '題目（英文）' : 'Question'}
        <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={def.example} lang="en"
          className="mt-1 w-full rounded-lg border border-rule bg-canvas px-3 py-2 text-[14px] font-normal text-fg placeholder:text-fg4 focus:border-brand focus:outline-none" />
      </label>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="space-y-3">
          {PART_KEYS.map((k, i) => (
            <label key={k} className="block">
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-[13px] font-semibold text-fg"><span className="gc-num mr-1.5 text-fg4">{i + 1}</span>{def.parts[k].label[lang]}</span>
                <span className="gc-num shrink-0 text-[11.5px] text-fg4">{countWords(parts[k])} {zh ? '字' : 'words'}</span>
              </span>
              <span className="mt-0.5 block text-[12px] leading-snug text-fg3">{def.parts[k].hint[lang]}</span>
              <textarea value={parts[k]} onChange={(e) => setParts({ ...parts, [k]: e.target.value })} rows={k === 'reasons' ? 4 : 2} lang="en"
                className="mt-1.5 w-full resize-y rounded-lg border border-rule bg-canvas px-3 py-2 text-[14px] leading-[1.6] text-fg focus:border-brand focus:outline-none" />
            </label>
          ))}
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Stat label={zh ? '字數' : 'Words'} value={words} />
            <Stat label={zh ? '估計講幾耐' : 'Speaking time'} value={`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`} tone={words === 0 ? undefined : seconds <= 100 ? 'ok' : seconds <= 120 ? 'warn' : 'bad'} />
          </div>
          <p className="text-[11.5px] leading-snug text-fg3">{zh ? `公式：秒數 = 字數 ÷ ${WPM} × 60（${WPM} wpm 係從容嘅英文語速；中文字每個當一個字計）。九十秒大約 210 個英文字。` : `Formula: seconds = words ÷ ${WPM} × 60 (${WPM} wpm is an unhurried English pace; each CJK character counts as one word). Ninety seconds is about 210 words.`}</p>
          <div className="rounded-lg border border-rule2 bg-panel p-3">
            <div className="flex items-center justify-between text-[12.5px] font-semibold text-fg">
              <span>{zh ? '結構檢查' : 'Structure check'}</span>
              <span className={cx('gc-num', missing === 0 ? 'text-ok' : 'text-warn')}>{flags.length - missing}/{flags.length}</span>
            </div>
            <ul className="mt-2 space-y-1.5">
              {flags.map((f, i) => (
                <li key={i} className="flex gap-2 text-[12.5px] leading-snug">
                  {f.ok ? <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ok" /> : <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" />}
                  <span className={f.ok ? 'text-fg3' : 'text-fg'}>{f.label[lang]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11.5px] leading-snug text-fg4">{zh ? '呢個檢查只睇結構（有冇填、有冇數字、長度），判斷唔到內容啱唔啱。' : 'This checks structure only (filled, has a number, length). It cannot judge whether the content is right.'}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" size="sm" onClick={save} disabled={!assembled}><Save className="h-3.5 w-3.5" />{draftId ? (zh ? '更新草稿' : 'Update draft') : (zh ? 'Storage 草稿' : 'Save draft')}</Button>
            <Button size="sm" onClick={copy} disabled={!assembled}><Copy className="h-3.5 w-3.5" />{zh ? 'Replication 全文' : 'Copy answer'}</Button>
            <Button size="sm" variant="ghost" onClick={clear}><RotateCcw className="h-3.5 w-3.5" />{zh ? '新答案' : 'New'}</Button>
          </div>
          <div aria-live="polite" className="h-4 text-[12px] text-ok">{note}</div>
        </div>
      </div>

      {assembled && (
        <div className="mt-4 rounded-lg bg-well px-3.5 py-3">
          <Eyebrow>{zh ? '合併後嘅答案（照住讀）' : 'Assembled answer (read it aloud)'}</Eyebrow>
          <p lang="en" className="mt-1.5 text-[14px] leading-[1.75] whitespace-pre-line text-fg">{assembled}</p>
        </div>
      )}

      {drafts.length > 0 && (
        <div className="mt-4 border-t border-rule2 pt-3">
          <Eyebrow>{zh ? `已 storage 草稿（${drafts.length}）` : `Saved drafts (${drafts.length})`}</Eyebrow>
          <ul className="mt-2 space-y-1.5">
            {drafts.map((d) => (
              <li key={d.id} className={cx('flex items-center gap-2 rounded-lg border px-3 py-2 text-[13px]', d.id === draftId ? 'border-brand bg-brandsoft/50' : 'border-rule2')}>
                <button type="button" onClick={() => open(d)} className="min-w-0 flex-1 text-left">
                  <span className="mr-2 rounded bg-well px-1.5 py-0.5 text-[11px] font-semibold text-fg3">{TYPES[d.type]?.label[lang] ?? d.type}</span>
                  <span className="text-fg">{d.question}</span>
                  <span className="gc-num ml-2 text-[11.5px] text-fg4">{new Date(d.at).toLocaleDateString()}</span>
                </button>
                <button type="button" onClick={() => remove(d.id)} title={zh ? '刪除' : 'Delete'} aria-label={zh ? '刪除草稿' : 'Delete draft'} className="rounded-md p-1 text-fg4 hover:bg-well hover:text-bad"><Trash2 className="h-3.5 w-3.5" /></button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Panel>
  );
}

/* ------------------------------------------------------------------
   pitch-timer: 90-second / 2-minute spoken drill with pacing marks
------------------------------------------------------------------- */

type Persona = 'cfo' | 'cdo' | 'cro' | 'cmo' | 'csco' | 'gsi' | 'vp';
const PERSONAS: Record<Persona, { label: B; cares: B; prompts: B[] }> = {
  cfo: {
    label: { zh: 'CFO', en: 'CFO' },
    cares: { zh: '現金流、payback、成本可預測性、風險', en: 'Cash, payback, cost predictability, risk' },
    prompts: [
      { zh: '點解我要而家批呢個 data 現代化項目，而唔係等下年？', en: 'Why should I approve this data modernization now rather than next year?' },
      { zh: '按 usage 收費即係冇上限。你點樣保證我嘅 bill 可以預測？', en: 'Pay-per-use means no ceiling. How do you make my bill predictable?' },
      { zh: '上一個 data warehouse 項目超支四成。今次有咩唔同？', en: 'Our last warehouse programme overran by forty percent. What is different this time?' },
      { zh: '用三個數字講俾我聽呢個項目嘅 business case。', en: 'Give me the business case in three numbers.' },
      { zh: '如果十二個月後見唔到回報，我點樣退出？', en: 'If the return is not there in twelve months, how do I get out?' },
      { zh: '我哋同 Microsoft 仲有未用完嘅 commitment。點解仲要畀錢 Google？', en: 'We still have unspent commitment with Microsoft. Why pay Google as well?' },
    ],
  },
  cdo: {
    label: { zh: 'CDO', en: 'CDO' },
    cares: { zh: 'Data quality、governance、可重用嘅 data product、AI 就緒度', en: 'Data quality, governance, reusable data products, AI readiness' },
    prompts: [
      { zh: '我哋已經有 Snowflake。點解仲要 BigQuery？', en: 'We already run Snowflake. Why would I add BigQuery?' },
      { zh: '我哋嘅 data 分散喺 AWS 同 on-prem。你建議搬，定係原地查？', en: 'Our data sits in AWS and on-premises. Move it, or query it in place?' },
      { zh: 'AI agent 答錯數字，我點樣向 regulator 解釋？', en: 'When an AI agent gives a wrong number, how do I explain that to my regulator?' },
      { zh: 'Knowledge Catalog 同我而家用緊嘅 Collibra 有咩分別？', en: 'How is Knowledge Catalog different from the Collibra catalog I already have?' },
      { zh: '十二個月內，我可以向董事會展示咩成果？', en: 'What can I show my board within twelve months?' },
      { zh: '我點知我哋嘅 data 夠唔夠好俾 AI 用？', en: 'How do I know whether our data is good enough for AI?' },
    ],
  },
  cro: {
    label: { zh: 'CRO', en: 'CRO' },
    cares: { zh: 'Pipeline、win rate、forecast 準確度、每個 seller 嘅產出', en: 'Pipeline, win rate, forecast accuracy, seller productivity' },
    prompts: [
      { zh: '我嘅 forecast 每季都錯兩成。data platform 幫到咩？', en: 'My forecast misses by twenty percent every quarter. What does a data platform change?' },
      { zh: '我嘅 seller 唔會用多一個工具。點解呢個唔同？', en: 'My sellers will not adopt one more tool. Why is this different?' },
      { zh: '九十日內我會見到咩收入影響？', en: 'What revenue impact will I see in ninety days?' },
      { zh: '我哋嘅 CRM data 好亂。係咪要清理完先可以開始？', en: 'Our CRM data is a mess. Do we have to clean it all before we start?' },
      { zh: '點解我要信一個 AI 俾嘅 next-best-action？', en: 'Why should I trust an AI-generated next-best-action?' },
    ],
  },
  cmo: {
    label: { zh: 'CMO', en: 'CMO' },
    cares: { zh: '獲客成本、ROAS、第一方 data、個人化', en: 'Acquisition cost, ROAS, first-party data, personalisation' },
    prompts: [
      { zh: '第三方 cookie 越嚟越冇用。你點幫我用第一方 data？', en: 'Third-party cookies keep fading. How do you help me use first-party data?' },
      { zh: '我已經有 CDP。點解仲要將 data 放入 BigQuery？', en: 'I already own a CDP. Why put the data in BigQuery as well?' },
      { zh: '我點樣證明邊個渠道真係帶到 incremental 收入？', en: 'How do I prove which channel drives incremental revenue?' },
      { zh: '我想做個人化，但法務好擔心私隱。你點處理？', en: 'I want personalisation; legal worries about privacy. How do you handle that?' },
      { zh: '一個 campaign 由構思到 go-live 要六個星期。可以快幾多？', en: 'A campaign takes six weeks from idea to launch. How much faster can it be?' },
    ],
  },
  csco: {
    label: { zh: 'Chief Supply Chain Officer', en: 'Chief Supply Chain Officer' },
    cares: { zh: '預測準確度、庫存週轉、OTIF、營運資金', en: 'Forecast accuracy, inventory turns, OTIF, working capital' },
    prompts: [
      { zh: '我嘅需求預測準確度得六成幾。你實際上可以改善到咩？', en: 'My demand forecast is about sixty-five percent accurate. What can you actually improve?' },
      { zh: '我哋嘅 data 全部喺 SAP。係咪要搬晒出嚟？', en: 'All our data lives in SAP. Do we have to move it all out?' },
      { zh: 'Vendor 延誤，我通常遲三日先知。點樣可以即日知道？', en: 'I learn about a supplier delay three days late. How do I find out the same day?' },
      { zh: '我唔需要 dashboard，我需要決定。AI agent 可以代我做咩？', en: 'I do not need dashboards, I need decisions. What can an agent do on my behalf?' },
      { zh: '庫存減一成對我嘅營運資金有幾大影響？你點計？', en: 'What does ten percent less inventory do to my working capital, and how would you calculate it?' },
    ],
  },
  gsi: {
    label: { zh: 'GSI 合夥人', en: 'GSI partner' },
    cares: { zh: 'Utilization、margin、bench 風險、pipeline、同其他雲嘅關係', en: 'Utilisation, margin, bench risk, pipeline, relationships with other clouds' },
    prompts: [
      { zh: '我喺 Azure 嘅 practice 好賺錢。點解要投資一個 Google Cloud AI practice？', en: 'My Azure practice is profitable. Why should I invest in a Google Cloud AI practice?' },
      { zh: '你想我請二十個認證工程師。如果冇 pipeline，邊個負責 bench 成本？', en: 'You want me to hire twenty certified engineers. Who carries the bench cost if the pipeline is not there?' },
      { zh: '你哋嘅 field seller 上季帶咗另一個 partner 入我嘅客。我點樣再信你？', en: 'Your field seller brought another partner into my account last quarter. Why should I trust you again?' },
      { zh: '客人想要 fixed-price outcome。我嘅 margin 點保障？', en: 'Clients want fixed-price outcomes. How is my margin protected?' },
      { zh: '頭十二個月，我實際可以期望幾多生意？', en: 'What business can I realistically expect in the first twelve months?' },
      { zh: 'Google 嘅 FDE 會唔會搶咗我哋嘅服務收入？', en: 'Will Google forward-deployed engineers take our services revenue?' },
    ],
  },
  vp: {
    label: { zh: 'Google VP', en: 'Google VP' },
    cares: { zh: 'Consumption 增長、partner 貢獻、ROI、要佢做嘅決定', en: 'Consumption growth, partner contribution, return on investment, the decision needed' },
    prompts: [
      { zh: '俾你九十秒：你個 region 今季最重要嘅一件事係乜？', en: 'You have ninety seconds: what is the one thing that matters in your region this quarter?' },
      { zh: 'Pilot 轉 production 嘅比率跌咗。點解，你會點做？', en: 'Pilot-to-production conversion is down. Why, and what will you do?' },
      { zh: '你想要多一百萬 partner 投資。點解我要俾你而唔俾印度？', en: 'You want another million in partner investment. Why you and not India?' },
      { zh: '邊個 partner 你會減少投資？點解？', en: 'Which partner would you invest less in, and why?' },
      { zh: '我哋喺 ASEAN 輸俾 Microsoft 最多嘅原因係乜？', en: 'What is the main reason we lose to Microsoft in ASEAN?' },
      { zh: '你上任頭九十日會做咩？', en: 'What will you do in your first ninety days?' },
    ],
  },
};

const CHECKS: B[] = [
  { zh: '頭 15 秒內講咗結論', en: 'Conclusion delivered within the first 15 seconds' },
  { zh: '理由唔多過三個', en: 'No more than three reasons' },
  { zh: '最少一個數字，並講明佢嘅限制', en: 'At least one number, with its caveat' },
  { zh: '用咗對方嘅 metric 同語言，唔係產品功能', en: "Used the listener's metrics and words, not product features" },
  { zh: '講咗一個 trade-off 或者風險', en: 'Named a trade-off or a risk' },
  { zh: '以一個清晰嘅要求或者下一步收尾', en: 'Ended with a clear ask or next step' },
  { zh: '喺時限內講完，冇急', en: 'Finished inside the time without rushing' },
];
const LOG_KEY = 'gcp-pitch-log';
interface Run { at: number; persona: Persona; dur: number; used: number; score: number; total: number }

function PitchTimer() {
  const lang = useLang(); const zh = lang === 'zh';
  const [persona, setPersona] = useState<Persona>('cfo');
  const [dur, setDur] = useState<'90' | '120'>('90');
  const [idx, setIdx] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [ended, setEnded] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>(CHECKS.map(() => false));
  const [log, setLog] = useState<Run[]>([]);
  const [saved, setSaved] = useState(false);
  const base = useRef(0);

  const total = Number(dur);
  const k = total / 90;
  const marks = [
    { at: Math.round(15 * k), label: { zh: '結論', en: 'Conclusion' } },
    { at: Math.round(60 * k), label: { zh: '理由', en: 'Reasons' } },
    { at: Math.round(85 * k), label: { zh: '要求', en: 'Ask' } },
  ];

  useEffect(() => { try { setLog(JSON.parse(window.localStorage.getItem(LOG_KEY) || '[]')); } catch { /* ignore */ } }, []);
  useEffect(() => {
    if (!running) return;
    base.current = Date.now() - elapsed * 1000;
    const t = window.setInterval(() => setElapsed((Date.now() - base.current) / 1000), 200);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const p = PERSONAS[persona];
  const prompt = p.prompts[idx % p.prompts.length];
  const left = total - elapsed;
  const over = left < 0;
  const phase = elapsed < marks[0].at ? { zh: '而家：講結論', en: 'Now: state the conclusion' }
    : elapsed < marks[1].at ? { zh: '而家：三個理由同證據', en: 'Now: three reasons with evidence' }
    : elapsed < marks[2].at ? { zh: '而家：風險同 trade-off', en: 'Now: risk and trade-off' }
    : !over ? { zh: '而家：提出要求，收尾', en: 'Now: make the ask and stop' }
    : { zh: '超時：即刻用一句收尾', en: 'Over time: close in one sentence now' };

  const reset = () => { setRunning(false); setElapsed(0); setEnded(false); setTicks(CHECKS.map(() => false)); setSaved(false); };
  const pick = (next: Persona) => { setPersona(next); setIdx(Math.floor(Math.random() * PERSONAS[next].prompts.length)); reset(); };
  const shuffle = () => { const n = p.prompts.length; setIdx((i) => (i + 1 + Math.floor(Math.random() * (n - 1))) % n); reset(); };
  const finish = () => { setRunning(false); setEnded(true); };
  const score = ticks.filter(Boolean).length;
  const saveRun = () => {
    const next = [{ at: Date.now(), persona, dur: total, used: Math.round(elapsed), score, total: CHECKS.length }, ...log].slice(0, 30);
    setLog(next); setSaved(true);
    try { window.localStorage.setItem(LOG_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const clearLog = () => { setLog([]); try { window.localStorage.removeItem(LOG_KEY); } catch { /* ignore */ } };
  const mmss = (s: number) => { const a = Math.abs(Math.ceil(s)); return `${s < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`; };
  const avg = log.length ? log.reduce((a, r) => a + r.score / r.total, 0) / log.length : 0;

  return (
    <Panel>
      <Eyebrow>{zh ? '限時口述練習' : 'Timed speaking drill'}</Eyebrow>
      <div className="mt-1 text-[15px] font-semibold text-fg">{zh ? '揀聽眾，抽題，開聲用英文講' : 'Pick the listener, draw a prompt, answer aloud in English'}</div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Segmented size="sm" value={persona} onChange={pick} options={(Object.keys(PERSONAS) as Persona[]).map((x) => ({ value: x, label: x === 'csco' ? 'CSCO' : PERSONAS[x].label[lang] }))} />
        <Segmented size="sm" value={dur} onChange={(v) => { setDur(v); reset(); }} options={[{ value: '90', label: zh ? '90 秒' : '90 s' }, { value: '120', label: zh ? '2 分鐘' : '2 min' }]} />
      </div>

      <div className="mt-3 rounded-lg bg-panel px-4 py-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11.5px] font-medium text-fg3">{p.label[lang]} · {zh ? '佢睇重' : 'cares about'}: {p.cares[lang]}</div>
            <div lang="en" className="mt-1.5 text-[16px] leading-[1.5] font-semibold text-fg">“{prompt.en}”</div>
            <div className="mt-1 text-[13px] leading-[1.6] text-fg3">{prompt.zh}</div>
          </div>
          <Button size="sm" onClick={shuffle} title={zh ? '換一題' : 'Another prompt'}><Shuffle className="h-3.5 w-3.5" />{zh ? '換題' : 'Next'}</Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <div className={cx('gc-num text-[44px] leading-none font-semibold tabular-nums', over ? 'text-bad' : left <= total - marks[2].at ? 'text-warn' : 'text-fg')} role="timer" aria-live="off">{mmss(left)}</div>
        <div className="flex gap-2">
          {!running
            ? <Button variant="primary" onClick={() => { setEnded(false); setRunning(true); }}><Play className="h-4 w-4" />{elapsed > 0 ? (zh ? '繼續' : 'Resume') : (zh ? '開始' : 'Start')}</Button>
            : <Button onClick={() => setRunning(false)}><Pause className="h-4 w-4" />{zh ? '暫停' : 'Pause'}</Button>}
          <Button onClick={finish} disabled={elapsed === 0 || ended}><Check className="h-4 w-4" />{zh ? '講完' : 'Done'}</Button>
          <Button variant="ghost" onClick={reset}><RotateCcw className="h-4 w-4" />{zh ? '重設' : 'Reset'}</Button>
        </div>
        <div className={cx('text-[13.5px] font-medium', over ? 'text-bad' : 'text-fg2')} aria-live="polite">{elapsed > 0 && !ended ? phase[lang] : ''}</div>
      </div>

      <div className="mt-4 pb-7">
        <div className="relative h-2.5 rounded-full bg-well">
          <div className={cx('h-full rounded-full', over ? 'bg-bad' : 'bg-brand')} style={{ width: `${Math.min(100, (elapsed / total) * 100)}%` }} />
          {marks.map((m) => (
            <div key={m.at} className="absolute top-[-3px]" style={{ left: `${(m.at / total) * 100}%` }}>
              <div className={cx('h-4 w-0.5', elapsed >= m.at ? 'bg-fg' : 'bg-fg4')} />
              <div className="absolute top-5 left-0 -translate-x-1/2 text-center text-[11px] leading-tight whitespace-nowrap text-fg3">
                <span className="font-semibold text-fg2">{m.label[lang]}</span> <span className="gc-num">≤{m.at}s</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[11.5px] leading-snug text-fg3">{zh ? `節奏標記：結論 ≤ 15 秒、理由講完 ≤ 60 秒、要求 ≤ 85 秒（以 90 秒計）；揀 2 分鐘時按比例乘 ${(120 / 90).toFixed(2)}。呢個係行業慣用嘅練習節奏，唔係任何公司嘅評分標準。` : `Pacing marks: conclusion by 15 s, reasons done by 60 s, ask by 85 s (for 90 s); at 2 minutes each mark is multiplied by ${(120 / 90).toFixed(2)}. A common practice rhythm, not any company's scoring rule.`}</p>

      {ended && (
        <div className="gc-fade mt-4 rounded-lg border border-rule p-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="text-[14px] font-semibold text-fg">{zh ? '自我評分' : 'Rate yourself'}</div>
            <div className="gc-num text-[12.5px] text-fg3">{zh ? '用時' : 'Used'} {mmss(elapsed)} / {mmss(total)} · {score}/{CHECKS.length}</div>
          </div>
          <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {CHECKS.map((c, i) => (
              <label key={i} className="flex cursor-pointer items-start gap-2 text-[13px] leading-snug text-fg2">
                <input type="checkbox" checked={ticks[i]} onChange={(e) => { const n = [...ticks]; n[i] = e.target.checked; setTicks(n); setSaved(false); }} className="mt-0.5 accent-[var(--color-brand)]" />
                <span>{c[lang]}</span>
              </label>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3">
            <Button variant="primary" size="sm" onClick={saveRun} disabled={saved}><Save className="h-3.5 w-3.5" />{saved ? (zh ? '已記錄' : 'Logged') : (zh ? '記錄今次' : 'Log this run')}</Button>
            <Button size="sm" onClick={shuffle}><Shuffle className="h-3.5 w-3.5" />{zh ? '下一題' : 'Next prompt'}</Button>
          </div>
        </div>
      )}

      {log.length > 0 && (
        <div className="mt-4 border-t border-rule2 pt-3">
          <div className="flex items-center justify-between gap-3">
            <Eyebrow>{zh ? '練習記錄（storage 喺呢部裝置）' : 'Practice log (stored on this device)'}</Eyebrow>
            <button type="button" onClick={clearLog} className="text-[12px] font-medium text-fg3 hover:text-bad">{zh ? '清除' : 'Clear'}</button>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Stat label={zh ? '次數' : 'Runs'} value={log.length} />
            <Stat label={zh ? '平均達標' : 'Average checklist'} value={`${Math.round(avg * 100)}%`} sub={zh ? '剔咗嘅項目 ÷ 全部項目' : 'ticked ÷ total items'} />
            <Stat label={zh ? '最少練嘅聽眾' : 'Least practised'} value={(() => { const c = (Object.keys(PERSONAS) as Persona[]).map((x) => ({ x, n: log.filter((r) => r.persona === x).length })).sort((a, b) => a.n - b.n)[0]; return c.x === 'csco' ? 'CSCO' : PERSONAS[c.x].label[lang]; })()} />
          </div>
          <ul className="mt-2 space-y-1 text-[12.5px] text-fg3">
            {log.slice(0, 5).map((r) => (
              <li key={r.at} className="gc-num flex justify-between gap-3">
                <span>{new Date(r.at).toLocaleDateString()} · {r.persona === 'csco' ? 'CSCO' : PERSONAS[r.persona]?.label[lang]} · {r.used}s / {r.dur}s</span>
                <span className={r.score >= r.total - 1 ? 'text-ok' : 'text-fg2'}>{r.score}/{r.total}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Panel>
  );
}

/** Merged into the module's widget map by the lead (see index.tsx):
 *  addressed from content as 'interview/answer-builder' and 'interview/pitch-timer'. */
export const widgets: Record<string, ComponentType<any>> = {
  'answer-builder': AnswerBuilder,
  'pitch-timer': PitchTimer,
};
