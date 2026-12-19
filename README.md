# CSV line deduplication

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
