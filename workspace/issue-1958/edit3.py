p='src/workflows/actions/wave-fallback.ts'
s=open(p).read()
i=s.index('  /**\n   * Outputs that are a constant either way'); j=s.index('  /** The output that records a fallback',i)
s=s[:i]+s[j:]
s=s.replace('  const fixed = Object.entries(policy.fixed ?? {}).map(([name, value]) => append(name, value));\n','')
s=s.replace('[...repacked, ...fixed].map','repacked.map').replace('...fixed, ...degraded','...degraded')
open(p,'w').write(s)
