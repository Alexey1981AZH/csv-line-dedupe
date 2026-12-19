# csv-line-dedupe

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Alexey1981AZH/csv-line-dedupe/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Alexey1981AZH/csv-line-dedupe/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

A dependency-free Node.js program for UTF-8 tables with one record per line.
It copies the header, then keeps the first occurrence of each distinct data
line in input order. Spaces, quotes and leading zeros are significant.
It accepts LF and CRLF, ignores one trailing empty record and writes LF.
Fields containing embedded line breaks are outside the input format.

Run `node test.mjs` to test the implementation. Run `node main.mjs` to read
`/input/*.in` and write corresponding files under `/output`. Both directories
must already exist. Each file must fit in memory.

## Example

Input

```csv
id,item
01,Tea
02,Milk
01,Tea
```

Output

```csv
id,item
01,Tea
02,Milk
```

## License

MIT
