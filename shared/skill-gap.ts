const aliases: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
  'node.js': 'nodejs',
  'react.js': 'react',
  reactjs: 'react',
  postgres: 'postgresql',
  springboot: 'spring boot',
};

function parseSkills(input: string) {
  const skills = new Map<string, string>();
  for (const value of input.split(/[,;\n]+/)) {
    const label = value.trim().replace(/\s+/g, ' ');
    if (!label) continue;
    const normalized = label.normalize('NFKC').toLowerCase();
    const key = Object.hasOwn(aliases, normalized) ? aliases[normalized] : normalized;
    if (!skills.has(key)) skills.set(key, label);
  }
  return skills;
}

export function compareSkills(required: string, owned: string) {
  const requirements = parseSkills(required);
  const available = parseSkills(owned);
  const matched: string[] = [];
  const missing: string[] = [];
  for (const [key, label] of requirements) {
    (available.has(key) ? matched : missing).push(label);
  }
  return {
    matched,
    missing,
    total: requirements.size,
    percent: requirements.size ? Math.round((matched.length / requirements.size) * 100) : null,
  };
}
