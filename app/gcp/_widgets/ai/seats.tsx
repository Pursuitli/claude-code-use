'use client';
import React, { useState } from 'react';
import { Panel, Slider, Segmented, Stat, SimBadge, Eyebrow, fmt } from '../../_components/ui';
import { useZ } from './kit';

/* List prices, USD per 1M tokens, standard tier (2026-12-12). */
const MODELS = {
  hydrogen: { name: 'Gemini 4 Hydrogen', pin: 1.5, pout: 7.5 },
  neon: { name: 'Gemini 4 Neon', pin: 3, pout: 15 },
  carbon: { name: 'Gemini 4 Carbon', pin: 4, pout: 20 },
} as const;
type M = keyof typeof MODELS;
const SEATS = { '20': 20, '30': 30, '100': 100 } as const;
type S = keyof typeof SEATS;

export function SeatVsTokens() {
  const z = useZ();
  const [model, setModel] = useState<M>('neon');
  const [seat, setSeat] = useState<S>('30');
  const [tasks, setTasks] = useState(8);
  const [tin, setTin] = useState(40);   // thousand input tokens per task
  const [tout, setTout] = useState(3);  // thousand output tokens per task
  const [days, setDays] = useState(21);
  const m = MODELS[model];
  const perTask = (tin * 1000 * m.pin + tout * 1000 * m.pout) / 1e6;
  const perUser = perTask * tasks * days;
  const seatPrice = SEATS[seat];
  const breakeven = perTask > 0 ? seatPrice / (perTask * days) : 0;

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{z('Seat 定係按 usage？每個 user 每月嘅 token 成本', 'Seat or consumption? Token cost per user per month')}</Eyebrow>
        <SimBadge>{z('Usage 係假設 · unit price 係 list price', 'Usage is assumed · unit prices are list')}</SimBadge>
      </div>
      <div className="mt-3 grid gap-5 lg:grid-cols-2">
        <div className="space-y-3.5">
          <div>
            <div className="text-[12.5px] font-medium text-fg2">{z('Model', 'Model')}</div>
            <Segmented className="mt-1" size="sm" value={model} onChange={setModel} options={(Object.keys(MODELS) as M[]).map((k) => ({ value: k, label: MODELS[k].name.replace('Gemini 4 ', '') }))} />
          </div>
          <div>
            <div className="text-[12.5px] font-medium text-fg2">{z('比較嘅 seat 價（每月）', 'Seat price to compare (per month)')}</div>
            <Segmented className="mt-1" size="sm" value={seat} onChange={setSeat} options={[{ value: '20', label: '$20 Team Standard' }, { value: '30', label: '$30 Enterprise' }, { value: '100', label: '$100 Team Premium' }]} />
          </div>
          <Slider label={z('每人每日 agent 任務數', 'Agent tasks per user per day')} value={tasks} onChange={setTasks} min={1} max={60} />
          <Slider label={z('每個任務 input token（千）', 'Input tokens per task (thousand)')} value={tin} onChange={setTin} min={2} max={400} step={2} format={(v) => `${v}K`}
            hint={z('Agent 任務會重複讀 context 同工具結果，input 通常遠多過 output', 'Agent tasks re-read context and tool results, so input usually dwarfs output')} />
          <Slider label={z('每個任務 output token（千）', 'Output tokens per task (thousand)')} value={tout} onChange={setTout} min={0.5} max={40} step={0.5} format={(v) => `${v}K`} />
          <Slider label={z('每月工作日', 'Working days per month')} value={days} onChange={setDays} min={15} max={23} />
        </div>
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <Stat label={z('每個任務成本', 'Cost per task')} value={fmt.usd(perTask, 3)} sub={`${m.name}: $${m.pin} in / $${m.pout} out`} />
            <Stat label={z('每人每月 token 成本', 'Token cost per user-month')} value={fmt.usd(perUser, 2)} tone={perUser > seatPrice ? 'bad' : 'ok'} sub={z(`對比 seat $${seatPrice}`, `vs the $${seatPrice} seat`)} />
          </div>
          <Stat label={z('打和點：每人每日幾多個任務，token 成本先等於 seat 價', 'Break-even: tasks per user per day at which tokens equal the seat price')} value={fmt.num(breakeven, 1)}
            sub={perUser > seatPrice
              ? z('呢個 usage 之下，按 usage 貴過 seat：重度 user 放 seat；但 seat 有配額上限（Google 冇公開確實數字）。', 'At this usage consumption costs more than the seat: put heavy users on seats. Seats do carry a quota (Google does not publish the exact figure).')
              : z('呢個 usage 之下，按 usage 平過 seat：輕度或者偶爾用嘅員工行 Pay-as-you-go 較抵。', 'At this usage consumption is cheaper than the seat: light or occasional users are better on pay-as-you-go.')} />
          <p className="text-[12px] leading-snug text-fg3">
            {z('公式：每任務成本 =（input token × input unit price + output token × output unit price）÷ 1,000,000。每人每月 = 每任務成本 × 每日任務數 × 工作日。打和點 = seat 價 ÷（每任務成本 × 工作日）。冇計 caching discount、Batch／Flex 半價、grounding 收費同第三方 model。',
              'Formula: cost per task = (input tokens × input price + output tokens × output price) ÷ 1,000,000. Per user-month = cost per task × tasks per day × working days. Break-even = seat price ÷ (cost per task × working days). Excludes caching discounts, half-price Batch/Flex, grounding fees and third-party models.')}
          </p>
        </div>
      </div>
    </Panel>
  );
}
