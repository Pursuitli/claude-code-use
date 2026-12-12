'use client';

import React, { useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import { Button, Panel, Segmented, SimBadge, Slider, Stat, cx, fmt } from '../../_components/ui';
import { Lines } from '../../_components/charts';
import { useLang } from '@/lib/gcp/store';

/* Widgets for foundations/distributed and foundations/governance.
   Every number here is illustrative; each widget states its formula. */

type Bi = { zh: string; en: string };
function useL() {
  const lang = useLang();
  return (zh: string, en: string) => (lang === 'zh' ? zh : en);
}
const toneCls = { ok: 'bg-oksoft text-ok', bad: 'bg-badsoft text-bad', warn: 'bg-warnsoft text-warn', info: 'bg-well text-fg3' } as const;
type Tone = keyof typeof toneCls;
function Chip({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={cx('inline-flex items-center rounded px-1.5 py-0.5 text-[11.5px] font-semibold', toneCls[tone])}>{children}</span>;
}
function Head({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <div className="text-[15px] font-semibold text-fg">{title}</div>
        <div className="mt-0.5 text-[12.5px] leading-snug text-fg3">{sub}</div>
      </div>
      <SimBadge />
    </div>
  );
}

/* ================================================================
   1. replication — three replicas, three commit rules, two failures
================================================================ */

type RMode = 'sync' | 'async' | 'quorum';
type NodeId = 'A' | 'B' | 'C';
interface RNode { id: NodeId; alive: boolean; leader: boolean; log: number[] }
interface REvent extends Bi { tone: Tone }
interface RState { nodes: RNode[]; isolated: NodeId | null; members: NodeId[]; acked: number[]; next: number; events: REvent[] }

const rInit = (): RState => ({
  nodes: (['A', 'B', 'C'] as NodeId[]).map((id) => ({ id, alive: true, leader: id === 'A', log: [] })),
  isolated: null, members: ['A', 'B', 'C'], acked: [], next: 1, events: [],
});
const rClone = (s: RState): RState => ({ ...s, nodes: s.nodes.map((n) => ({ ...n, log: [...n.log] })), members: [...s.members], acked: [...s.acked], events: [...s.events] });
const rNode = (s: RState, id: NodeId) => s.nodes.find((n) => n.id === id)!;
const rReach = (s: RState, a: NodeId, b: NodeId) => rNode(s, a).alive && rNode(s, b).alive && (s.isolated === a) === (s.isolated === b);
const rSay = (s: RState, tone: Tone, zh: string, en: string) => { s.events.unshift({ tone, zh, en }); s.events = s.events.slice(0, 6); };
const rLongest = (ns: RNode[]) => [...ns].sort((x, y) => y.log.length - x.log.length || x.id.localeCompare(y.id))[0];

/** The leader whose history survives: the one the current membership recognises. */
function rAuth(s: RState): RNode | null {
  const ls = s.nodes.filter((n) => n.alive && n.leader);
  return ls.find((n) => s.members.includes(n.id) && n.id !== s.isolated) ?? ls.find((n) => s.members.includes(n.id)) ?? ls[0] ?? null;
}
/** Nodes that must / may acknowledge a write accepted by `id`. */
function rPeers(mode: RMode, s: RState, id: NodeId) {
  const others = s.nodes.filter((o) => o.id !== id && (mode === 'quorum' || s.members.includes(o.id)));
  return { others, ok: others.filter((o) => rReach(s, id, o.id)) };
}
function rCanWrite(mode: RMode, s: RState, id: NodeId) {
  const n = rNode(s, id);
  if (!n.alive || !n.leader) return false;
  const { others, ok } = rPeers(mode, s, id);
  if (mode === 'async') return true;
  if (mode === 'sync') return s.members.includes(id) && ok.length === others.length;
  return ok.length + 1 >= 2;
}
/** Quorum mode only: a side with a majority (2 of 3) keeps or elects a leader; anyone else steps down. */
function rElect(s: RState) {
  const sides = [s.nodes.filter((n) => n.alive && n.id !== s.isolated), s.nodes.filter((n) => n.alive && n.id === s.isolated)];
  const maj = sides.find((g) => g.length >= 2);
  s.nodes.forEach((n) => {
    if (n.leader && (!maj || !maj.includes(n))) {
      n.leader = false;
      if (n.alive) rSay(s, 'warn', `${n.id} 搵唔到多數派，自動退位，唔再接受寫入。`, `${n.id} cannot reach a majority, steps down and refuses writes.`);
    }
  });
  if (maj && !maj.some((n) => n.leader)) {
    const w = rLongest(maj); w.leader = true;
    rSay(s, 'ok', `多數派（${maj.map((n) => n.id).join('、')}）投票選出 ${w.id} 做新 leader，全程無人手。`, `The majority (${maj.map((n) => n.id).join(', ')}) elects ${w.id} as the new leader, with no operator involved.`);
  }
  if (!maj) rSay(s, 'bad', '淨返一個節點，湊唔夠 2/3 多數：寧願停寫，都唔冒險。', 'Only one node left, no 2-of-3 majority: the cluster stops writing rather than risk a wrong answer.');
}

function rWrite(mode: RMode, s0: RState, id: NodeId): RState {
  const s = rClone(s0); const n = rNode(s, id); const w = s.next;
  const { others, ok } = rPeers(mode, s, id);
  if (!rCanWrite(mode, s, id)) {
    const missing = others.filter((o) => !ok.includes(o)).map((o) => o.id).join(', ');
    if (mode === 'sync') rSay(s, 'bad', `寫入 #${w} 卡住：${id} 等唔到 ${missing} 確認。資料冇錯，但系統寫唔到（揀咗 consistency）。`, `Write #${w} blocks: ${id} cannot get an ack from ${missing}. Nothing is wrong in the data, but the system is unavailable for writes (it chose consistency).`);
    else rSay(s, 'bad', `寫入 #${w} 被拒：${id} 聯絡唔到多數派。`, `Write #${w} rejected: ${id} cannot reach a majority.`);
    return s;
  }
  s.next += 1; n.log.push(w); s.acked.push(w);
  if (mode === 'async') rSay(s, 'ok', `寫入 #${w}：${id} 落咗本地 log 就即刻回覆成功，replica 未收到。`, `Write #${w}: ${id} acknowledged after its local log only; replicas do not have it yet.`);
  else {
    ok.forEach((o) => { if (!o.log.includes(w)) o.log = [...n.log]; });
    rSay(s, 'ok', mode === 'sync'
      ? `寫入 #${w}：所有 replica 確認咗先回覆成功。`
      : `寫入 #${w}：${1 + ok.length}/3 個節點確認（多數派）就回覆成功。`,
    mode === 'sync' ? `Write #${w}: acknowledged only after every replica confirmed.` : `Write #${w}: acknowledged once ${1 + ok.length} of 3 nodes confirmed (a majority).`);
  }
  return s;
}
function rShip(s0: RState): RState {
  const s = rClone(s0); let moved = 0;
  s.nodes.filter((l) => l.alive && l.leader).forEach((l) => s.nodes.forEach((o) => {
    if (o.id !== l.id && !o.leader && rReach(s, l.id, o.id) && o.log.every((w, i) => l.log[i] === w) && o.log.length < l.log.length) { moved += l.log.length - o.log.length; o.log = [...l.log]; }
  }));
  rSay(s, moved ? 'ok' : 'info', moved ? 'Log 已經送到聯絡得到嘅 replica，佢哋追上咗。' : '冇嘢可以送：replica 已經最新，或者聯絡唔到。', moved ? 'Log shipped: reachable replicas have caught up.' : 'Nothing to ship: replicas are current or unreachable.');
  return s;
}
function rKill(mode: RMode, s0: RState): RState {
  const s = rClone(s0); const a = rAuth(s); if (!a) return s;
  a.alive = false; a.leader = false;
  rSay(s, 'bad', `${a.id}（primary）死機。`, `${a.id} (the primary) has crashed.`);
  if (mode === 'quorum') rElect(s);
  return s;
}
function rPartition(mode: RMode, s0: RState): RState {
  const s = rClone(s0); const a = rAuth(s); if (!a) return s;
  s.isolated = a.id;
  rSay(s, 'warn', `Network 斷開：${a.id} 自己一邊，其餘節點另一邊。兩邊都仲開住機。`, `Network partition: ${a.id} is alone on one side, the others on the other. Every machine is still running.`);
  if (mode === 'quorum') rElect(s);
  return s;
}
function rPromote(s0: RState): RState {
  const s = rClone(s0);
  const cands = s.nodes.filter((n) => n.alive && !n.leader && n.id !== s.isolated);
  if (!cands.length) return s;
  const w = rLongest(cands); w.leader = true;
  s.members = s.nodes.filter((n) => n.alive && n.id !== s.isolated).map((n) => n.id);
  const lost = s.acked.filter((x) => !w.log.includes(x)).length;
  rSay(s, lost ? 'bad' : 'ok', `人手 failover：升 ${w.id} 做 primary。${lost ? `已確認嘅寫入有 ${lost} 筆唔喺 ${w.id} 度，等於冇咗。` : '已確認嘅寫入全部都喺度。'}`,
    `Manual failover: ${w.id} promoted. ${lost ? `${lost} acknowledged write(s) are not on ${w.id}: they are gone.` : 'Every acknowledged write is present.'}`);
  return s;
}
function rHeal(mode: RMode, s0: RState): RState {
  const s = rClone(s0); s.isolated = null;
  rSay(s, 'info', 'Network 恢復。', 'Network healed.');
  if (mode === 'quorum') {
    rElect(s); const a = rAuth(s);
    if (a) s.nodes.forEach((n) => { if (n.alive && n.id !== a.id) n.log = [...a.log]; });
    return s;
  }
  const a = rAuth(s);
  if (!a) return s;
  s.nodes.forEach((n) => {
    if (n.alive && n.id !== a.id && (n.leader || !s.members.includes(n.id))) {
      const gone = n.log.filter((w) => !a.log.includes(w)).length;
      n.leader = false; n.log = [...a.log];
      if (!s.members.includes(n.id)) s.members.push(n.id);
      rSay(s, gone ? 'bad' : 'ok', `${n.id} 以 replica identity 歸隊，跟返 ${a.id} 嘅歷史。${gone ? `佢獨自接受嘅 ${gone} 筆寫入被丟棄。` : ''}`,
        `${n.id} rejoins as a replica and adopts ${a.id}'s history.${gone ? ` The ${gone} write(s) it accepted alone are discarded.` : ''}`);
    }
  });
  return mode === 'async' ? rShip(s) : s;
}

const R_LAT: Record<RMode, { ms: number; f: Bi }> = {
  async: { ms: 1, f: { zh: '本地寫 log 1 ms', en: 'local log write 1 ms' } },
  quorum: { ms: 3, f: { zh: '本地 1 ms + 最快一個 replica 2 ms', en: 'local 1 ms + fastest replica 2 ms' } },
  sync: { ms: 36, f: { zh: '本地 1 ms + 最慢一個 replica 35 ms', en: 'local 1 ms + slowest replica 35 ms' } },
};

function Replication() {
  const L = useL();
  const [mode, setMode] = useState<RMode>('async');
  const [s, setS] = useState<RState>(rInit);
  const auth = rAuth(s);
  const ref = auth ?? rLongest(s.nodes.filter((n) => n.alive));
  const leaders = s.nodes.filter((n) => n.alive && n.leader);
  const split = leaders.length > 1;
  const lost = ref ? s.acked.filter((w) => !ref.log.includes(w)).length : 0;
  const writable = leaders.some((n) => rCanWrite(mode, s, n.id));
  const canPromote = mode !== 'quorum' && !s.nodes.some((n) => n.alive && n.leader && n.id !== s.isolated) && s.nodes.some((n) => n.alive && !n.leader && n.id !== s.isolated);
  const pick = (m: RMode) => { setMode(m); setS(rInit()); };

  let verdict: { tone: Tone; t: string };
  if (split) verdict = { tone: 'bad', t: L('Split brain：兩個節點都以為自己係 primary，各自接受寫入，歷史分叉。network 恢復時其中一邊嘅寫入一定要丟棄。呢個就係 partition 之下揀 availability 嘅代價。', 'Split brain: two nodes both believe they are the primary and both accept writes, so history has forked. When the network heals, one side’s writes must be thrown away. This is the price of choosing availability during a partition.') };
  else if (s.isolated && mode === 'async') verdict = { tone: 'warn', t: L('Partition 之下 async 仲寫得（AP 取向）：但另一邊嘅 replica 會越嚟越舊。試下再寫幾筆，然後升一個 replica 做 primary。', 'Under partition, async keeps accepting writes (the AP choice), while replicas on the other side grow stale. Write a few more, then promote a replica.') };
  else if (s.isolated && mode === 'sync') verdict = { tone: 'warn', t: L('Partition 之下 sync 寫唔到（CP 取向）：冇可能出現兩個版本，但要等 network 恢復或者人手 failover。', 'Under partition, sync cannot write (the CP choice): two versions can never exist, but you wait for the network or a manual failover.') };
  else if (s.isolated) verdict = { tone: 'ok', t: L('Quorum 係 CP 但有彈性：有多數派嗰邊繼續服務，少數派嗰邊拒絕寫入。冇資料損失，冇 split brain，亦唔使人手。', 'Quorum is CP with a cushion: the majority side keeps serving, the minority side refuses writes. No data loss, no split brain, no operator.') };
  else if (!writable) verdict = { tone: 'bad', t: L('而家冇節點可以接受寫入。Sync／async 要人手升一個 replica（呢段時間就係 RTO）；quorum 要有 2/3 節點在線。', 'No node can accept writes right now. Sync and async need an operator to promote a replica (that wait is the RTO); quorum needs 2 of 3 nodes up.') };
  else verdict = { tone: 'info', t: L('一切正常嗰陣，分別只係快慢（PACELC 嘅 "Else"）：async 最快，sync 要等最慢嗰個 replica，quorum 只等最快嗰個。先寫幾筆，再整壞佢。', 'When nothing is broken the only difference is speed (the "Else" in PACELC): async is fastest, sync waits for the slowest replica, quorum only for the fastest. Issue a few writes, then break something.') };

  return (
    <Panel>
      <Head title={L('Replication simulator：三個 replica，一個戶口結餘', 'Replication simulator: three replicas, one account balance')}
        sub={L('每筆寫入係「+$10」。每個節點顯示 client 喺嗰度讀到嘅結餘。', 'Each write is “+$10”. Each node shows the balance a client would read there.')} />
      <Segmented value={mode} onChange={pick} options={[
        { value: 'async', label: L('Async（唔等 replica）', 'Async (no waiting)') },
        { value: 'sync', label: L('Sync（等齊所有）', 'Sync (wait for all)') },
        { value: 'quorum', label: L('Quorum（3 個要 2 個）', 'Quorum (2 of 3)') },
      ]} />
      <div className="mt-3 flex flex-wrap gap-2">
        {leaders.length ? leaders.map((n) => (
          <Button key={n.id} variant="primary" size="sm" onClick={() => setS(rWrite(mode, s, n.id))}>{L(`經 ${n.id} 寫入 +$10`, `Write +$10 via ${n.id}`)}</Button>
        )) : <Button variant="primary" size="sm" disabled>{L('冇 primary，寫唔到', 'No primary: cannot write')}</Button>}
        {mode === 'async' && <Button size="sm" onClick={() => setS(rShip(s))}>{L('送 log 去 replica（追 lag）', 'Ship log to replicas (clear lag)')}</Button>}
        <Button size="sm" disabled={!auth || split} onClick={() => setS(rKill(mode, s))}>{L('殺死 primary', 'Kill the primary')}</Button>
        {s.isolated
          ? <Button size="sm" onClick={() => setS(rHeal(mode, s))}>{L('修復 network', 'Heal the network')}</Button>
          : <Button size="sm" disabled={!auth} onClick={() => setS(rPartition(mode, s))}>{L('切斷 network （孤立 primary）', 'Partition (isolate primary)')}</Button>}
        {mode !== 'quorum' && <Button size="sm" disabled={!canPromote} onClick={() => setS(rPromote(s))}>{L('人手 failover：升 replica', 'Manual failover: promote')}</Button>}
        <Button size="sm" variant="ghost" onClick={() => setS(rInit())}>{L('重設', 'Reset')}</Button>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        {s.nodes.map((n) => {
          const behind = ref ? ref.log.filter((w) => !n.log.includes(w)).length : 0;
          const extra = ref ? n.log.filter((w) => !ref.log.includes(w)).length : 0;
          const iso = s.isolated === n.id;
          return (
            <div key={n.id} className={cx('rounded-xl border p-3', !n.alive ? 'border-rule2 bg-well opacity-60' : iso ? 'border-dashed border-warn bg-panel' : n.leader ? 'border-brand bg-panel' : 'border-rule bg-panel')}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-semibold text-fg">{L('節點', 'Node')} {n.id}</span>
                <Chip tone={!n.alive ? 'bad' : n.leader ? 'ok' : 'info'}>{!n.alive ? L('死機', 'Down') : n.leader ? 'Primary' : 'Replica'}</Chip>
              </div>
              <div className="mt-2 text-[11.5px] text-fg3">{L('Client 喺呢度讀到', 'A client reads here')}</div>
              <div className="gc-num text-[22px] leading-tight font-semibold text-fg">{n.alive ? `$${100 + 10 * n.log.length}` : '—'}</div>
              <div className="mt-1.5 flex min-h-[22px] flex-wrap gap-1">
                {iso && <Chip tone="warn">{L('被孤立', 'Isolated')}</Chip>}
                {n.alive && extra > 0 && <Chip tone="bad">{L(`分叉：多咗 ${extra} 筆`, `Diverged: ${extra} extra`)}</Chip>}
                {n.alive && behind > 0 && <Chip tone="warn">{L(`過時：差 ${behind} 筆`, `Stale: ${behind} behind`)}</Chip>}
                {n.alive && !behind && !extra && <Chip tone="ok">{L('最新', 'Current')}</Chip>}
              </div>
              <div className="gc-num mt-1.5 truncate text-[11.5px] text-fg3">log: {n.log.length ? n.log.slice(-6).map((w) => `#${w}`).join(' ') : L('（空）', '(empty)')}</div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <Stat label={L('已向 client 確認', 'Acknowledged to client')} value={s.acked.length} sub={L('筆寫入', 'writes')} />
        <Stat label={L('已確認但冇咗（RPO）', 'Acknowledged but lost (RPO)')} value={lost} tone={lost ? 'bad' : 'ok'} sub={L('存活歷史入面搵唔到', 'missing from the surviving history')} />
        <Stat label={L('而家寫唔寫得', 'Writes available now')} value={writable ? L('得', 'Yes') : L('唔得', 'No')} tone={writable ? 'ok' : 'bad'} />
        <Stat label={L('正常時 commit latency', 'Commit latency when healthy')} value={`${R_LAT[mode].ms} ms`} sub={L(R_LAT[mode].f.zh, R_LAT[mode].f.en)} />
      </div>
      <div className={cx('mt-3 rounded-lg px-3.5 py-2.5 text-[13px] leading-[1.65]', verdict.tone === 'info' ? 'bg-well text-fg2' : toneCls[verdict.tone])}>{verdict.t}</div>
      {s.events.length > 0 && (
        <ol className="mt-3 space-y-1 text-[12.5px] leading-[1.55] text-fg2">
          {s.events.map((e, i) => (
            <li key={`${s.events.length}-${i}`} className={cx('flex gap-2', i > 0 && 'text-fg3')}>
              <span className={cx('mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full', e.tone === 'ok' ? 'bg-ok' : e.tone === 'bad' ? 'bg-bad' : e.tone === 'warn' ? 'bg-warn' : 'bg-fg4')} />
              <span>{L(e.zh, e.en)}</span>
            </li>
          ))}
        </ol>
      )}
      <p className="mt-3 text-[11.5px] leading-[1.6] text-fg3">
        {L('模擬咗咩：commit 規則同邊個節點收到 log。簡化咗：真實 quorum 系統有任期（term）同 leader lease；真實 sync 設定通常容許「至少 N 個」而唔係「全部」。latency 假設：本地 1 ms、同區 replica 2 ms、跨區 replica 35 ms。',
          'What is simulated: the commit rule and which node holds which log entries. Simplified: real quorum systems add terms and leader leases; real sync setups usually require “at least N” rather than “all”. Latency assumptions: local 1 ms, same-region replica 2 ms, cross-region replica 35 ms.')}
      </p>
    </Panel>
  );
}

/* ================================================================
   2. acid — one transfer, break one property at a time
================================================================ */

type AProp = 'A' | 'C' | 'I' | 'D';
interface AStep extends Bi { who: string; a: number; b: number; tone?: Tone }
interface AScn { setup: Bi; steps: AStep[]; ok: boolean; verdict: Bi }

function acidScn(p: AProp, on: boolean): AScn {
  if (p === 'A') return on ? {
    setup: { zh: 'A 轉 $100 俾 B，扣咗錢之後、入帳之前死機。', en: 'A sends $100 to B; the server crashes after the debit and before the credit.' },
    steps: [
      { who: 'T1', a: 400, b: 300, zh: 'BEGIN；A 扣 $100（未 commit）', en: 'BEGIN; debit A by $100 (not committed)' },
      { who: '⚡', a: 400, b: 300, tone: 'warn', zh: '死機，B 未入帳', en: 'Crash before B is credited' },
      { who: 'DB', a: 500, b: 300, tone: 'ok', zh: '重啟：log 入面冇 COMMIT 記錄，所以還原扣款', en: 'Recovery: no COMMIT record in the log, so the debit is undone' },
      { who: 'App', a: 400, b: 400, tone: 'ok', zh: '用同一條 idempotency key retry，今次成個 transaction 完成', en: 'The app retries with the same idempotency key; the whole transaction completes' },
    ], ok: true, verdict: { zh: '全部做晒，或者全部當冇做過。總數仍然係 $800。', en: 'All of it happened or none of it did. The total is still $800.' },
  } : {
    setup: { zh: 'A 轉 $100 俾 B，但兩個 UPDATE 各自獨立，唔係一個 transaction。', en: 'A sends $100 to B, but the two UPDATEs are independent, not one transaction.' },
    steps: [
      { who: 'T1', a: 400, b: 300, zh: 'A 扣 $100（即刻生效）', en: 'Debit A by $100 (takes effect immediately)' },
      { who: '⚡', a: 400, b: 300, tone: 'warn', zh: '死機，B 未入帳', en: 'Crash before B is credited' },
      { who: 'DB', a: 400, b: 300, tone: 'bad', zh: '重啟：database 唔知呢兩步係一齊嘅，乜都唔還原', en: 'Recovery: the database has no idea the two steps belonged together; nothing is undone' },
    ], ok: false, verdict: { zh: '$100 憑空消失：A 少咗，B 冇多到。總數 $700。', en: '$100 has vanished: A is down, B is not up. The total is $700.' },
  };
  if (p === 'C') return on ? {
    setup: { zh: 'A 得 $500，想轉 $600。規則：結餘唔可以係負數。', en: 'A holds $500 and tries to send $600. Rule: a balance may not go negative.' },
    steps: [
      { who: 'T1', a: 500, b: 300, zh: 'BEGIN；嘗試 A 扣 $600', en: 'BEGIN; try to debit A by $600' },
      { who: 'DB', a: 500, b: 300, tone: 'ok', zh: 'CHECK (balance >= 0) 唔通過，成個 transaction abort', en: 'CHECK (balance >= 0) fails; the whole transaction aborts' },
    ], ok: true, verdict: { zh: 'Database 由一個合法狀態，只會去到另一個合法狀態。', en: 'The database only moves from one valid state to another valid state.' },
  } : {
    setup: { zh: 'A 得 $500，想轉 $600。冇人聲明「結餘唔可以係負數」呢條規則。', en: 'A holds $500 and tries to send $600. Nobody declared the rule “balance may not go negative”.' },
    steps: [
      { who: 'T1', a: -100, b: 300, zh: 'A 扣 $600', en: 'Debit A by $600' },
      { who: 'T1', a: -100, b: 900, zh: 'B 加 $600；COMMIT', en: 'Credit B with $600; COMMIT' },
    ], ok: false, verdict: { zh: '總數仍然 $800（atomicity 冇問題），但 A 係 −$100：一筆冇人批准嘅透支。', en: 'The total is still $800 (atomicity held), but A is at −$100: an overdraft nobody approved.' },
  };
  if (p === 'I') return on ? {
    setup: { zh: '兩筆轉帳同時發生：T1 轉 $100，T2 轉 $50，都係 A 去 B。', en: 'Two transfers run at once: T1 sends $100, T2 sends $50, both from A to B.' },
    steps: [
      { who: 'T1', a: 400, b: 400, zh: 'T1 鎖住 A 同 B，完成轉帳，COMMIT', en: 'T1 locks A and B, completes the transfer, COMMITs' },
      { who: 'T2', a: 400, b: 400, zh: 'T2 等 T1 放鎖（或者被 abort 再 retry）', en: 'T2 waits for T1’s locks (or is aborted and retried)' },
      { who: 'T2', a: 350, b: 450, tone: 'ok', zh: 'T2 讀到 A = $400，完成轉帳，COMMIT', en: 'T2 reads A = $400, completes the transfer, COMMITs' },
    ], ok: true, verdict: { zh: '結果同「一筆做完先做下一筆」一模一樣（serializable）。總數 $800。', en: 'The result is identical to running them one after the other (serializable). The total is $800.' },
  } : {
    setup: { zh: '兩筆轉帳同時發生：T1 轉 $100，T2 轉 $50。兩個都係「讀結餘 → 喺 app 計 → 寫返」。', en: 'Two transfers run at once: T1 sends $100, T2 sends $50. Both do “read balance → compute in the app → write back”.' },
    steps: [
      { who: 'T1', a: 500, b: 300, zh: 'T1 讀 A = $500', en: 'T1 reads A = $500' },
      { who: 'T2', a: 500, b: 300, zh: 'T2 讀 A = $500', en: 'T2 reads A = $500' },
      { who: 'T1', a: 400, b: 300, zh: 'T1 寫 A = 500 − 100 = $400', en: 'T1 writes A = 500 − 100 = $400' },
      { who: 'T2', a: 450, b: 300, tone: 'bad', zh: 'T2 寫 A = 500 − 50 = $450，冚咗 T1 嘅扣款（lost update）', en: 'T2 writes A = 500 − 50 = $450, overwriting T1’s debit (a lost update)' },
      { who: 'T1', a: 450, b: 400, zh: 'T1 讀 B = $300，寫 $400', en: 'T1 reads B = $300, writes $400' },
      { who: 'T2', a: 450, b: 450, zh: 'T2 讀 B = $400，寫 $450', en: 'T2 reads B = $400, writes $450' },
    ], ok: false, verdict: { zh: 'A 只扣咗 $50，B 收咗 $150。總數 $900：銀行憑空印咗 $100。', en: 'A was debited only $50 while B received $150. The total is $900: the bank just printed $100.' },
  };
  return on ? {
    setup: { zh: '轉帳成功，client 收到確認，跟住即刻停電。', en: 'The transfer succeeds, the client gets its confirmation, then the power fails.' },
    steps: [
      { who: 'T1', a: 400, b: 400, zh: 'A 扣 $100，B 加 $100（喺 memory）', en: 'Debit A, credit B (in memory)' },
      { who: 'DB', a: 400, b: 400, zh: 'COMMIT：先將 log 記錄 fsync 落碟，之後先回覆成功', en: 'COMMIT: fsync the log record to disk first, only then acknowledge' },
      { who: '⚡', a: 400, b: 400, tone: 'warn', zh: '停電，memory 全部冇晒', en: 'Power loss; everything in memory is gone' },
      { who: 'DB', a: 400, b: 400, tone: 'ok', zh: '重啟：由 log 重做（redo）呢筆 transaction', en: 'Recovery: the transaction is redone from the log' },
    ], ok: true, verdict: { zh: '講咗成功，就一定仲喺度。', en: 'Once it said “success”, it stays.' },
  } : {
    setup: { zh: '轉帳成功，client 收到確認，跟住即刻停電。database 為咗快，未寫落碟就回覆。', en: 'The transfer succeeds, the client gets its confirmation, then the power fails. To be fast, the database acknowledged before writing to disk.' },
    steps: [
      { who: 'T1', a: 400, b: 400, zh: 'A 扣 $100，B 加 $100（喺 memory）', en: 'Debit A, credit B (in memory)' },
      { who: 'DB', a: 400, b: 400, zh: 'COMMIT：即刻回覆成功，log 仲未落碟', en: 'COMMIT: acknowledge immediately; the log is not on disk yet' },
      { who: '⚡', a: 400, b: 400, tone: 'warn', zh: '停電，memory 全部冇晒', en: 'Power loss; everything in memory is gone' },
      { who: 'DB', a: 500, b: 300, tone: 'bad', zh: '重啟：碟上面只有舊 data', en: 'Recovery: the disk only has the old data' },
    ], ok: false, verdict: { zh: '總數冇錯，但客人手上有張「成功」收據，筆錢其實冇轉到。', en: 'The total is right, but the customer holds a “success” receipt for a transfer that never happened.' },
  };
}

function Acid() {
  const L = useL();
  const [p, setP] = useState<AProp>('A');
  const [on, setOn] = useState<'on' | 'off'>('off');
  const [i, setI] = useState(0);
  const scn = useMemo(() => acidScn(p, on === 'on'), [p, on]);
  const cur = i > 0 ? scn.steps[i - 1] : { a: 500, b: 300 };
  const done = i >= scn.steps.length;
  const total = cur.a + cur.b;
  const names: Record<AProp, string> = { A: 'Atomicity', C: 'Consistency', I: 'Isolation', D: 'Durability' };
  return (
    <Panel>
      <Head title={L('ACID 實驗：逐個保證熄咗佢', 'ACID lab: switch each guarantee off')} sub={L('開始：A = $500，B = $300，總數 $800。轉帳唔應該改變總數。', 'Start: A = $500, B = $300, total $800. A transfer must not change the total.')} />
      <div className="flex flex-wrap items-center gap-2">
        <Segmented value={p} onChange={(v) => { setP(v); setI(0); }} options={(['A', 'C', 'I', 'D'] as AProp[]).map((k) => ({ value: k, label: names[k] }))} />
        <Segmented size="sm" value={on} onChange={(v) => { setOn(v); setI(0); }} options={[{ value: 'off', label: L('保證熄咗', 'Guarantee OFF') }, { value: 'on', label: L('保證開住', 'Guarantee ON') }]} />
      </div>
      <p className="mt-3 text-[13.5px] leading-[1.65] text-fg2">{L(scn.setup.zh, scn.setup.en)}</p>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <Stat label={L('戶口 A', 'Account A')} value={fmt.usd(cur.a)} tone={cur.a < 0 ? 'bad' : undefined} />
        <Stat label={L('戶口 B', 'Account B')} value={fmt.usd(cur.b)} />
        <Stat label={L('總數（應該 $800）', 'Total (must be $800)')} value={fmt.usd(total)} tone={total !== 800 ? 'bad' : done ? 'ok' : undefined} />
      </div>
      <ol className="mt-3 space-y-1.5">
        {scn.steps.slice(0, i).map((st, k) => (
          <li key={k} className="gc-fade flex items-start gap-2 text-[13px] leading-[1.55] text-fg2">
            <span className={cx('gc-num mt-px w-10 shrink-0 rounded px-1 py-0.5 text-center text-[11px] font-semibold', toneCls[st.tone ?? 'info'])}>{st.who}</span>
            <span className="min-w-0 flex-1">{L(st.zh, st.en)}</span>
            <span className="gc-num shrink-0 text-[12px] text-fg3">{st.a} / {st.b}</span>
          </li>
        ))}
      </ol>
      {done && <div className={cx('gc-fade mt-3 rounded-lg px-3.5 py-2.5 text-[13px] leading-[1.6] font-medium', scn.ok ? toneCls.ok : toneCls.bad)}>{L(scn.verdict.zh, scn.verdict.en)}</div>}
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="primary" size="sm" disabled={done} onClick={() => setI(i + 1)}>{L(`下一步（${Math.min(i + 1, scn.steps.length)}/${scn.steps.length}）`, `Next step (${Math.min(i + 1, scn.steps.length)}/${scn.steps.length})`)}</Button>
        <Button size="sm" disabled={done} onClick={() => setI(scn.steps.length)}>{L('行到尾', 'Run to the end')}</Button>
        <Button size="sm" variant="ghost" onClick={() => setI(0)}>{L('重設', 'Reset')}</Button>
      </div>
      <p className="mt-3 text-[11.5px] leading-[1.6] text-fg3">{L('每行右邊係嗰一步之後嘅 A / B 結餘。情境係寫死嘅示意，唔係真 database；真實 engine 用 write-ahead log、鎖或者 MVCC 做到呢四樣。', 'The numbers on the right are the A / B balances after that step. The scenarios are scripted illustrations, not a real database; real engines deliver these four with a write-ahead log, locks or MVCC.')}</p>
    </Panel>
  );
}

/* ================================================================
   3. scaling — one bigger box vs more boxes
================================================================ */

const S_LADDER = [8, 16, 32, 64, 96, 192, 288];
const S_RATE = 0.1;            // $ per vCPU-hour
const S_SHARD = 16;            // vCPU per shard
const S_2PC = 3;               // work of a cross-shard txn relative to a single-shard one
const sCap = (v: number) => Math.round(400 * Math.pow(v, 0.8));
function sVertical(load: number) {
  const v = S_LADDER.find((x) => sCap(x) >= load);
  return v ? { vcpu: v, cost: v * S_RATE * 2 } : null;
}
function sHorizontal(load: number, x: number) {
  const eff = sCap(S_SHARD) / (1 + x * (S_2PC - 1));
  const shards = Math.max(1, Math.ceil(load / eff));
  return { shards, eff, cost: shards * S_SHARD * S_RATE * 2 };
}

function Scaling() {
  const L = useL();
  const [load, setLoad] = useState(8000);
  const [xs, setXs] = useState(10);
  const x = xs / 100;
  const v = sVertical(load);
  const h = sHorizontal(load, x);
  const ceiling = sCap(S_LADDER[S_LADDER.length - 1]);
  const data = useMemo(() => Array.from({ length: 30 }, (_, k) => {
    const l = (k + 1) * 2000;
    return { load: `${l / 1000}k`, v: sVertical(l)?.cost ?? null, h: sHorizontal(l, x).cost };
  }), [x]);
  const lat = (1 - x) * 4 + x * 12;
  return (
    <Panel>
      <Head title={L('向上擴 vs 向外擴', 'Scale up vs scale out')} sub={L('一個越嚟越大嘅機，對比好多個細機（shard）。', 'One ever-bigger machine versus many small ones (shards).')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label={L('寫入負載（transaction／秒）', 'Write load (transactions / second)')} value={load} onChange={setLoad} min={1000} max={60000} step={1000} format={(n) => fmt.num(n)} />
        <Slider label={L('跨 shard transaction 比例', 'Share of cross-shard transactions')} value={xs} onChange={setXs} min={0} max={60} step={5} format={(n) => `${n}%`}
          hint={L('例如轉帳雙方喺唔同 shard。', 'For example a transfer whose two accounts sit on different shards.')} />
      </div>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-rule bg-panel p-3.5">
          <div className="text-[13px] font-semibold text-fg">{L('向上擴：一部機（加一部 standby）', 'Scale up: one machine (plus a standby)')}</div>
          {v ? (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Stat label={L('需要嘅機', 'Machine needed')} value={`${v.vcpu} vCPU`} sub={L(`頂到 ${fmt.num(sCap(v.vcpu))} TPS`, `tops out at ${fmt.num(sCap(v.vcpu))} TPS`)} />
              <Stat label={L('每小時成本', 'Cost per hour')} value={fmt.usd(v.cost, 2)} sub={L(`每 1,000 TPS ${fmt.usd((v.cost / load) * 1000, 2)}`, `${fmt.usd((v.cost / load) * 1000, 2)} per 1,000 TPS`)} />
            </div>
          ) : (
            <div className={cx('mt-2 rounded-lg px-3 py-2.5 text-[13px] leading-[1.6]', toneCls.bad)}>
              {L(`撞頂：最大部機（${S_LADDER[S_LADDER.length - 1]} vCPU）只做到 ${fmt.num(ceiling)} TPS，差 ${fmt.num(load - ceiling)}。俾幾多錢都買唔到更大嘅機。`,
                `Ceiling hit: the largest machine (${S_LADDER[S_LADDER.length - 1]} vCPU) does ${fmt.num(ceiling)} TPS, ${fmt.num(load - ceiling)} short. No amount of money buys a bigger one.`)}
            </div>
          )}
        </div>
        <div className="rounded-xl border border-rule bg-panel p-3.5">
          <div className="text-[13px] font-semibold text-fg">{L(`向外擴：${S_SHARD} vCPU 嘅 shard（各加 standby）`, `Scale out: ${S_SHARD}-vCPU shards (each with a standby)`)}</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Stat label={L('需要嘅 shard', 'Shards needed')} value={h.shards} sub={L(`每個實際 ${fmt.num(Math.round(h.eff))} TPS`, `${fmt.num(Math.round(h.eff))} effective TPS each`)} />
            <Stat label={L('每小時成本', 'Cost per hour')} value={fmt.usd(h.cost, 2)} sub={L(`平均 latency ${lat.toFixed(1)} ms`, `mean latency ${lat.toFixed(1)} ms`)} tone={v && h.cost > v.cost * 1.25 ? 'warn' : undefined} />
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="mb-1 text-[12px] font-medium text-fg3">{L('每小時成本（美元）對寫入負載；向上擴條線喺撞頂位中斷', 'Cost per hour (USD) against write load; the scale-up line stops at its ceiling')}</div>
        <Lines data={data} x="load" height={210} fmt={(n) => `$${n}`} series={[{ key: 'v', label: L('向上擴', 'Scale up') }, { key: 'h', label: L('向外擴', 'Scale out') }]} />
      </div>
      <p className="mt-3 text-[11.5px] leading-[1.6] text-fg3">
        {L(`公式（全部示意）：一部機嘅 capacity = 400 × vCPU^0.8 TPS（越大越唔抵，因為鎖同單一 log 寫入位互相爭）；成本 = vCPU × $${S_RATE} × 2。Shard 實際 capacity = ${fmt.num(sCap(S_SHARD))} ÷ (1 + 跨 shard 比例 × ${S_2PC - 1})，因為一筆跨 shard transaction 要做 two-phase commit，當佢係 ${S_2PC} 倍工作量；latency = 單 shard 4 ms、跨 shard 12 ms 嘅加權平均。冇計入：自己做 sharding 嘅應用改寫同運維成本，通常先係最貴嗰樣。`,
          `Formulas (all illustrative): one machine’s capacity = 400 × vCPU^0.8 TPS (bigger is less efficient because of lock and single-log contention); cost = vCPU × $${S_RATE} × 2. Effective shard capacity = ${fmt.num(sCap(S_SHARD))} ÷ (1 + cross-shard share × ${S_2PC - 1}), because a cross-shard transaction needs two-phase commit, counted as ${S_2PC}× the work; latency = weighted mean of 4 ms single-shard and 12 ms cross-shard. Not counted: the application rewrite and operations cost of do-it-yourself sharding, which is usually the largest item.`)}
      </p>
    </Panel>
  );
}

/* ================================================================
   4. sla — nines to minutes, and components in series
================================================================ */

const NINES = [99, 99.5, 99.9, 99.95, 99.99, 99.999];
const MIN_YEAR = 365 * 24 * 60;
function dur(min: number, L: (zh: string, en: string) => string) {
  if (min >= 2880) return `${(min / 1440).toFixed(1)} ${L('日', 'days')}`;
  if (min >= 120) return `${(min / 60).toFixed(1)} ${L('小時', 'hours')}`;
  if (min >= 1) return `${min.toFixed(1)} ${L('分鐘', 'min')}`;
  return `${(min * 60).toFixed(1)} ${L('秒', 's')}`;
}

function Sla() {
  const L = useL();
  const [a, setA] = useState('99.99');
  const [parts, setParts] = useState<{ zh: string; en: string; a: number }[]>([
    { zh: 'App 伺服器', en: 'App servers', a: 99.95 },
    { zh: 'Database', en: 'Database', a: 99.99 },
    { zh: '支付網關', en: 'Payment gateway', a: 99.9 },
  ]);
  const av = Number(a);
  const down = (1 - av / 100) * MIN_YEAR;
  const comp = parts.reduce((p, c) => p * (c.a / 100), 1);
  const compDown = (1 - comp) * MIN_YEAR;
  const weakest = parts.length ? Math.min(...parts.map((c) => c.a)) : 100;
  const setPart = (i: number, v: number) => setParts(parts.map((c, k) => (k === i ? { ...c, a: v } : c)));
  return (
    <Panel>
      <Head title={L('Availability 計算機：幾多個 9 等於幾多分鐘', 'Availability calculator: nines into minutes')} sub={L('SLA 百分比其實係一個停機時間預算。', 'An SLA percentage is really a downtime budget.')} />
      <Segmented value={a} onChange={setA} options={NINES.map((n) => ({ value: String(n), label: `${n}%` }))} />
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <Stat label={L('每年可以停', 'Allowed per year')} value={dur(down, L)} />
        <Stat label={L('每月可以停', 'Allowed per month')} value={dur(down / 12, L)} />
        <Stat label={L('每日可以停', 'Allowed per day')} value={dur(down / 365, L)} />
      </div>
      <p className="mt-2 text-[11.5px] leading-[1.6] text-fg3">{L('公式：停機時間 = (1 − availability) × 525,600 分鐘（365 日）；每月 = 每年 ÷ 12。', 'Formula: downtime = (1 − availability) × 525,600 minutes (365 days); per month = per year ÷ 12.')}</p>

      <div className="mt-5 text-[13.5px] font-semibold text-fg">{L('串聯：一個 request 要經過以下每一樣', 'In series: one request needs every one of these')}</div>
      <div className="mt-2 space-y-2">
        {parts.map((c, i) => (
          <div key={i} className="flex flex-wrap items-center gap-2 rounded-lg border border-rule2 bg-panel px-3 py-2">
            <span className="min-w-[110px] flex-1 text-[13px] font-medium text-fg">{L(c.zh, c.en)}</span>
            <Segmented size="sm" value={String(c.a)} onChange={(v) => setPart(i, Number(v))} options={NINES.map((n) => ({ value: String(n), label: `${n}` }))} />
            <Button size="sm" variant="ghost" disabled={parts.length <= 1} onClick={() => setParts(parts.filter((_, k) => k !== i))}>{L('移除', 'Remove')}</Button>
          </div>
        ))}
      </div>
      <Button size="sm" className="mt-2" disabled={parts.length >= 6} onClick={() => setParts([...parts, { zh: `Downstream 服務 ${parts.length + 1}`, en: `Dependency ${parts.length + 1}`, a: 99.9 }])}>{L('加一個依賴', 'Add a dependency')}</Button>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Stat label={L('整條鏈嘅 availability', 'End-to-end availability')} value={`${(comp * 100).toFixed(3)}%`} tone={comp * 100 < weakest - 0.0005 ? 'warn' : undefined} sub={L(`最弱一環係 ${weakest}%`, `weakest link is ${weakest}%`)} />
        <Stat label={L('整條鏈每年可以停', 'End-to-end downtime per year')} value={dur(compDown, L)} />
      </div>
      <p className="mt-2 text-[11.5px] leading-[1.6] text-fg3">
        {L(`公式：串聯 availability = ${parts.map((c) => `${c.a}%`).join(' × ')} = ${(comp * 100).toFixed(3)}%。假設各組件獨立故障。結論：整條鏈一定差過最弱一環，所以單買一個 99.999% 嘅 database，唔會令成個 app 變成 99.999%。`,
          `Formula: series availability = ${parts.map((c) => `${c.a}%`).join(' × ')} = ${(comp * 100).toFixed(3)}%. Assumes independent failures. The chain is always worse than its weakest link, so buying a 99.999% database does not make the application 99.999%.`)}
      </p>
    </Panel>
  );
}

/* ================================================================
   5. lineage — click a column, see upstream and downstream
================================================================ */

interface LTable { id: string; stage: number; name: string; cols: string[] }
const L_STAGES: { zh: string; en: string; kind: string }[] = [
  { zh: '來源系統', en: 'Source systems', kind: 'source' },
  { zh: 'Staging', en: 'Staging', kind: 'transform' },
  { zh: 'Mart', en: 'Mart', kind: 'store' },
  { zh: 'Dashboard metric', en: 'Dashboard metrics', kind: 'analytics' },
  { zh: 'AI agent 答案', en: 'AI agent answers', kind: 'ai' },
];
const L_TABLES: LTable[] = [
  { id: 'txn', stage: 0, name: 'core.transactions', cols: ['txn_id', 'customer_id', 'amount', 'currency', 'status', 'created_at'] },
  { id: 'cust', stage: 0, name: 'crm.customers', cols: ['customer_id', 'segment', 'country', 'hkid'] },
  { id: 'st', stage: 1, name: 'stg_transactions', cols: ['txn_id', 'customer_id', 'amount_hkd', 'status', 'txn_date'] },
  { id: 'sc', stage: 1, name: 'stg_customers', cols: ['customer_id', 'segment', 'country', 'id_hash'] },
  { id: 'mart', stage: 2, name: 'mart.daily_revenue', cols: ['txn_date', 'segment', 'country', 'net_revenue_hkd', 'txn_count'] },
  { id: 'dash', stage: 3, name: 'CFO dashboard', cols: ['Net revenue', 'Revenue by segment', 'Txn volume'] },
  { id: 'agent', stage: 4, name: 'Finance agent', cols: ['Q3 revenue by segment?', 'Why did SG drop?'] },
];
const L_EDGES: [string, string][] = [
  ['txn.txn_id', 'st.txn_id'], ['txn.customer_id', 'st.customer_id'], ['txn.amount', 'st.amount_hkd'], ['txn.currency', 'st.amount_hkd'], ['txn.status', 'st.status'], ['txn.created_at', 'st.txn_date'],
  ['cust.customer_id', 'sc.customer_id'], ['cust.segment', 'sc.segment'], ['cust.country', 'sc.country'], ['cust.hkid', 'sc.id_hash'],
  ['st.txn_date', 'mart.txn_date'], ['st.amount_hkd', 'mart.net_revenue_hkd'], ['st.status', 'mart.net_revenue_hkd'], ['st.txn_id', 'mart.txn_count'],
  ['st.customer_id', 'mart.segment'], ['st.customer_id', 'mart.country'], ['sc.customer_id', 'mart.segment'], ['sc.customer_id', 'mart.country'], ['sc.segment', 'mart.segment'], ['sc.country', 'mart.country'],
  ['mart.net_revenue_hkd', 'dash.Net revenue'], ['mart.txn_date', 'dash.Net revenue'], ['mart.net_revenue_hkd', 'dash.Revenue by segment'], ['mart.segment', 'dash.Revenue by segment'], ['mart.txn_count', 'dash.Txn volume'],
  ['dash.Revenue by segment', 'agent.Q3 revenue by segment?'], ['dash.Net revenue', 'agent.Why did SG drop?'], ['mart.country', 'agent.Why did SG drop?'],
];
const L_NOTES: Record<string, Bi> = {
  'txn.currency': { zh: '例子：來源系統開始用 USDT 呢個新幣種，staging 嘅匯率換算冇呢個 code，amount_hkd 變 NULL，收入靜靜雞少咗。', en: 'Example: the source starts sending a new currency code (USDT); the FX conversion in staging has no rate for it, amount_hkd becomes NULL and revenue silently drops.' },
  'txn.status': { zh: '例子：來源將 SETTLED 改名做 COMPLETED，mart 嘅 filter 仲搵緊 SETTLED，net revenue 跌到零，但冇任何 job 失敗。', en: 'Example: the source renames SETTLED to COMPLETED; the mart filter still looks for SETTLED, net revenue falls to zero and no job fails.' },
  'cust.hkid': { zh: '個人資料。Column-level lineage 證明佢只流到 id_hash，冇去到 mart、dashboard 或者 agent：呢個就係監管問「identity 證號碼去咗邊」嘅答案。', en: 'Personal data. Column-level lineage proves it only reaches id_hash and never the mart, dashboard or agent: that is the answer when a regulator asks where the ID number goes.' },
  'cust.segment': { zh: '例子：CRM 將 "SME" 拆成 "Small" 同 "Medium"，「Revenue by segment」同 agent 嘅答案即刻同上季唔可比。', en: 'Example: CRM splits “SME” into “Small” and “Medium”; “Revenue by segment” and the agent’s answer stop being comparable with last quarter.' },
};
const BW = 158; const GAP = 40; const RH = 19; const HH = 24; const TG = 14; const TOP = 26;

function Lineage() {
  const L = useL();
  const [sel, setSel] = useState<string | null>('txn.currency');
  const [mode, setMode] = useState<'col' | 'table'>('col');
  const layout = useMemo(() => {
    const pos: Record<string, { x: number; y: number }> = {};
    const boxes: { t: LTable; x: number; y: number; h: number }[] = [];
    let H = 0;
    L_STAGES.forEach((_, si) => {
      let y = TOP;
      L_TABLES.filter((t) => t.stage === si).forEach((t) => {
        const x = 10 + si * (BW + GAP); const h = HH + t.cols.length * RH + 4;
        boxes.push({ t, x, y, h });
        t.cols.forEach((c, ci) => { pos[`${t.id}.${c}`] = { x, y: y + HH + ci * RH + RH / 2 }; });
        y += h + TG;
      });
      H = Math.max(H, y);
    });
    return { pos, boxes, W: 20 + L_STAGES.length * BW + (L_STAGES.length - 1) * GAP, H };
  }, []);
  const { up, down } = useMemo(() => {
    const up = new Set<string>(); const down = new Set<string>();
    if (!sel) return { up, down };
    const tableOf = (c: string) => c.split('.')[0];
    const walk = (start: string[], dir: 0 | 1, out: Set<string>) => {
      const q = [...start];
      while (q.length) {
        const c = q.pop()!;
        L_EDGES.forEach((e) => { if (e[dir] === c && !out.has(e[1 - dir])) { out.add(e[1 - dir]); q.push(e[1 - dir]); } });
      }
    };
    if (mode === 'col') { walk([sel], 0, down); walk([sel], 1, up); return { up, down }; }
    const colsOf = (tid: string) => L_TABLES.find((t) => t.id === tid)!.cols.map((c) => `${tid}.${c}`);
    const tWalk = (dir: 0 | 1, out: Set<string>) => {
      const seen = new Set<string>([tableOf(sel)]); const q = [tableOf(sel)];
      while (q.length) {
        const t = q.pop()!;
        L_EDGES.forEach((e) => { const a = tableOf(e[dir]); const b = tableOf(e[1 - dir]); if (a === t && !seen.has(b)) { seen.add(b); q.push(b); colsOf(b).forEach((c) => out.add(c)); } });
      }
    };
    tWalk(0, down); tWalk(1, up);
    return { up, down };
  }, [sel, mode]);
  const assets = (set: Set<string>) => L_TABLES.map((t) => ({ t, cols: t.cols.filter((c) => set.has(`${t.id}.${c}`)) })).filter((x) => x.cols.length);
  const selTable = sel?.split('.')[0];
  const stateOf = (id: string) => (id === sel ? 'sel' : mode === 'table' && id.split('.')[0] === selTable ? 'sel' : down.has(id) ? 'down' : up.has(id) ? 'up' : 'none');
  return (
    <Panel>
      <Head title={L('Lineage 圖：撳一個 column', 'Lineage graph: click a column')} sub={L('由來源系統一路去到 AI agent 嘅答案。', 'From the source system all the way to an AI agent’s answer.')} />
      <div className="flex flex-wrap items-center gap-2">
        <Segmented size="sm" value={mode} onChange={setMode} options={[{ value: 'col', label: L('Column-level lineage', 'Column-level lineage') }, { value: 'table', label: L('只有 table-level', 'Table-level only') }]} />
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-fg3">
          <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-brand" />{L('揀咗', 'Selected')}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm border border-brand bg-brandsoft" />{L('Upstream （由邊度嚟）', 'Upstream (comes from)')}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm border border-warn bg-warnsoft" />{L('Downstream （會受影響）', 'Downstream (affected)')}</span>
        </span>
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-rule bg-panel">
        <svg viewBox={`0 0 ${layout.W} ${layout.H}`} style={{ minWidth: layout.W, width: '100%' }} role="img" aria-label={L('Column 級 lineage 圖', 'Column-level lineage graph')}>
          {L_STAGES.map((st, i) => (
            <text key={i} x={10 + i * (BW + GAP)} y={16} fontSize={10.5} fontWeight={600} fill="var(--color-fg3)">{L(st.zh, st.en).toUpperCase()}</text>
          ))}
          {L_EDGES.map(([f, t], i) => {
            const a = layout.pos[f]; const b = layout.pos[t];
            const on = !!sel && mode === 'col' && ((f === sel || down.has(f)) && down.has(t) || (t === sel || up.has(t)) && up.has(f));
            const x1 = a.x + BW; const mx = (x1 + b.x) / 2;
            const stroke = on ? (down.has(t) ? 'var(--color-warn)' : 'var(--color-brand)') : 'var(--color-rule)';
            return <path key={i} d={`M${x1},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`} fill="none" stroke={stroke} strokeWidth={on ? 1.8 : 1} opacity={sel && mode === 'col' && !on ? 0.45 : 1} />;
          })}
          {layout.boxes.map(({ t, x, y, h }) => (
            <g key={t.id}>
              <rect x={x} y={y} width={BW} height={h} rx={7} fill="var(--color-canvas)" stroke="var(--color-rule)" />
              <rect x={x} y={y} width={4} height={h} rx={2} fill={`var(--color-k-${L_STAGES[t.stage].kind})`} />
              <text x={x + 11} y={y + 16} fontSize={11} fontWeight={600} fill="var(--color-fg)">{t.name}</text>
              {t.cols.map((c, ci) => {
                const id = `${t.id}.${c}`; const st = stateOf(id); const ry = y + HH + ci * RH;
                return (
                  <g key={c} role="button" tabIndex={0} aria-label={`${t.name}.${c}`} aria-pressed={id === sel} style={{ cursor: 'pointer' }}
                    onClick={() => setSel(id === sel ? null : id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(id === sel ? null : id); } }}>
                    <rect x={x + 7} y={ry + 1} width={BW - 12} height={RH - 2} rx={4}
                      fill={st === 'sel' ? 'var(--color-brand)' : st === 'down' ? 'var(--color-warnsoft)' : st === 'up' ? 'var(--color-brandsoft)' : 'transparent'}
                      stroke={st === 'down' ? 'var(--color-warn)' : st === 'up' ? 'var(--color-brand)' : 'transparent'} strokeWidth={1} />
                    <text x={x + 13} y={ry + 13.5} fontSize={10.5} fill={st === 'sel' ? 'var(--color-onbrand)' : st === 'none' ? 'var(--color-fg2)' : 'var(--color-fg)'} fontWeight={st === 'none' ? 400 : 600}>{c}</text>
                  </g>
                );
              })}
            </g>
          ))}
        </svg>
      </div>
      {sel ? (
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-lg border border-rule2 bg-panel p-3">
            <div className="text-[12.5px] font-semibold text-fg">{L(`如果 ${sel.split('.')[1]} 改咗，會壞嘅嘢（${down.size} 個 column／metric）`, `What breaks if ${sel.split('.')[1]} changes (${down.size} columns / metrics)`)}</div>
            {down.size ? <ul className="mt-1.5 space-y-1 text-[12.5px] leading-[1.5] text-fg2">{assets(down).map(({ t, cols }) => <li key={t.id}><span className="font-medium text-fg">{t.name}</span>: {cols.join(', ')}</li>)}</ul>
              : <div className="mt-1.5 text-[12.5px] text-fg3">{L('冇 downstream：呢個已經係終點。', 'Nothing downstream: this is an end point.')}</div>}
          </div>
          <div className="rounded-lg border border-rule2 bg-panel p-3">
            <div className="text-[12.5px] font-semibold text-fg">{L(`呢個數由邊度嚟（${up.size} 個 upstream column）`, `Where this number comes from (${up.size} upstream columns)`)}</div>
            {up.size ? <ul className="mt-1.5 space-y-1 text-[12.5px] leading-[1.5] text-fg2">{assets(up).map(({ t, cols }) => <li key={t.id}><span className="font-medium text-fg">{t.name}</span>: {cols.join(', ')}</li>)}</ul>
              : <div className="mt-1.5 text-[12.5px] text-fg3">{L('冇 upstream：呢個係源頭。', 'Nothing upstream: this is an origin.')}</div>}
          </div>
          {mode === 'table' && <div className={cx('rounded-lg px-3 py-2.5 text-[12.5px] leading-[1.6] sm:col-span-2', toneCls.warn)}>{L('Table-level lineage 只知道「表駁表」，所以成 張 table 所有 column 都當受影響。切返去 column-level，睇下真正受影響嘅範圍細幾多。', 'Table-level lineage only knows “table feeds table”, so every column of every connected table is flagged. Switch back to column-level to see how much smaller the real blast radius is.')}</div>}
          {mode === 'col' && L_NOTES[sel] && <div className="rounded-lg bg-well px-3 py-2.5 text-[12.5px] leading-[1.6] text-fg2 sm:col-span-2">{L(L_NOTES[sel].zh, L_NOTES[sel].en)}</div>}
        </div>
      ) : <p className="mt-3 text-[12.5px] text-fg3">{L('撳任何一個 column 開始。試下 currency、status、hkid。', 'Click any column to start. Try currency, status and hkid.')}</p>}
      <p className="mt-3 text-[11.5px] leading-[1.6] text-fg3">{L('表、column 同連線都係虛構示意。演算法：沿住「column → column」嘅邊做圖遍歷，向前係影響分析，向後係溯源。', 'Tables, columns and edges are fictional. Method: graph traversal over column-to-column edges; forwards is impact analysis, backwards is provenance.')}</p>
    </Panel>
  );
}

/* ================================================================
   6. accesscontrol — one table, three personas, three policies
================================================================ */

type Persona = 'hk' | 'sg' | 'risk';
const AC_ROWS = [
  { id: 'C-1001', name: 'Chan Tai Man', region: 'HK', nid: 'A123456(7)', email: 'taiman@example.hk', balance: 1284000, risk: 'Low' },
  { id: 'C-1002', name: 'Wong Siu Ling', region: 'HK', nid: 'K765432(1)', email: 'siuling@example.hk', balance: 96500, risk: 'High' },
  { id: 'C-1003', name: 'Lee Ka Yan', region: 'HK', nid: 'Z448812(3)', email: 'kayan@example.hk', balance: 412300, risk: 'Medium' },
  { id: 'C-2001', name: 'Tan Wei Ming', region: 'SG', nid: 'S8812345D', email: 'weiming@example.sg', balance: 733000, risk: 'Low' },
  { id: 'C-2002', name: 'Lim Hui Min', region: 'SG', nid: 'S7654321F', email: 'huimin@example.sg', balance: 58200, risk: 'High' },
  { id: 'C-2003', name: 'Kumar Raj', region: 'SG', nid: 'T0112233B', email: 'raj@example.sg', balance: 215900, risk: 'Medium' },
];
const AC_P: Record<Persona, { zh: string; en: string; region: string | null; pii: boolean; risk: boolean; attrs: string }> = {
  hk: { zh: 'Analyst （香港）', en: 'Analyst (HK)', region: 'HK', pii: false, risk: false, attrs: 'role=analyst, region=HK' },
  sg: { zh: 'Analyst （新加坡）', en: 'Analyst (SG)', region: 'SG', pii: false, risk: false, attrs: 'role=analyst, region=SG' },
  risk: { zh: '風險主任', en: 'Risk officer', region: null, pii: true, risk: true, attrs: 'role=risk_officer, clearance=pii+risk' },
};
const maskId = (s: string) => '•'.repeat(Math.max(0, s.length - 4)) + s.slice(-4);
const maskMail = (s: string) => `${s[0]}•••@${s.split('@')[1]}`;

function AccessControl() {
  const L = useL();
  const [who, setWho] = useState<Persona>('hk');
  const [rls, setRls] = useState(true);
  const [mask, setMask] = useState(true);
  const [tag, setTag] = useState(true);
  const p = AC_P[who];
  const rows = AC_ROWS.filter((r) => !rls || !p.region || r.region === p.region);
  const masked = mask && !p.pii;
  const denied = tag && !p.risk;
  const leaks: string[] = [];
  if (!rls && p.region) leaks.push(L(`睇到另一個市場嘅 ${AC_ROWS.length - AC_ROWS.filter((r) => r.region === p.region).length} 個客（跨境資料外洩）`, `sees ${AC_ROWS.length - AC_ROWS.filter((r) => r.region === p.region).length} customers from the other market (a cross-border exposure)`));
  if (!mask && !p.pii) leaks.push(L('睇到完整 identity 證號碼同電郵', 'sees full national ID numbers and emails'));
  if (!tag && !p.risk) leaks.push(L('睇到內部風險評級', 'sees the internal risk rating'));
  const Toggle = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => (
    <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)}
      className={cx('inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[12.5px] font-medium transition-colors', on ? 'border-brand bg-brandsoft text-fg' : 'border-rule bg-canvas text-fg3')}>
      <span className={cx('relative h-4 w-7 rounded-full transition-colors', on ? 'bg-brand' : 'bg-rule')}><span className={cx('absolute top-0.5 h-3 w-3 rounded-full bg-canvas transition-all', on ? 'left-3.5' : 'left-0.5')} /></span>
      {label}
    </button>
  );
  const policy = [
    rls && `ROW POLICY   region_filter:   region = user.region  OR  user.role = 'risk_officer'`,
    mask && `MASKING      pii (national_id, email):   show last 4 / first char  UNLESS  user.clearance includes 'pii'`,
    tag && `POLICY TAG   restricted_risk (risk_rating):   DENY  UNLESS  user.clearance includes 'risk'`,
  ].filter(Boolean) as string[];
  const th = 'px-2.5 py-2 text-left text-[11.5px] font-semibold whitespace-nowrap text-fg3';
  const td = 'gc-num px-2.5 py-1.5 text-[12.5px] whitespace-nowrap text-fg2';
  return (
    <Panel>
      <Head title={L('同一 張 table，三個人，三種睇法', 'One table, three people, three views')} sub={L('大家行同一句 SELECT * FROM customers。policy 決定各自見到咩。', 'Everyone runs the same SELECT * FROM customers. Policy decides what each one gets.')} />
      <Segmented value={who} onChange={setWho} options={(Object.keys(AC_P) as Persona[]).map((k) => ({ value: k, label: L(AC_P[k].zh, AC_P[k].en) }))} />
      <div className="mt-1.5 text-[11.5px] text-fg3">{L('Identity 屬性', 'Identity attributes')}: <code className="text-fg2">{p.attrs}</code></div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Toggle on={rls} set={setRls} label={L('Row-level filter', 'Row-level filter')} />
        <Toggle on={mask} set={setMask} label={L('Column masking （PII）', 'Column masking (PII)')} />
        <Toggle on={tag} set={setTag} label={L('Policy tag：封鎖風險欄', 'Policy tag: deny risk column')} />
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-rule">
        <table className="w-full min-w-[640px] border-collapse">
          <thead className="bg-panel">
            <tr>
              <th className={th}>customer_id</th><th className={th}>name</th><th className={th}>region</th>
              <th className={th}>national_id {masked && <Chip tone="warn">{L('Masking', 'masked')}</Chip>}</th>
              <th className={th}>email {masked && <Chip tone="warn">{L('Masking', 'masked')}</Chip>}</th>
              <th className={cx(th, 'text-right')}>balance</th>
              <th className={th}>risk_rating {denied && <Chip tone="bad">{L('拒絕', 'denied')}</Chip>}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-rule2">
                <td className={td}>{r.id}</td><td className={td}>{r.name}</td><td className={td}>{r.region}</td>
                <td className={td}>{masked ? maskId(r.nid) : r.nid}</td>
                <td className={td}>{masked ? maskMail(r.email) : r.email}</td>
                <td className={cx(td, 'text-right')}>{fmt.num(r.balance)}</td>
                <td className={cx(td, denied && 'text-fg4')}>{denied ? '—' : r.risk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <Stat label={L('見到嘅 row', 'Rows visible')} value={`${rows.length} / ${AC_ROWS.length}`} />
        <Stat label={L('明文 PII 欄', 'PII columns in clear')} value={masked ? 0 : 2} tone={!masked && !p.pii ? 'bad' : undefined} />
        <Stat label={L('被封鎖嘅欄', 'Columns denied')} value={denied ? 1 : 0} />
      </div>
      <div className={cx('mt-3 rounded-lg px-3.5 py-2.5 text-[13px] leading-[1.6]', leaks.length ? toneCls.bad : toneCls.ok)}>
        {leaks.length ? `${L(p.zh, p.en)} ${leaks.join(L('；', '; '))}${L('。佢冇做錯嘢，只係 policy 冇攔住。', '. They did nothing wrong; the policy simply did not stop it.')}`
          : L('呢個 identity 只見到佢職責需要嘅嘢。代佢行事嘅 AI agent 應該繼承同一個視圖，唔應該用一個見晒所有嘢嘅 service account。', 'This identity sees only what the job needs. An AI agent acting for this person should inherit the same view, not run as a service account that sees everything.')}
      </div>
      <pre className="mt-3 overflow-x-auto rounded-lg bg-well px-3 py-2.5 text-[11.5px] leading-[1.7] text-fg2">{policy.length ? policy.join('\n') : L('（冇任何細 granularity policy：有表嘅讀 permission = 見晒所有嘢）', '(no fine-grained policy: read access to the table = see everything)')}</pre>
      <p className="mt-2 text-[11.5px] leading-[1.6] text-fg3">{L('虛構客戶資料。policy 用偽代碼寫，唔係任何產品嘅語法。masking 規則：identity 證只留尾 4 個字元，電郵只留第一個字母同域名。', 'Fictional customers. Policies are pseudo-code, not any product’s syntax. Masking rule: keep the last 4 characters of the ID, the first letter and the domain of the email.')}</p>
    </Panel>
  );
}

/* ================================================================
   7. quality — six dimensions as six runnable rules
================================================================ */

type QDim = 'completeness' | 'validity' | 'uniqueness' | 'consistency' | 'timeliness' | 'accuracy';
interface QRow { id: string; email: string | null; country: string; status: string; balance: number; core: number; ageH: number }
const Q_ROWS: QRow[] = [
  { id: 'C-1001', email: 'taiman@example.hk', country: 'HK', status: 'active', balance: 1284000, core: 1284000, ageH: 3 },
  { id: 'C-1002', email: null, country: 'HK', status: 'active', balance: 96500, core: 96500, ageH: 5 },
  { id: 'C-1003', email: 'kayan(at)example', country: 'HK', status: 'active', balance: 412300, core: 412300, ageH: 2 },
  { id: 'C-1003', email: 'kayan@example.hk', country: 'HK', status: 'active', balance: 412300, core: 412300, ageH: 2 },
  { id: 'C-2001', email: 'weiming@example.sg', country: 'SG', status: 'closed', balance: 733000, core: 733000, ageH: 6 },
  { id: 'C-2002', email: 'huimin@example.sg', country: 'SG', status: 'active', balance: 58200, core: 58200, ageH: 71 },
  { id: 'C-2003', email: 'raj@example.sg', country: 'SG', status: 'active', balance: 215900, core: 251900, ageH: 4 },
  { id: 'C-2004', email: 'mei@example.sg', country: 'SG', status: 'active', balance: 18400, core: 18400, ageH: 1 },
];
const Q_DIMS: { k: QDim; en: string; zh: string; rule: Bi; col: keyof QRow; fail: (r: QRow, all: QRow[]) => boolean }[] = [
  { k: 'completeness', en: 'Completeness', zh: '完整性', col: 'email', rule: { zh: 'email 唔可以係 NULL', en: 'email IS NOT NULL' }, fail: (r) => r.email === null },
  { k: 'validity', en: 'Validity', zh: '有效性', col: 'email', rule: { zh: 'email 符合 x@y.z format', en: 'email matches x@y.z' }, fail: (r) => r.email !== null && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.email) },
  { k: 'uniqueness', en: 'Uniqueness', zh: '唯一性', col: 'id', rule: { zh: 'customer_id 唔可以重複', en: 'customer_id is unique' }, fail: (r, all) => all.filter((x) => x.id === r.id).length > 1 },
  { k: 'consistency', en: 'Consistency', zh: 'Consistency', col: 'status', rule: { zh: 'status = closed 嘅戶口結餘要係 0', en: 'closed accounts have balance 0' }, fail: (r) => r.status === 'closed' && r.balance !== 0 },
  { k: 'timeliness', en: 'Timeliness', zh: '及時性', col: 'ageH', rule: { zh: '資料要喺 24 小時內更新過', en: 'refreshed within the last 24 hours' }, fail: (r) => r.ageH > 24 },
  { k: 'accuracy', en: 'Accuracy', zh: '準確性', col: 'balance', rule: { zh: '結餘同核心銀行系統對得上', en: 'balance equals the core banking system' }, fail: (r) => r.balance !== r.core },
];

function Quality() {
  const L = useL();
  const [on, setOn] = useState<Record<QDim, boolean>>({ completeness: true, validity: false, uniqueness: false, consistency: false, timeliness: false, accuracy: false });
  const active = Q_DIMS.filter((d) => on[d.k]);
  const bad = (r: QRow, col: keyof QRow) => active.some((d) => d.col === col && d.fail(r, Q_ROWS));
  const rowBad = (r: QRow) => active.some((d) => d.fail(r, Q_ROWS));
  const failing = Q_ROWS.filter(rowBad).length;
  const allOn = Q_DIMS.every((d) => on[d.k]);
  const th = 'px-2.5 py-2 text-left text-[11.5px] font-semibold whitespace-nowrap text-fg3';
  const cell = (r: QRow, col: keyof QRow, v: React.ReactNode, right?: boolean) => (
    <td className={cx('gc-num px-2.5 py-1.5 text-[12.5px] whitespace-nowrap', right && 'text-right', bad(r, col) ? 'bg-badsoft font-semibold text-bad' : 'text-fg2')}>{v}</td>
  );
  return (
    <Panel>
      <Head title={L('Data quality：六個維度，六條規則', 'Data quality: six dimensions, six rules')} sub={L('開啟一條規則，睇下邊啲 row 唔合格。全部都係肉眼睇落「正常」嘅 data。', 'Switch a rule on and see which rows fail. Every row looks “fine” to the naked eye.')} />
      <div className="grid gap-2 sm:grid-cols-2">
        {Q_DIMS.map((d) => {
          const n = Q_ROWS.filter((r) => d.fail(r, Q_ROWS)).length;
          return (
            <button key={d.k} type="button" aria-pressed={on[d.k]} onClick={() => setOn({ ...on, [d.k]: !on[d.k] })}
              className={cx('rounded-lg border px-3 py-2 text-left transition-colors', on[d.k] ? 'border-brand bg-brandsoft' : 'border-rule bg-canvas hover:bg-panel')}>
              <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-fg"><span>{L(`${d.zh} ${d.en}`, d.en)}</span>{on[d.k] && <Chip tone={n ? 'bad' : 'ok'}>{L(`${n} 行唔合格`, `${n} failing`)}</Chip>}</div>
              <div className="mt-0.5 text-[12px] text-fg3">{L(d.rule.zh, d.rule.en)}</div>
            </button>
          );
        })}
      </div>
      <div className="mt-2"><Button size="sm" onClick={() => setOn(Object.fromEntries(Q_DIMS.map((d) => [d.k, !allOn])) as Record<QDim, boolean>)}>{allOn ? L('全部熄', 'Switch all off') : L('全部開', 'Switch all on')}</Button></div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-rule">
        <table className="w-full min-w-[640px] border-collapse">
          <thead className="bg-panel"><tr>
            <th className={th}>customer_id</th><th className={th}>email</th><th className={th}>country</th><th className={th}>status</th>
            <th className={cx(th, 'text-right')}>balance</th><th className={cx(th, 'text-right')}>{L('核心系統結餘', 'core system balance')}</th><th className={cx(th, 'text-right')}>{L('幾耐前更新', 'last refresh')}</th>
          </tr></thead>
          <tbody>
            {Q_ROWS.map((r, i) => (
              <tr key={i} className="border-t border-rule2">
                {cell(r, 'id', r.id)}{cell(r, 'email', r.email ?? 'NULL')}{cell(r, 'country', r.country)}{cell(r, 'status', r.status)}
                {cell(r, 'balance', fmt.num(r.balance), true)}{cell(r, 'core', fmt.num(r.core), true)}{cell(r, 'ageH', `${r.ageH} h`, true)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <Stat label={L('開咗嘅規則', 'Rules running')} value={`${active.length} / 6`} />
        <Stat label={L('唔合格嘅 row', 'Failing rows')} value={`${failing} / ${Q_ROWS.length}`} tone={failing ? 'bad' : active.length ? 'ok' : undefined} />
        <Stat label={L('合格率', 'Pass rate')} value={active.length ? fmt.pct(1 - failing / Q_ROWS.length) : '—'} sub={L('合格 row ÷ 總 row', 'passing rows ÷ all rows')} />
      </div>
      <p className="mt-3 text-[11.5px] leading-[1.6] text-fg3">{L('留意：頭五條規則淨係睇呢 張 table 就驗到；「準確性」一定要攞第二個可信來源嚟對（呢度係核心銀行系統），所以最貴亦最少人做。冇開規則嗰陣合格率係「—」而唔係 100%：冇量度唔等於冇問題。', 'Note: the first five rules can be checked from this table alone; accuracy needs a second trusted source to compare against (here, the core banking system), which is why it is the most expensive and the least often done. With no rule running the pass rate reads “—”, not 100%: unmeasured is not the same as clean.')}</p>
    </Panel>
  );
}

export const widgets: Record<string, ComponentType<any>> = {
  replication: Replication,
  acid: Acid,
  scaling: Scaling,
  sla: Sla,
  lineage: Lineage,
  accesscontrol: AccessControl,
  quality: Quality,
};
