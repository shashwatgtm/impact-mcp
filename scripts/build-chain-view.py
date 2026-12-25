"""Generate both self-contained ui:// HTML modules before the TypeScript build.

The local widget-base.html is the shared full audit template as shipped at
638568d9, including the host fixes from docs/WIDGET-V2-STAMP-PATCH-20261224.md.
"""
import base64
import hashlib
import html
import json
import re
from pathlib import Path

repo = Path(__file__).resolve().parents[1]
scripts = repo / 'scripts'
fonts = repo / 'public/assets/fonts'
paper = (repo / 'public/assets/helix-mark.css').read_text() + (scripts / 'widget-paper.css').read_text()
navigation = (scripts / 'widget-navigation.html').read_text().strip()
h = (scripts / 'chain-results-base.html').read_text()
# This is a derived copy of the pinned shared results view. The old resource is kept.
extra='''
 function chain(){const root=$('result'),c=data.chain??{};
  const add=(title,lines)=>{const box=make('section');box.append(make('h2',title));for(const line of lines??[])box.append(make('p',line));root.append(box);return box;};
  const show=(title,text)=>{const item=make('details');item.append(make('summary',title),make('pre',text));root.append(item);};
  if(c.checks){const box=add('Answer card',[c.status==='held'?'Drafts held. Complete the proof card first.':'First drafts. Check each result before using it.']);if(c.checks.length)grid(box,['Asset','Sentence check'],c.checks.map(x=>[x.asset,x.status]));}
  if(c.proof_gaps)add('Proof gaps',c.proof_gaps);
  if(c.status_quo_questions)add('Questions about the current approach',c.status_quo_questions);
  if(c.answer)add('Answer card',[c.answer]);
  if(c.role_questions)add('Confirm the champion',c.role_questions);
  if(c.proof_card){const box=add('Check this first',c.gaps);grid(box,['Proof card field','Your evidence'],c.proof_card);}
  if(c.buyer_lines){const box=add('Message: first draft',c.buyer_lines);}
  if(c.champion_map)show('Champion map: role hypotheses',c.champion_map);
  if(c.alternatives_map)show('Alternatives map: notes to test',c.alternatives_map);
  if(c.proof_plan)add('Proof plan',c.proof_plan);
  if(c.warnings?.length)add('Check the wording',c.warnings);
  if(c.category_question)add('Test the category',[c.category_question]);
  if(c.buyer_test_questions)add('Test with five buyers',c.buyer_test_questions);
  if(c.steps?.length){add('Steps and handoffs',[]);for(const step of c.steps)show(step.tool,typeof step.passed==='string'?step.passed:JSON.stringify(step.passed,null,2));}
  if(c.assets)for(const asset of c.assets)show(asset.name+': first draft',asset.text);
  if(c.checks)for(const check of c.checks){const lines=[...(check.flags??[]),...(check.date_issues??[]),...(check.derived_numbers??[]).map(x=>'Number not on the card: '+x),...(check.missing_view??[]).map(x=>'Missing view sentence: '+x)];if(lines.length)add(check.asset+': review these lines',lines);}
  add('Read before you use this',['The server check preserves the supplied words. Read every factual sentence against its source. It does not establish meaning or independent verification. The full server response is below.']);
  if (typeof c.result_ref !== 'string' || !/^[a-f0-9]{64}$/.test(c.result_ref) || !Array.isArray(c.actions) || !c.actions.length) return;
  const box=add('Continue in chat',[]);
  for (const [index,action] of c.actions.entries()) {
    if (!action) continue;
    let choice;
    let label=action.label;
    let panel=box;
    if (action.kind==='champion' && c.stage==='map') {
      choice='Select champion option 1';
    } else if (action.kind==='alternative' && c.stage==='map' && Array.isArray(c.alternative_choices) && Number.isInteger(action.index) && action.index>=1 && action.index<=c.alternative_choices.length) {
      choice='Select alternative option '+action.index;
    } else if (c.stage==='message' && (action.kind==='sales' || action.kind==='discovery') && action.fields) {
      const sales=action.kind==='sales';
      const destination=sales?'CRAFT Content':'Revenue Enablement';
      const task=sales?'drafting the sales kit':'drafting discovery questions';
      choice='Approve the fields shown for '+task+' in '+destination;
      label='Approve these details';
      panel=make('details');
      panel.append(make('summary',action.label),make('p','Review the details to share with '+destination+'.'));
      for (const [key,value] of Object.entries(action.fields)) {
        panel.append(make('strong',key.replace(/_/g,' ')),make('pre',Array.isArray(value)?value.join('\\n'):String(value)));
      }
      box.append(panel);
    } else continue;
    const prompt=choice+' for Helix result '+c.result_ref+'.';
    const button=make('button',label);button.type='button';
    button.addEventListener('click',()=>{
      if(window.openai?.sendFollowUpMessage)window.openai.sendFollowUpMessage({prompt});
      else if(ready)window.parent.postMessage({jsonrpc:'2.0',id:'chain-message-'+index,method:'ui/message',params:{role:'user',content:[{type:'text',text:prompt}]}},hostOrigin);
      else $('status').textContent='Copy this message into chat. '+prompt;
    });
    panel.append(button);
  }
 }
'''
h=h.replace(' function render(view)',extra+' function render(view)')
h=h.replace("'content_repurposer'].includes(view.tool)","'content_repurposer','customer_result_to_content','impact_build_segment_message'].includes(view.tool)")
h=h.replace('content_repurposer:content})','content_repurposer:content,customer_result_to_content:chain,impact_build_segment_message:chain})')

# A ui:// frame has no site-relative font path. Supply the repo WOFF2 bytes
# directly to the font API without opening the CSP to URLs or any host.
faces = []
for family, name, weight in [('Fraunces', 'fraunces', '300 900'),
                             ('Instrument Sans', 'instrumentsans', '400 700')]:
    data = (fonts / f'chain-{name}-normal-latin.woff2').read_bytes()
    faces.append([family, weight, base64.b64encode(data).decode()])

font_script = """
if (document.fonts && typeof FontFace === "function") {
  for (const [family, weight, encoded] of %s) {
    const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    document.fonts.add(new FontFace(family, bytes, {weight, display: "swap"}));
  }
}
""" % json.dumps(faces)

notices = '\n\n'.join((fonts / f'chain-{name}-OFL.txt').read_text()
                      for name in ['Fraunces', 'InstrumentSans'])


def digest(code):
    value = base64.b64encode(hashlib.sha256(code.encode()).digest()).decode()
    return f"'sha256-{value}'"


def generate(template, module, constant):
    page = template.replace('{{navigation}}', navigation)
    page = page.replace('{{paper}}', paper).replace('{{notices}}', html.escape(notices, quote=False))
    page = page.replace('</body>', f'<script>{font_script}</script></body>')
    scripts = re.findall(r'<script>(.*?)</script>', page, re.S)
    page = page.replace('{{scripts}}', ' '.join(map(digest, scripts))).replace('{{style}}', digest(paper))
    output = '// Generated by scripts/build-chain-view.py. Do not edit.\n'
    output += f'export const {constant} = {json.dumps(page, ensure_ascii=False)};\n'
    (repo / 'src' / module).write_text(output)


generate(h, 'chain-results-html.ts', 'CHAIN_RESULTS_HTML')
generate((scripts / 'widget-base.html').read_text().rstrip(), 'widget-document.ts', 'WIDGET_HTML')
