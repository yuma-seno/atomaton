const OLD = /^\s*(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|\s)*<svg[\s>:]/i;
const body = " ".repeat(8_000) + "<html>";
for (let i = 0; i < 3; i += 1) {
  const t = performance.now();
  OLD.test(body);
  console.log(`old, 8000 spaces + <html>: ${(performance.now() - t).toFixed(2)}ms`);
}
