: > /tmp/atomaton-workspace/r2/m.log
for f in src/entrypoints/machinery/*.test.ts src/entrypoints/machinery/lib/*.test.ts src/entrypoints/machinery/lib/*/*.test.ts src/domain src/shared src/workflows tests/contract src/entrypoints/local; do
  [ -e "$f" ] || continue
  echo "=== $f" >> /tmp/atomaton-workspace/r2/m.log
  timeout 250 bun test ./$f >> /tmp/atomaton-workspace/r2/m.log 2>&1 </dev/null
  echo "exit $?" >> /tmp/atomaton-workspace/r2/m.log
done
echo DONE >> /tmp/atomaton-workspace/r2/m.log
