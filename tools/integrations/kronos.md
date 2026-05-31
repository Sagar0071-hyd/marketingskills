# Kronos

Open-source foundation model for financial candlestick (K-line) prediction, trained on data from 45+ global exchanges.

**GitHub**: https://github.com/shiyu-coder/Kronos  
**Models**: https://huggingface.co/NeoQuasar

## Capabilities

| Integration | Available | Notes |
|-------------|-----------|-------|
| API | - | Local model — no REST API |
| MCP | - | Not available |
| CLI | - | Python library only |
| SDK | ✓ | Python package (PyTorch-based) |

## What It Does

Kronos is a decoder-only transformer trained on OHLCV (open, high, low, close, volume) financial K-line data. It predicts future candlestick patterns for any time horizon. Useful for:

- **Market timing** — predict price direction for campaign spend decisions
- **Budget forecasting** — model financial trends before planning ad spend
- **Competitive intelligence** — track market movements of publicly traded competitors
- **RevOps modeling** — forecast revenue patterns tied to market conditions

## Installation

Requires Python 3.10+ and PyTorch.

```bash
git clone https://github.com/shiyu-coder/Kronos.git
cd Kronos
pip install -r requirements.txt
```

## Authentication

None required — weights are downloaded automatically from Hugging Face on first use.

## Available Models

| Model | Size | Use Case |
|-------|------|----------|
| `NeoQuasar/Kronos-small` | Lightweight | Fast inference, single predictions |
| `NeoQuasar/Kronos-Tokenizer-base` | Base tokenizer | Required for all model sizes |

## Common Agent Operations

### Load model and tokenizer

```python
from model import Kronos, KronosTokenizer, KronosPredictor

tokenizer = KronosTokenizer.from_pretrained("NeoQuasar/Kronos-Tokenizer-base")
model = Kronos.from_pretrained("NeoQuasar/Kronos-small")
predictor = KronosPredictor(model, tokenizer, max_context=512)
```

### Single-asset prediction

```python
import pandas as pd

df = pd.read_csv("./data/stock_5min.csv")
df['timestamps'] = pd.to_datetime(df['timestamps'])

lookback = 400
pred_len = 120  # predict next 120 candles

x_df = df.loc[:lookback-1, ['open', 'high', 'low', 'close', 'volume', 'amount']]
x_timestamp = df.loc[:lookback-1, 'timestamps']
y_timestamp = df.loc[lookback:lookback+pred_len-1, 'timestamps']

pred_df = predictor.predict(
    df=x_df,
    x_timestamp=x_timestamp,
    y_timestamp=y_timestamp,
    pred_len=pred_len,
    T=1.0,      # temperature
    top_p=0.9,  # nucleus sampling
    sample_count=1
)

print(pred_df.head())
```

### Batch prediction (multiple assets)

```python
pred_df_list = predictor.predict_batch(
    df_list=[df1, df2, df3],
    x_timestamp_list=[x_ts1, x_ts2, x_ts3],
    y_timestamp_list=[y_ts1, y_ts2, y_ts3],
    pred_len=120,
    T=1.0,
    top_p=0.9,
    sample_count=1,
    verbose=True
)
```

### Prediction without volume data

If your data source doesn't provide volume/amount columns:

```python
x_df = df.loc[:lookback-1, ['open', 'high', 'low', 'close']]

pred_df = predictor.predict(
    df=x_df,
    x_timestamp=x_timestamp,
    y_timestamp=y_timestamp,
    pred_len=pred_len,
    wo_vol=True  # volume-free mode
)
```

## Input Data Format

Kronos expects a pandas DataFrame with these columns:

| Column | Required | Description |
|--------|----------|-------------|
| `open` | Yes | Opening price |
| `high` | Yes | High price |
| `low` | Yes | Low price |
| `close` | Yes | Closing price |
| `volume` | No | Trading volume |
| `amount` | No | Trading amount (value) |
| `timestamps` | Yes (separate) | DateTime index |

Supports any time resolution: 1-min, 5-min, daily, weekly, etc.

## Output

Returns a DataFrame with predicted OHLCV values for the requested `pred_len` periods.

## Finetuning

Fine-tune on your own market data using Qlib:

```bash
pip install pyqlib

# Edit finetune/config.py with your data paths, then:
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
python finetune/qlib_test.py --device cuda:0
```

## Notes

- CPU inference works but is slow; GPU strongly recommended for batch use
- Models are downloaded to `~/.cache/huggingface/` on first use (~500MB for small model)
- `max_context=512` limits lookback to 512 candles; increase for longer historical windows (requires more memory)
