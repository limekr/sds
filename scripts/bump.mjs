// 앱 버전의 빌드 번호를 1 올리고 날짜를 오늘(한국 시간)로 바꾼다. 수정을 반영(커밋)하기 직전에 `node scripts/bump.mjs`로 실행.
// 기능을 크게 바꿀 때는 `node scripts/bump.mjs major` (주 번호 +1) 또는 `minor` (부 번호 +1). 빌드 번호는 계속 올라간다.
import { readFileSync, writeFileSync } from 'node:fs'

const vFile = new URL('../version.json', import.meta.url)
const hFile = new URL('../index.html', import.meta.url)
const cur = JSON.parse(readFileSync(vFile, 'utf8'))
let [major, minor, build] = cur.version.split('.').map(Number)
const kind = process.argv[2]
if (kind === 'major') { major += 1; minor = 0 } else if (kind === 'minor') { minor += 1 }
build += 1
const version = `${major}.${minor}.${build}`
const date = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10)
writeFileSync(vFile, JSON.stringify({ version, date }) + '\n')
let html = readFileSync(hFile, 'utf8')
const before = html
html = html.replace(/const APP_VERSION = "[^"]*";/, `const APP_VERSION = "${version}";`)
           .replace(/const APP_DATE = "[^"]*";/, `const APP_DATE = "${date}";`)
if (html === before) throw new Error('index.html에서 APP_VERSION/APP_DATE를 찾지 못했습니다')
writeFileSync(hFile, html)
console.log(`app version -> v${version} (${date})`)
