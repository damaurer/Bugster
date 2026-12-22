/* ================= BOSS-TASTE: FAKE-IDE ================= */
const BK_CODE=`import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Invoice } from './entities/invoice.entity';
import { LedgerEntry } from './entities/ledger-entry.entity';
import { CurrencyService } from '../currency/currency.service';
import { ReconciliationResult } from './dto/reconciliation-result.dto';

const TOLERANCE_CENTS = 2;
const BATCH_SIZE = 500;

@Injectable()
export class ReconciliationService {
  private readonly logger = new Logger(ReconciliationService.name);

  constructor(
    @InjectRepository(Invoice) private readonly invoices: Repository<Invoice>,
    @InjectRepository(LedgerEntry) private readonly ledger: Repository<LedgerEntry>,
    private readonly currency: CurrencyService,
  ) {}

  /**
   * Gleicht offene Rechnungen mit Buchungen im Hauptbuch ab.
   * Abweichungen unterhalb der Toleranz werden automatisch verbucht.
   */
  async reconcile(from: Date, to: Date): Promise<ReconciliationResult> {
    const result = new ReconciliationResult();
    let offset = 0;

    while (true) {
      const batch = await this.invoices.find({
        where: { issuedAt: Between(from, to), status: 'OPEN' },
        order: { issuedAt: 'ASC' },
        skip: offset,
        take: BATCH_SIZE,
      });
      if (batch.length === 0) break;

      for (const invoice of batch) {
        const entries = await this.ledger.find({ where: { reference: invoice.number } });
        const booked = entries.reduce((sum, e) => sum + this.toCents(e), 0);
        const expected = await this.currency.toBase(invoice.totalCents, invoice.currency);
        const delta = Math.abs(expected - booked);

        if (delta === 0) {
          result.matched.push(invoice.number);
        } else if (delta <= TOLERANCE_CENTS) {
          await this.bookRoundingDifference(invoice, expected - booked);
          result.adjusted.push(invoice.number);
        } else {
          this.logger.warn(\`Abweichung bei \${invoice.number}: \${delta} Cent\`);
          result.mismatched.push({ number: invoice.number, delta });
        }
      }
      offset += BATCH_SIZE;
    }

    this.logger.log(\`Abgleich fertig: \${result.summary()}\`);
    return result;
  }

  private toCents(entry: LedgerEntry): number {
    return entry.side === 'CREDIT' ? -entry.amountCents : entry.amountCents;
  }

  private async bookRoundingDifference(invoice: Invoice, cents: number): Promise<void> {
    await this.ledger.save(this.ledger.create({
      reference: invoice.number,
      account: '6855',
      side: cents > 0 ? 'DEBIT' : 'CREDIT',
      amountCents: Math.abs(cents),
      note: 'Rundungsdifferenz (automatisch)',
    }));
  }
}`;
const BK_TYPE=['        // TODO: Teilzahlungen gesondert behandeln (BILL-2321)','        if (invoice.partial) {','          result.partial.push(invoice.number);','          continue;','        }',''];
const BK_TERM=['$ npm run test -- reconciliation','','> billing-api@4.12.0 test','> jest --runInBand reconciliation',''," PASS  src/billing/reconciliation.service.spec.ts (4.812 s)",'  ReconciliationService','    ✓ matches exact amounts (38 ms)','    ✓ books rounding differences within tolerance (21 ms)','    ✓ reports mismatches above tolerance (17 ms)','    ✓ handles empty batches (5 ms)','','Test Suites: 1 passed, 1 total','Tests:       4 passed, 4 total','Time:        5.204 s','$ '];
const BK_TREE=[['▾ billing-api',0],['▾ src',1],['▸ auth',2],['▾ billing',2],['▸ dto',3],['▸ entities',3],['reconciliation.controller.ts',3],['reconciliation.service.ts',3,1],['reconciliation.service.spec.ts',3],['billing.module.ts',3],['▸ currency',2],['▸ customers',2],['▸ reports',2],['main.ts',2],['▸ test',1],['.env.example',1],['package.json',1],['tsconfig.json',1],['README.md',1]];
const BKW=new Set('import from const let private readonly async await return new while true if else for of break continue export class constructor this Promise number void Date'.split(' '));
function bkLine(l){const re=/(\/\/.*$|^\s*\/?\*.*$)|('[^']*'|`[^`]*`?)|(@\w+)|(\b\d+\b)|([A-Za-z_$]\w*)|(\s+)|(.)/g;let m,o='';
 while((m=re.exec(l))){const s=esc(m[0]);o+=m[1]?`<i class="k-c">${s}</i>`:m[2]?`<i class="k-s">${s}</i>`:m[3]?`<i class="k-d">${s}</i>`:m[4]?`<i class="k-n">${s}</i>`:m[5]?(BKW.has(m[0])?`<i class="k-k">${s}</i>`:/^[A-Z]/.test(m[0])?`<i class="k-t">${s}</i>`:/^\s*\(/.test(l.slice(re.lastIndex))?`<i class="k-f">${s}</i>`:s):s}return o||' '}
let boss=null;
function bossOn(){
 if(boss)return;const wasPlay=run&&run.state==='play';if(wasPlay)showPause();
 const lines=BK_CODE.split('\n'),ins=43;
 const el=document.createElement('div');el.id='bk';
 el.innerHTML=`<div class="bk-top"><span>Datei</span><span>Bearbeiten</span><span>Auswahl</span><span>Ansicht</span><span>Gehe zu</span><span>Ausführen</span><span>Terminal</span><span>Hilfe</span><b>reconciliation.service.ts — billing-api</b></div>
 <div class="bk-main"><div class="bk-act"><i></i><i></i><i></i><i></i></div>
 <div class="bk-side"><div class="bk-h">EXPLORER</div>${BK_TREE.map(([n,d,on])=>`<div class="bk-f ${on?'on':''}" style="padding-left:${8+d*12}px">${esc(n)}</div>`).join('')}</div>
 <div class="bk-ed"><div class="bk-tabs"><span class="on">reconciliation.service.ts</span><span>reconciliation.service.spec.ts</span><span>invoice.entity.ts</span></div>
 <div class="bk-crumb">src › billing › reconciliation.service.ts › ReconciliationService › reconcile</div>
 <div class="bk-code" id="bkc">${lines.map((l,i)=>`<div class="bk-l${i===ins?' cur':''}"><span class="bk-n">${i+1}</span><span class="bk-t"${i===ins?' id="bkt"':''}>${bkLine(l)}</span></div>`).join('')}</div>
 <div class="bk-term"><div class="bk-tt"><span>PROBLEME</span><span>AUSGABE</span><span class="on">TERMINAL</span></div><pre>${BK_TERM.map(esc).join('\n')}<span class="bk-cur"></span></pre></div></div></div>
 <div class="bk-st"><span>⎇ feature/BILL-2318-reconciliation</span><span>↻ 0↓ 1↑</span><span>⊗ 0 ⚠ 0</span><span class="sp"></span><span id="bkpos">Zeile 45, Spalte 5</span><span>Leerzeichen: 2</span><span>UTF-8</span><span>LF</span><span>TypeScript</span></div>`;
 document.body.appendChild(el);
 const code=$('#bkc');code.scrollTop=Math.max(0,(ins-12)*20);
 boss={el,title:document.title,line:0,ch:0,ins,timer:null};document.title='reconciliation.service.ts — billing-api';
 boss.timer=setInterval(()=>{if(!boss||boss.line>=BK_TYPE.length-1)return;const L=BK_TYPE[boss.line];boss.ch++;
  if(boss.ch>L.length){boss.line++;boss.ch=0;boss.ins++;const host=$('#bkt');if(host){host.innerHTML=bkLine(L);host.removeAttribute('id');host.parentNode.classList.remove('cur');const row=document.createElement('div');row.className='bk-l cur';row.innerHTML=`<span class="bk-n"></span><span class="bk-t" id="bkt"></span>`;host.parentNode.after(row);[...code.children].forEach((r,i)=>r.firstChild.textContent=i+1);if(row.offsetTop-code.scrollTop>code.clientHeight-60)code.scrollTop+=20}return}
  const t=$('#bkt');if(t)t.innerHTML=bkLine(L.slice(0,boss.ch))+'<span class="bk-car"></span>';const ps=$('#bkpos');if(ps)ps.textContent=`Zeile ${boss.ins+1}, Spalte ${boss.ch+1}`},RM.matches?400:140);
}
function bossOff(){if(!boss)return;clearInterval(boss.timer);boss.el.remove();document.title=boss.title;boss=null;for(const k in K)K[k]=0}
addEventListener('keydown',e=>{if(e.code==='KeyB'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if(!e.repeat)boss?bossOff():bossOn();e.preventDefault();e.stopImmediatePropagation()}else if(boss){if(e.code==='Escape')bossOff();e.stopImmediatePropagation();e.preventDefault()}},true);
$('#bkbtn').addEventListener('click',bossOn);
let bkPad=[];setInterval(()=>{let gp=[];try{gp=navigator.getGamepads?[...navigator.getGamepads()]:[]}catch(_){}gp.forEach((p,i)=>{const s=!!(p&&p.buttons[8]&&p.buttons[8].pressed);if(s&&!bkPad[i])boss?bossOff():bossOn();bkPad[i]=s})},100);
document.addEventListener('dblclick',e=>{if(boss&&e.target.closest('#bk'))bossOff()});
