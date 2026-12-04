#!/usr/bin/env node
// Deterministic public milestones validator. No dependencies.
import { readFileSync } from 'node:fs';

const file = process.argv[2] || 'site/milestones.json';
const ALLOWED_KINDS = new Set(['conceptual', 'review', 'experiment', 'correction']);
const ALLOWED_EVIDENCE = new Set(['conceptual', 'simulation', 'empirical']);
const ALLOWED_STATUS = new Set(['complete', 'superseded', 'planned', 'in_progress']);
const REQUIRED_TOP = ['schema_version', 'project', 'status', 'last_updated', 'mission', 'lenses', 'milestones', 'open_questions'];

let d;
try { d = JSON.parse(readFileSync(file, 'utf8')); }
catch (e) { console.error('INVALID JSON: ' + e.message); process.exit(1); }

const errors = [];
const check = (ok, msg) => { if (!ok) errors.push(msg); };

for (const k of REQUIRED_TOP) check(k in d, 'missing top-level key: ' + k);
check(Number.isInteger(d.schema_version) && d.schema_version >= 1, 'schema_version must be integer >= 1');
check(d.status === 'snapshot' || d.status === 'live', 'status must be snapshot or live');
check(/^\d{4}-\d{2}-\d{2}T/.test(d.last_updated || ''), 'last_updated must be ISO 8601 timestamp');
check(Array.isArray(d.lenses) && d.lenses.length > 0, 'lenses must be a non-empty array');
check(Array.isArray(d.milestones) && d.milestones.length > 0, 'milestones must be a non-empty array');

for (const l of d.lenses || []) {
  check(typeof l.id === 'string' && l.id, 'each lens needs an id');
  check(typeof l.name === 'string' && l.name, 'each lens needs a name');
}

const seenVersions = new Set();
for (const m of d.milestones || []) {
  check(typeof m.version === 'string' && /^v\d+\.\d+$/.test(m.version), 'milestone version must match v<major>.<minor>: ' + JSON.stringify(m.version));
  check(!seenVersions.has(m.version), 'duplicate version: ' + m.version);
  seenVersions.add(m.version);
  check(typeof m.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(m.date || ''), 'milestone date must be YYYY-MM-DD: ' + m.version);
  check(typeof m.title === 'string' && m.title, 'milestone needs a title: ' + m.version);
  check(typeof m.summary === 'string' && m.summary, 'milestone needs a summary: ' + m.version);
  check(ALLOWED_KINDS.has(m.kind), 'bad kind: ' + m.version + ' -> ' + m.kind);
  check(ALLOWED_EVIDENCE.has(m.evidence_level), 'bad evidence_level: ' + m.version + ' -> ' + m.evidence_level);
  check(ALLOWED_STATUS.has(m.status), 'bad status: ' + m.version + ' -> ' + m.status);
}

// Guard against accidental private content leaking into public schema
// Guard against accidental private content leaking (specific patterns, not explanatory words):
// numeric internal task/event ids, Discord channel links, Drive file/folder links.
const privatePatterns = [/\b\d{13,}\b/, /discord\.com\/channels\//, /drive\.google\.com\/(file|open)\//];
const probeTarget = JSON.stringify(d);
const leaked = privatePatterns.find(re => re.test(probeTarget));
check(!leaked, 'private reference pattern detected in public JSON: ' + leaked);

if (errors.length) {
  console.error('VALIDATION FAILED (' + errors.length + '):');
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log('OK: ' + d.milestones.length + ' milestone(s), ' + d.lenses.length + ' lens(es), schema v' + d.schema_version + ' validated.');
