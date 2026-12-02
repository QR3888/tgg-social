const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const F = n => 'file://' + path.resolve(`node_modules/@fontsource/poppins/files/poppins-latin-${n}-normal.woff2`);
const LOGO = 'file://' + path.resolve('ref/logo.png');
const fonts = [400,500,600,700,800].map(w => `@font-face{font-family:P;font-weight:${w};src:url(${F(w)})}`).join('');

function page({ light=false, sub, label, body, cta, site }) {
  const bg = light ? '#f4f6fa' : 'linear-gradient(180deg,#0f1f47 0%,#0d1b3c 100%)';
  const grid = light ? 'rgba(13,27,60,.05)' : 'rgba(255,255,255,.035)';
  return `<!doctype html><html><head><style>${fonts}
  *{margin:0;padding:0;box-sizing:border-box}
  body{width:1080px;height:1080px;font-family:P;overflow:hidden;background:${bg};color:${light?'#0d1b3c':'#fff'};position:relative}
  .grid{position:absolute;inset:0;background-image:linear-gradient(${grid} 1px,transparent 1px),linear-gradient(90deg,${grid} 1px,transparent 1px);background-size:54px 54px}
  .wrap{position:absolute;inset:0;padding:64px 86px}
  .top{display:flex;justify-content:space-between;align-items:center;height:122px}
  .top img{height:92px}
  .badge{background:#ff8413;border-radius:14px;width:518px;height:122px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 10px 30px rgba(255,132,19,.25)}
  .badge b{font-weight:800;font-size:58px;color:#fff;line-height:1}
  .badge span{font-weight:700;font-size:17px;letter-spacing:4px;color:#0d1b3c;margin-top:10px}
  .label{margin-top:58px;color:#ff8413;font-weight:700;font-size:22px;letter-spacing:5px}
  h1{font-weight:700;font-size:52px;line-height:1.18;margin-top:16px}
  h1 em{font-style:normal;color:#ff8413}
  .opts{margin-top:34px;display:flex;flex-direction:column;gap:16px}
  .opt{display:flex;align-items:center;height:76px;border:1.5px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:12px;padding:0 20px;font-size:28px;font-weight:500}
  .opt i{font-style:normal;width:52px;height:52px;border-radius:8px;background:rgba(255,132,19,.14);color:#ff8413;font-weight:700;font-size:21px;display:flex;align-items:center;justify-content:center;margin-right:26px}
  .ans{font-weight:700;font-size:62px;margin-top:16px;line-height:1.15}
  .ans em{font-style:normal;color:#ff8413}
  .txt{font-size:30px;line-height:1.55;margin-top:30px;color:${light?'#24314f':'rgba(255,255,255,.92)'}}
  .src{font-size:17px;margin-top:22px;color:${light?'#8a909a':'rgba(255,255,255,.55)'}}
  .tipH{font-weight:800;font-size:80px;line-height:1.08;margin-top:22px}
  .tipH em{font-style:normal;color:#ff8413}
  .big{font-weight:800;font-size:250px;line-height:1;margin-top:28px;letter-spacing:-6px}
  .statH{font-weight:700;font-size:46px;line-height:1.18;margin-top:26px}
  .foot{position:absolute;left:86px;right:86px;bottom:64px;height:94px;border-top:1.5px solid ${light?'rgba(13,27,60,.12)':'rgba(255,255,255,.12)'};display:flex;justify-content:space-between;align-items:flex-end}
  .foot b{color:#ff8413;font-weight:700;font-size:31px}
  .foot span{color:#9aa0aa;font-weight:700;font-size:31px}
  #content{position:absolute;left:86px;right:86px;top:186px}
  </style></head><body><div class="grid"></div><div class="wrap">
  <div class="top"><img src="${LOGO}"><div class="badge"><b>SHRM-CP &amp; SCP</b><span>${sub}</span></div></div>
  </div><div id="content"><div class="label">${label}</div>${body}</div>
  <div class="foot" id="foot"><b>${site||"shrm.thegreygym.com"}</b><span>${cta}</span></div></body></html>`;
}

const PHOTO='file://'+path.resolve('mock/photo_sq.jpg');
const s1 = `<!doctype html><html><head><style>${fonts}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;font-family:P;overflow:hidden;position:relative;color:#fff;background:#0d1b3c}
.ph{position:absolute;inset:0;background:url(${PHOTO}) center/cover}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,27,60,.85) 0%,rgba(13,27,60,.35) 22%,rgba(13,27,60,0) 34%,rgba(13,27,60,0) 42%,rgba(13,27,60,.85) 66%,#0d1b3c 100%)}
.top{position:absolute;left:86px;right:86px;top:64px;display:flex;justify-content:space-between;align-items:center;height:122px}
.top img{height:92px}
.badge{background:#ff8413;border-radius:14px;width:518px;height:122px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.badge b{font-weight:800;font-size:58px;line-height:1}.badge span{font-weight:700;font-size:17px;letter-spacing:4px;color:#0d1b3c;margin-top:10px}
.txt{position:absolute;left:86px;right:86px;bottom:190px}
.lab{color:#ff8413;font-weight:700;font-size:24px;letter-spacing:5px}
h1{font-weight:800;font-size:84px;line-height:1.05;margin-top:14px;text-shadow:0 4px 24px rgba(0,0,0,.35)}
h1 em{font-style:normal;color:#ff8413}
.foot{position:absolute;left:86px;right:86px;bottom:64px;height:94px;border-top:1.5px solid rgba(255,255,255,.2);display:flex;justify-content:space-between;align-items:flex-end}
.foot b{color:#ff8413;font-weight:700;font-size:31px}.foot span{color:#fff;font-weight:700;font-size:31px}
</style></head><body><div class="ph"></div><div class="shade"></div>
<div class="top"><img src="${LOGO}"><div class="badge"><b>SHRM-CP &amp; SCP</b><span>EXAM PREP</span></div></div>
<div class="txt"><div class="lab">QUESTION OF THE DAY</div><h1>Can she <em>ban</em><br>pay talk?</h1></div>
<div class="foot"><b>thegreygym.com</b><span>Swipe for the question ➡️</span></div></body></html>`;
const q = (h, o) => `<h1>${h}</h1><div class="opts">${o.map((t,i)=>`<div class="opt"><i>${'ABCD'[i]}</i>${t}</div>`).join('')}</div>`;
const a = (letter, head, txt, src) => `<div class="ans"><em>${letter}.</em> ${head}</div><div class="txt">${txt}</div><div class="src">Source: ${src}</div>`;
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
  const pages = {
    s1: s1,
    s2: page({ sub:'EXAM PREP', label:'QUESTION OF THE DAY', cta:'Comment your answer', site:'thegreygym.com',
      body: q('A <em>non-union</em> employer bans staff from discussing pay. Under the NLRA, the rule is:',
        ['Lawful, since there\'s no union','Unlawful: pay talk is protected','Lawful if it\'s in the handbook','Lawful for remote staff only']) }),
    s3: page({ sub:'EXAM PREP', label:'ANSWER', cta:'Save this', site:'thegreygym.com',
      body: a('B','Unlawful.','Section 7 of the NLRA protects most private-sector employees\' right to discuss pay with coworkers, union or not. Supervisors and managers aren\'t covered.<br><br><b style="color:#ff8413">Exam tip:</b> "No union" doesn\'t mean "no NLRA". Watch for that trap.','NLRB, Your Rights to Discuss Wages') }),
  };
  for (let [k,h] of Object.entries(pages)) {
    if (k!=='s1') h=h.replace('<div class="grid"></div>', `<div style="position:absolute;inset:-40px;background:url(${PHOTO}) center/cover;filter:blur(8px)"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,27,60,.78),rgba(13,27,60,.88))"></div><div class="grid"></div>`);
    fs.writeFileSync('mock/tmp.html', h); await p.goto('file://'+path.resolve('mock/tmp.html')); await p.evaluate(()=>document.fonts.ready);
    await p.screenshot({ path: `mock/${k}.jpg`, type:'jpeg', quality:92 });
  }
  await b.close();
})();
