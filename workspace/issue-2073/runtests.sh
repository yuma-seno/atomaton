cd /home/runner/work/atomaton/atomaton
rm -f /tmp/res.txt
for d in src/domain src/shared src/adapters src/workflows tests/contract src/entrypoints/tools/lib src/entrypoints/tools/hooks src/entrypoints/tools/mcp tests/e2e src/entrypoints/local src/entrypoints/machinery; do
  timeout 900 bun test ./$d >/tmp/t-$(echo $d | tr / -).log 2>&1
  echo "== $d rc=$?" >>/tmp/res.txt
  grep -E "^\(fail\)|^ *[0-9]+ (pass|fail|skip)$|^Ran" /tmp/t-$(echo $d | tr / -).log | tail -10 >>/tmp/res.txt
done
echo DONE >>/tmp/res.txt
