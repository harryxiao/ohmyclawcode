#bun build ./src/entrypoints/cli.tsx --compile --target=bun-windows-x64 --outfile ./bin/myclaude
#bun build ./src/entrypoints/cli.tsx --compile --target=bun-windows-x64 --outfile ./bin/myclaude
bun build ./src/entrypoints/cli.tsx \
  --compile \
  --minify \
  --bundle \
  --target=bun \
  --outfile ./bin/claudeCode2
