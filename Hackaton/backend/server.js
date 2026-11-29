import { readFileSync } from 'node:fs';
import express from 'express';
import cors from 'cors';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('./database/Bridcare.db');
db.exec(readFileSync('./Database/Schema.sql', 'utf8'));
const count = db.prepare('SELECT COUNT(*) AS n FROM Patients').get().n;
if (count === 0) {
  db.exec(readFileSync('./Database/SeedData.sql', 'utf8'));
  console.log('Seeded database');
}

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false })); // for Twilio later

// ---- Reads for React ----
app.get('/api/patients', (req, res) => {
  res.json(db.prepare('SELECT * FROM Patients').all());
});

app.get('/api/patients/:id/readings', (req, res) => {
  res.json(db.prepare(
    'SELECT * FROM BloodPressureReadings WHERE PatientId = ? ORDER BY ReadingDate DESC'
  ).all(req.params.id));
});

app.get('/api/signals', (req, res) => {
  res.json(db.prepare(
    'SELECT * FROM Signals WHERE IsResolved = 0 ORDER BY CreatedAt DESC'
  ).all());
});

// ---- Shared save logic (app + SMS both use this) ----
function saveReading(patientId, sys, dia, pulse, source) {
  const map = Math.round((sys + 2 * dia) / 3);
  const r = db.prepare(`INSERT INTO BloodPressureReadings
    (PatientId, ReadingDate, Systolic, Diastolic, Pulse, MAP)
    VALUES (?, datetime('now'), ?, ?, ?, ?)`).run(patientId, sys, dia, pulse, map);

  const si = pulse / sys;               // shock index
  const signals = [];
  
  // Hypertension (preeclampsia risk)
  if (sys >= 160 || dia >= 110) signals.push(['Critical', 'RULE_HTN_RED_01']);
  else if (sys >= 140 || dia >= 90) signals.push(['Urgent', 'RULE_HTN_AMBER_02']);
  
  // Shock index (hemorrhage risk)
  if (si >= 1.4) signals.push(['Critical', 'RULE_SI_RED_01']);
  else if (si >= 0.9) signals.push(['Urgent', 'RULE_SI_AMBER_02']);
  
  // Low MAP (poor perfusion)
  if (map < 65) signals.push(['Critical', 'RULE_MAP_RED_01']);
  
  for (const [severity, rule] of signals) {
    db.prepare('INSERT INTO Signals (PatientId, Severity, RuleTriggered) VALUES (?, ?, ?)')
      .run(patientId, severity, rule);
  }
  const severity = signals.some(s => s[0] === 'Critical') ? 'Critical'
                 : signals.length ? 'Urgent' : 'Normal';
    db.prepare('INSERT INTO AuditLogs (PatientId, Action, PerformedBy) VALUES (?, ?, ?)')
    .run(patientId, 'ReadingReceived', source);
  
    return { readingId: Number(r.lastInsertRowid), severity, shockIndex: +si.toFixed(2) };
}

// ---- Internet path ----
app.post('/api/readings', (req, res) => {
  const { patientId, systolic, diastolic, pulse } = req.body;
  if (!patientId || !systolic || !diastolic || !pulse) {
    return res.status(400).json({ error: 'patientId, systolic, diastolic, pulse required' });
  }
  res.json(saveReading(+patientId, +systolic, +diastolic, +pulse, 'app'));
});

// ---- SMS path (Twilio webhook) ----
const digits = s => (s || '').replace(/\D/g, '').slice(-10);

function twiml(res, msg) {
  res.type('text/xml').send(`<Response><Message>${msg}</Message></Response>`);
}

app.post('/sms', (req, res) => {
  const from = digits(req.body.From);
  const body = req.body.Body || '';

  // Find patient by phone (DB has 519-555-0194, Twilio sends +15195550194)
  const patient = db.prepare('SELECT Id, Phone FROM Patients').all()
    .find(p => digits(p.Phone) === from);
  if (!patient) return twiml(res, 'Number not registered. Please contact your care team.');

  // Accepts "BP 120/80 P 72", "120/80 72", etc.
  const m = body.match(/(\d{2,3})\s*\/\s*(\d{2,3})\D+(\d{2,3})/);
  if (!m) return twiml(res, 'Could not read that. Send like: BP 120/80 P 72');

  const [, sys, dia, pulse] = m.map(Number);
  const result = saveReading(patient.Id, sys, dia, pulse, 'sms');

  const reply = result.severity === 'Critical'
    ? 'Reading received. Your care team has been alerted. If you feel unwell, call 911.'
    : 'Reading received. Thank you!';
  twiml(res, reply);
});

app.listen(3000, '0.0.0.0', () => console.log('API on http://localhost:3000'));