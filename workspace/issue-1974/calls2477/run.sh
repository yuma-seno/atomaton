cd $1
for f in src/entrypoints/machinery/*.test.ts; do
  CALLS_LOG=$2/$(basename $f .test.ts).tsv ATOMATON_GH_CALLS_FILE= timeout 600 bun test ./$f >/dev/null 2>&1
done
