import { readFileSync } from 'node:fs'

function parse(value) {
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))throw new Error('Expected an ISO date')
  const timestamp=Date.parse(value)
  if(!Number.isFinite(timestamp)||new Date(timestamp).toISOString().slice(0,10)!==value)throw new Error('Invalid calendar date')
  return timestamp
}
function analyze({asOf,files}) {
  const now=parse(asOf)
  if(!Array.isArray(files))throw new Error('Expected an array of records')
  if (files.some(row => !Array.isArray(row) || row.length !== 3)) throw Error('Expected file triples')
 const rows=files.map(([label,day,days])=>{
    if(typeof label!=='string'||!label.trim()||!Number.isInteger(days)||days<0||days>36500)throw new Error('Invalid retention record')
    const timestamp=parse(day)+days*86400000
    const date=new Date(timestamp).toISOString().split('T')[0]
    return {label,date,timestamp,due:timestamp<=now}
  }).sort((a,b)=>a.timestamp-b.timestamp||a.label.localeCompare(b.label))
  const nextDate = rows.find(row => !row.due)?.date
 const nextBatch = nextDate ? {date: nextDate, files: rows.filter(row => row.date === nextDate).map(row => row.label)} : null
 return {nextBatch, due:rows.filter(r=>r.due).map(r=>r.label),next:rows.find(r=>!r.due)?.label??null,
          schedule:rows.map(({timestamp,...r})=>r)}
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
