const fs = require('fs');
const rows = JSON.parse(fs.readFileSync('dataset.json', 'utf8'));
const cols = ['id','level','name','summary','capabilities','human_control','financial_authority','tool_authority','risk_profile','example_systems','recommended_controls','evaluation_questions'];
function cell(v){
  if (Array.isArray(v)) v = v.join(' | ');
  v = String(v ?? '');
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}
const csv = [cols.join(','), ...rows.map(r => cols.map(c => cell(r[c])).join(','))].join('\n') + '\n';
fs.writeFileSync('dataset.csv', csv);
console.log(`Wrote ${rows.length} rows to dataset.csv`);
