const OLD = /^\s*(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|\s)*<svg[\s>:]/i;
for (const n of [100, 500, 1000, 2000, 4000, 8000]) {
  const body = " ".repeat(n) + "<html>";
  const t = performance.now();
  OLD.test(body);
  console.log(`spaces=${n} old=${(performance.now() - t).toFixed(2)}ms`);
}
