cd /home/runner/work/atomaton/atomaton
W=/tmp/atomaton-workspace
rm -f $W/res.txt
for d in "$@"; do
  n=$(echo $d | tr / -)
  timeout 1500 bun test ./$d >/tmp/t2-$n.log 2>&1
  echo "== $d rc=$?" >>$W/res.txt
  grep -E "^\(fail\)|^ *[0-9]+ (pass|fail|skip)$|^Ran" /tmp/t2-$n.log | sort -u | head -40 >>$W/res.txt
done
echo DONE >>$W/res.txt
