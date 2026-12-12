import type { GlossaryTerm, Flashcard } from '../../types';

const t = (id: string, en: string, zh: string, defZh: string, defEn: string, mod: string, see: string): GlossaryTerm =>
  ({ id, en, zh, def: { zh: defZh, en: defEn }, mod, see });

/** Basic terms several chapters link to that no single chapter owns. */
export const terms: GlossaryTerm[] = [
  t('rag', 'RAG (retrieval-augmented generation)', '檢索增強生成',
    '答問題之前，先喺公司自己嘅資料度搵返相關段落，連同問題一齊交畀 model。model 答案有根有據，唔使重新 training。',
    'Before answering, the system retrieves relevant passages from the company\'s own data and hands them to the model with the question. The answer is grounded in those passages and the model needs no retraining.',
    'ai', 'ai/rag-agents'),
  t('embedding', 'Embedding', '向量表示（embedding）',
    '將一段文字、圖片或者其他內容變成一串數字（vector），意思相近嘅內容，vector 都相近。語義搜尋同 RAG 靠佢搵「意思似」而唔止「字眼一樣」嘅資料。',
    'A list of numbers (a vector) that represents a piece of text, an image or other content, built so that similar meanings get nearby vectors. Semantic search and RAG use it to find content that means the same thing, not only content that shares words.',
    'ai', 'ai/rag-agents'),
  t('parquet', 'Apache Parquet', 'Parquet 檔案格式',
    'Open source 嘅 columnar file format：同一欄嘅數值放埋一齊再 compression，所以分析 query 只讀用到嘅欄。係 data lake 同 Iceberg 表最常見嘅底層 file。',
    'An open-source columnar file format: values of the same column are stored together and compressed, so an analytical query reads only the columns it uses. It is the most common file underneath data lakes and Iceberg tables.',
    'foundations', 'foundations/storage'),
  t('partition', 'Partition', '分區',
    '將一張大表按某個 column （通常係日期）切成一份份。query 如果有 filter 嗰個 column，engine 就可以完全跳過唔相關嘅 partition，掃少啲 data，平啲快啲。喺 Pub/Sub 或 Kafka 度，partition 係指一條 topic 入面嘅平行分段。',
    'A slice of a large table, cut by one column (usually a date). A query that filters on that column lets the engine skip unrelated partitions entirely, so it scans less and costs less. In Pub/Sub or Kafka, a partition is one of the parallel segments of a topic.',
    'bigquery', 'bigquery/performance-cost'),
  t('token', 'Token', 'Token',
    '語言 model 處理文字嘅單位，大約係一個英文字嘅一部分，或者一個中文字左右。model API 按輸入同輸出嘅 token 數量收費。',
    'The unit a language model reads and writes text in: roughly part of an English word, or about one Chinese character. Model APIs bill by the number of input and output tokens.',
    'ai', 'ai/platform'),
  t('hallucination', 'Hallucination', '幻覺',
    'Model 講得好有信心，但內容其實係錯或者作出嚟。Grounding（例如 RAG）同評估係用嚟減少同量度佢，唔係消滅佢。',
    'A model output that is stated confidently but is wrong or invented. Grounding (for example RAG) and evaluation reduce and measure it; they do not eliminate it.',
    'ai', 'ai/rag-agents'),
  t('fine-tuning', 'Fine-tuning', '微調',
    '用自己嘅例子繼續 training 一個現成 model，改變佢嘅行為或者風格。大部分企業知識問題用 RAG 解決會平啲、快啲，亦易啲更新。',
    'Continuing to train an existing model on your own examples to change its behaviour or style. For most enterprise knowledge problems RAG is cheaper, faster and easier to keep current.',
    'ai', 'ai/platform'),
  t('pii', 'PII (personally identifiable information)', '個人可識別資料',
    '可以直接或者間接認出一個人嘅資料，例如姓名、identity 證號碼、電話、電郵。受私隱法例規管，通常要 masking、encryption 或者限制邊個睇到。',
    'Data that identifies a person directly or indirectly, such as a name, ID number, phone number or email. Privacy law governs it, and it is usually masked, encrypted or restricted to named roles.',
    'foundations', 'foundations/governance'),
  t('stream-processing', 'Streaming (stream processing)', '串流處理',
    'Data 一到就即刻處理，唔等到夜晚先一批過做。用喺幾秒內要有反應嘅場景，例如 fraud 偵測；代價係系統複雜啲、長開住嘅成本高啲。',
    'Processing each event as it arrives instead of waiting for a nightly batch. Used where a response is needed within seconds, such as fraud detection; the price is a more complex system that runs, and bills, all the time.',
    'foundations', 'foundations/pipelines'),
  t('cloud-marketplace', 'Cloud marketplace', '雲端 Marketplace',
    '雲 vendor 嘅軟件商店。客戶經佢買第三方軟件，費用入雲賬單，通常可以計入客戶同雲 vendor 簽嘅 committed spend。',
    'A cloud provider\'s software store. A customer buys third-party software through it, the charge lands on the cloud bill, and it usually counts toward the customer\'s committed spend with that provider.',
    'partners', 'partners/economics'),
];

export const cards: Flashcard[] = [];
