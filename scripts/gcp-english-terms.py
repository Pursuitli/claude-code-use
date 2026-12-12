#!/usr/bin/env python3
"""Rewrites Chinese technical and business terms in the /gcp portal to English.

House rule (owner, 2026-12-12): Cantonese carries only the grammar; every term of art is
written in English, the way people at Google say it. Run from the repo root after adding
content; it is idempotent.
"""
import re, sys, pathlib

COMMON = [
 ('儲存同運算分離','separation of storage and compute'),('儲存與運算分離','separation of storage and compute'),
 ('數據基礎設施','data infrastructure'),('基礎設施','infrastructure'),
 ('數據倉庫','data warehouse'),('數據倉','data warehouse'),('數據湖','data lake'),('湖倉','lakehouse'),
 ('營運數據庫','operational database'),('關聯式數據庫','relational database'),('數據庫','database'),('資料庫','database'),
 ('數據平台','data platform'),('數據源','data source'),('數據管治','data governance'),('管治','governance'),
 ('數據質素','data quality'),('數據質量','data quality'),('數據血緣','data lineage'),('血緣','lineage'),
 ('數據模型','data model'),('數據工程師','data engineer'),('數據工程','data engineering'),('數據團隊','data team'),
 ('數據管道','data pipeline'),('管道','pipeline'),('數據產品','data product'),('數據駐留','data residency'),
 ('數據主權','data sovereignty'),('元數據','metadata'),('數據合約','data contract'),('數據分析師','data analyst'),
 ('分析師','analyst'),('數據科學家','data scientist'),('數據','data'),
 ('分區裁剪','partition pruning'),('分區','partition'),('分群','clustering'),('串流處理','stream processing'),('串流','streaming'),
 ('批次','batch'),('列式儲存','columnar storage'),('列式','columnar'),('行式儲存','row-oriented storage'),('行式','row-oriented'),
 ('物化視圖','materialized view'),('外部表','external table'),('原生表','native table'),('事實表','fact table'),('維度表','dimension table'),
 ('語義層','semantic layer'),('向量搜尋','vector search'),('向量','vector'),('檢索','retrieval'),('微調','fine-tuning'),('幻覺','hallucination'),
 ('索引','index'),('同步複製','synchronous replication'),('異步複製','asynchronous replication'),('副本','replica'),
 ('最終一致性','eventual consistency'),('強一致性','strong consistency'),('一致性','consistency'),('延遲','latency'),
 ('吞吐量','throughput'),('吞吐','throughput'),('編排','orchestration'),('排程','scheduling'),('攝取','ingestion'),
 ('轉換成本','switching cost'),('轉換率','conversion rate'),('轉化率','conversion rate'),('轉化','conversion'),('轉換','transformation'),
 ('儲存','storage'),('運算','compute'),('掃描量','bytes scanned'),('掃描','scan'),('查詢','query'),('聚合','aggregation'),('彙總','aggregation'),
 ('窗口函數','window function'),('函數','function'),('欄位','column'),('篩選','filter'),('過濾','filter'),('快取','cache'),('記憶體','memory'),
 ('壓縮','compression'),('加密','encryption'),('金鑰','key'),('遮罩','masking'),('遮蔽','masking'),
 ('存取控制','access control'),('存取權限','access permission'),('存取','access'),('權限','permission'),('身份','identity'),('授權','authorization'),
 ('審計','audit'),('合規','compliance'),('監管機構','regulator'),
 ('橫向擴展','horizontal scaling'),('縱向擴展','vertical scaling'),('分佈式','distributed'),('工作負載','workload'),('託管','managed'),
 ('開源','open source'),('開放格式','open format'),('跨雲','cross-cloud'),('多雲','multi-cloud'),('遷移','migration'),('部署','deployment'),
 ('生產環境','production'),('上線','go-live'),('實時','real-time'),('即時','real-time'),
 ('事件','event'),('訊息','message'),('訂閱','subscription'),('去重','dedup'),('重試','retry'),('增量','incremental'),('快照','snapshot'),
 ('故障轉移','failover'),('高可用','high availability'),('可用性','availability'),('備份','backup'),('災難復原','disaster recovery'),
 ('非結構化','unstructured'),('半結構化','semi-structured'),('結構化','structured'),('關聯式','relational'),
 ('生成式','generative'),('模型','model'),('訓練','training'),('特徵','feature'),
 ('毛利率','gross margin'),('毛利','gross margin'),('利用率','utilization'),('消耗','consumption'),('用量','usage'),
 ('承諾消費額','committed spend'),('承諾消費','committed spend'),('承諾用量','committed use'),('資助','funding'),('合約','contract'),('續約','renewal'),
 ('採購','procurement'),('漏斗','funnel'),('儀表板','dashboard'),('報表','report'),('指標','metric'),
 ('回本期','payback period'),('回本','payback'),('投資回報率','ROI'),('投資回報','ROI'),('供應商','vendor'),('廠商','vendor'),('夥伴','partner'),
 ('定價','pricing'),('計費','billing'),('帳單','bill'),('折扣','discount'),('單價','unit price'),('試點','pilot'),('概念驗證','PoC'),('工作坊','workshop'),
 ('成功標準','success criteria'),('驗收','acceptance'),('交付','delivery'),('里程碑','milestone'),('基線','baseline'),('樽頸','bottleneck'),
 ('取捨','trade-off'),('下游','downstream'),('上游','upstream'),('平台','platform'),('架構','architecture'),('引擎','engine'),('目錄','catalog'),
 ('政策','policy'),('用戶','user'),('檔案','file'),('格式','format'),('容量','capacity'),('預留','reservation'),('區域','region'),('網絡','network'),
 ('流量','traffic'),('請求','request'),('欺詐','fraud'),('理賠','claims'),('對帳','reconciliation'),('帳本','ledger'),('商戶','merchant'),
 ('持份者','stakeholder'),('競爭對手','competitor'),('競爭格局','competitive landscape'),('生態','ecosystem'),('經濟學','economics'),('模擬器','simulator'),
 ('零複製','zero-copy'),('複製','replication'),('擴展','scaling'),('主權','sovereignty'),('質量','quality'),('質素','quality'),
 ('非同步','asynchronous'),('最終一致','eventually consistent'),('安全','security'),('粒度','granularity'),('計價','pricing'),('對手','competitor'),
 ('銷售','sales'),('顧問','consultant'),('張表','張 table'),('分析平台','analytics platform'),('分析引擎','analytics engine'),
 ('支付交易','payment transaction'),('競爭性交易','competitive deal'),('交易執行','deal execution'),
]
DEAL_DIRS = ('/deals/', '/competitive/', '/partners/', '/roi/', '/interview/', '/ai-native/', 'dealsroi', 'comp.ts', 'partners.ts', 'ainative.ts', 'interview.ts')
KEEP = ['生產力', '有文件', '已複製', "'複製'", '安全感']  # never touched
CJK = r'㐀-鿿'
S, E = '\u0001', '\u0003'

def convert(text, path):
    terms = list(COMMON)
    terms.append(('交易', 'deal' if any(d in path for d in DEAL_DIRS) else 'transaction'))
    if '/interview/' not in path and 'interview.ts' not in path: terms.append(('推理', 'inference'))
    terms.sort(key=lambda t: -len(t[0]))
    for i, k in enumerate(KEEP): text = text.replace(k, f'\u0002{i}\u0002')
    for zh, en in terms: text = text.replace(zh, S + en + E)
    text = text.replace(E + S, ' ')
    # capitalise at the start of a string
    text = re.sub(r'([\'"`>])' + S + r'([a-z])', lambda m: m.group(1) + m.group(2).upper(), text)
    text = re.sub(rf'(?<=[{CJK}A-Za-z0-9）)%])' + S, ' ', text)
    text = re.sub(E + rf'(?=[{CJK}A-Za-z0-9（(])', ' ', text)
    text = text.replace(S, '').replace(E, '')
    text = re.sub(rf'(?<=[{CJK}]) 張 table', '張 table', text)
    text = re.sub(r"\b([A-Za-z][A-Za-z -]{2,30}?) ?（\1）", r"\1", text, flags=re.I)
    for i, k in enumerate(KEEP): text = text.replace(f'\u0002{i}\u0002', k)
    return text

def glossary(text, path):
    # definitions only: the short Chinese name of each term stays as the bilingual gloss
    def sub(m):
        s = m.group(0)
        return convert(s, path) if len(s) > 32 else s
    return re.sub(r"'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`", sub, text)

root = pathlib.Path('.')
files = [*root.glob('lib/gcp/content/**/*.ts'), *root.glob('lib/gcp/glossary/parts/*.ts'), root / 'lib/gcp/curriculum.ts',
         root / 'lib/gcp/sql/lessons.ts', *root.glob('app/gcp/**/*.tsx'), *root.glob('app/gcp/**/*.ts')]
n = 0
for f in files:
    p = str(f); old = f.read_text()
    new = glossary(old, p) if '/glossary/parts/' in p else convert(old, p)
    if new != old: f.write_text(new); n += 1
print('files changed', n)
