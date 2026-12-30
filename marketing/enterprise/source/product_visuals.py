"""Original, illustrative NetEnroll software interfaces used in the marketing site."""
from html import escape

def pill(label, kind='neutral'):
    return f'<span class="pv-pill pv-pill-{kind}">{label}</span>'
def button(label, kind='secondary'):
    return f'<span class="pv-button pv-button-{kind}">{label}</span>'
def icon(kind):
    return f'<i class="pv-icon pv-icon-{kind}"></i>'
def frame(section, active, body, mode='standard', role='Agency owner'):
    nav=[('overview','Overview'),('headset','Sales Desk'),('phone','Connect'),('person','Customers'),('quote','Quote & Apply'),('coach','Ready'),('chart','Results'),('network','Network')]
    nav_html=''.join(f'<div class="pv-nav{" pv-selected" if label==active else ""}">{icon(key)}<span>{label}</span></div>' for key,label in nav)
    return f'''<div class="pv-app pv-{mode}" aria-hidden="true">
      <div class="pv-chrome"><div class="pv-brand">net<span>Enroll</span></div><div class="pv-workspace"><span class="pv-workspace-mark">N</span> Agency workspace <b>⌄</b></div><div class="pv-chrome-actions"><span class="pv-chrome-search">{icon('search')}<span>Search</span></span>{icon('bell')}<span class="pv-avatar">AM</span></div></div>
      <aside class="pv-sidebar"><span class="pv-side-label">WORKSPACE</span><div class="pv-menu">{nav_html}</div><div class="pv-sidefoot">{icon('settings')}<span>Settings</span><b>⌄</b></div><div class="pv-role">{role}</div></aside>
      <div class="pv-main"><div class="pv-breadcrumb"><span>{active}</span><i>›</i><b>{section}</b><span class="pv-sample">DEMO WORKSPACE</span></div>{body}</div>
    </div>'''

def head(title, description='', action=''):
    return f'<div class="pv-heading"><div><h3>{title}</h3>{f"<p>{description}</p>" if description else ""}</div><div class="pv-heading-actions">{action}</div></div>'
def table(headers, rows, cls=''):
    return '<table class="pv-table '+cls+'"><thead><tr>'+''.join(f'<th>{h}</th>' for h in headers)+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{cell}</td>' for cell in row)+'</tr>' for row in rows)+'</tbody></table>'
def value(label, number, trend, note, accent=False):
    return f'<div class="pv-value{" pv-value-accent" if accent else ""}"><span>{label}</span><strong>{number}</strong><div><b>{trend}</b><small>{note}</small></div></div>'
def section_title(title, meta=''):
    return f'<div class="pv-section-title"><strong>{title}</strong><span>{meta}</span></div>'

def report(mode='standard'):
    current=[3,5,4,6,6,6,5,8,7,9,9,7,10,11]
    previous=[3,4,4,5,4,6,4,6,6,7,6,7,8,8]
    bars=''.join(f'<div class="pv-bar-group"><i class="pv-bar-before" style="--h:{p/12*100:.2f}%"></i><i class="pv-bar-now" style="--h:{c/12*100:.2f}%"></i></div>' for c,p in zip(current,previous))
    funnel=''.join(f'<div class="pv-funnel-item"><div><span>{label}</span><b>{val}</b></div><div class="pv-funnel-track"><i style="--w:{w}%"></i></div></div>' for label,val,w in [('Offered calls','960',100),('Answered','640',66.67),('Quoted','224',23.33),('Submitted','96',10)])
    rows=[('<span class="pv-campaign-dot"></span><b>CTV · Final Expense</b>','300','48','16.0%','$190'),('<span class="pv-campaign-dot pv-dot-lilac"></span><b>Inbound · Final Expense</b>','200','30','15.0%','$216'),('<span class="pv-campaign-dot pv-dot-gold"></span><b>Spanish · Final Expense</b>','140','18','12.9%','$253')]
    body=f'''<div class="pv-body pv-report-body">
      {head('Sales performance','Agency-wide · All producers',button('Dec 1 – 28, 2026 ⌄')+button('Export','primary'))}
      <div class="pv-report-tabs"><b>Overview</b><span>Campaigns</span><span>Producers</span><span>Publishers</span></div>
      <div class="pv-scoreband">
      {value('Applications submitted','96','+23.1%','vs previous period')}
      {value('Cost per application','$210','−16.7%','vs previous period',True)}
      {value('Answered → submitted','15.0%','+2.0 pts','vs previous period')}
      </div>
      <div class="pv-report-grid"><div class="pv-chart-panel"><div class="pv-chart-title"><div><h4>Application trend</h4><p>Submitted business by two-day period</p></div><span class="pv-chart-legend"><i></i> Current <i></i> Previous</span></div>
      <div class="pv-chart"><div class="pv-y-axis"><span>12</span><span>8</span><span>4</span><span>0</span></div><div class="pv-chart-area"><div class="pv-bars">{bars}</div></div></div><div class="pv-x-axis"><span>Dec 1</span><span>Dec 7</span><span>Dec 14</span><span>Dec 21</span><span>Dec 28</span></div></div>
      <div class="pv-funnel-panel"><h4>Conversion</h4><p>Call to application</p>{funnel}<div class="pv-funnel-total"><strong>15.0%</strong><span>answered to app</span></div></div></div>
      <div class="pv-report-table">{section_title('Campaign economics','View all campaigns')}{table(['Campaign','Answered','Apps','Close','Cost / app'],rows,'pv-economics')}<div class="pv-table-footer"><span>3 campaigns · 640 answered calls</span><b>Acquisition spend &nbsp; $20,160</b></div></div>
    </div>'''
    return frame('Overview','Results',body,mode)

def script():
    body=f'''<div class="pv-body pv-sales-body">
      {head('Live sales session','Inbound · CTV Final Expense',pill('Connected · 03:42','active'))}
      <div class="pv-callbar"><div class="pv-person"><span class="pv-person-avatar">JD</span><div><b>Jamie Davis</b><small>Returning prospect · TN · Final expense</small></div></div><div class="pv-call-timer"><i></i>03:42</div><div class="pv-call-actions">{button('Mute')}{button('Hold')}{button('Keypad')}{button('End call','danger')}</div></div>
      <div class="pv-stepper"><span class="pv-step-done">✓ &nbsp; Greeting</span><span class="pv-step-done">✓ &nbsp; Discovery</span><b>Health &amp; eligibility</b><span>Quote</span><span>Application</span></div>
      <div class="pv-sales-columns">
        <section class="pv-flow-pane">{section_title('Sales playbook','Step 3 of 5')}<div class="pv-pane-inset"><div class="pv-small-heading">Confirm health history</div><p class="pv-script-question">“Before I look at options, are you currently taking any prescription medications?”</p><div class="pv-field"><label>Current medications</label><div>Lisinopril <span>✓</span></div></div><div class="pv-fields-two"><div class="pv-field"><label>Tobacco use</label><div>Non-tobacco <span>⌄</span></div></div><div class="pv-field"><label>Coverage goal</label><div>$10,000 <span>⌄</span></div></div></div><div class="pv-nextbar"><span>Progress saved</span>{button('Continue to quote','primary')}</div></div>
        <div class="pv-assist"><div class="pv-assist-icon">↳</div><div><strong>Live assist · Confirm details</strong><p>Medication mentioned: lisinopril. Confirm dosage and reason before checking eligibility.</p></div></div></section>
        <section class="pv-customer-pane">{section_title('Customer record','View profile')}<div class="pv-customer-info"><div class="pv-field-pair"><span>Date of birth</span><b>Dec 12, 1956</b></div><div class="pv-field-pair"><span>State</span><b>Tennessee</b></div><div class="pv-field-pair"><span>Budget</span><b>$50–$75 / mo</b></div><div class="pv-field-pair"><span>Beneficiary</span><b>Daughter</b></div></div><div class="pv-mini-tabs"><b>Activity</b><span>Notes</span></div><div class="pv-activity"><i></i><div><b>Call connected</b><small>Today · 10:22 AM</small></div></div><div class="pv-activity"><i></i><div><b>Coverage goal saved</b><small>Today · 10:24 AM</small></div></div><div class="pv-activity"><i></i><div><b>Prior callback completed</b><small>Dec 18 · 2:14 PM</small></div></div></section>
      </div>
    </div>'''
    return frame('Live call','Sales Desk',body,role='Producer')

def quotes():
    rows=[('<div class="pv-plan-name"><span>A</span><div><b>Sample Plan A</b><small>Level benefit</small></div></div>','<strong>$52.00</strong>','<b>$10,000</b>',pill('Review details','neutral'),'<span class="pv-selected-radio"></span>'),('<div class="pv-plan-name"><span>B</span><div><b>Sample Plan B</b><small>Level benefit</small></div></div>','<strong>$57.00</strong>','<b>$10,000</b>',pill('Review details','neutral'),'<span class="pv-radio"></span>'),('<div class="pv-plan-name"><span>C</span><div><b>Sample Plan C</b><small>Graded benefit</small></div></div>','<strong>$61.00</strong>','<b>$10,000</b>',pill('Review required','gold'),'<span class="pv-radio"></span>')]
    body=f'''<div class="pv-body pv-quote-body">{head('Compare coverage','Jamie Davis · Final expense',button('Save quote'))}
      <div class="pv-quote-strip"><div><span>Applicant</span><b>Age 70 · Tennessee</b></div><div><span>Tobacco</span><b>Non-tobacco</b></div><div><span>Coverage</span><b>$10,000</b></div><div><span>Budget</span><b>$50–$75/mo</b></div></div>
      <div class="pv-stepper pv-quote-steps"><span class="pv-step-done">✓ Applicant</span><span class="pv-step-done">✓ Health review</span><b>Plan comparison</b><span>Application</span></div>
      <div class="pv-quote-layout"><section class="pv-plan-list">{section_title('Coverage options','3 illustrative plans')}<div class="pv-filter-row">{button('Benefit type: All ⌄')}{button('Sort: Premium ⌄')}</div>{table(['Plan','Monthly','Benefit','Review',''],rows,'pv-plan-table')}<div class="pv-table-footer">Estimates only. Subject to carrier underwriting and final rates.</div></section>
      <section class="pv-quote-selection"><span class="pv-selection-label">Selected illustration</span><h4>Sample Plan A</h4><div class="pv-premium"><b>$52</b><span> / month</span></div><div class="pv-quote-divider"></div><div class="pv-field-pair"><span>Benefit amount</span><b>$10,000</b></div><div class="pv-field-pair"><span>Benefit type</span><b>Level</b></div><div class="pv-field-pair"><span>Payment</span><b>Monthly</b></div><div class="pv-quote-note">Review carrier-specific eligibility and confirm details before submission.</div>{button('Continue to application','primary')}</section></div>
    </div>'''
    return frame('Quote comparison','Quote & Apply',body,role='Producer')

def coach():
    waves=[10,24,14,31,46,25,54,22,38,14,56,72,42,28,17,37,57,33,18,28,64,80,40,22,34,17,30,26,54,42,18,33,24,10]
    wave=''.join(f'<i style="--h:{x}%"></i>' for x in waves)
    body=f'''<div class="pv-body pv-coach-body">
      {head('Coaching session','Discovery &amp; needs analysis',pill('Session in progress','active'))}
      <div class="pv-coach-columns"><div class="pv-coach-left">
        <div class="pv-video"><div class="pv-video-fallback"><span>M</span></div><div class="pv-video-photo"></div><div class="pv-video-top"><span><i></i> LIVE COACHING</span><b>05:24</b></div><div class="pv-video-name"><strong>Morgan</strong><small>Virtual sales coach</small></div><div class="pv-video-controls"><span>Mic</span><span>Camera</span><span class="pv-video-end">End</span></div></div>
        <div class="pv-evidence">{section_title('Call evidence','Dec 27 · 12:48')}<div class="pv-audio"><span class="pv-play">▶</span><div class="pv-wave">{wave}</div><span>02:16</span></div><div class="pv-transcript"><span>PROSPECT · 02:16</span><p>“I don't want my family to have to pay for everything.”</p></div></div>
      </div><div class="pv-coach-right"><section class="pv-coach-eval"><div class="pv-score-top"><div><span>Call quality</span><strong>78<small>/100</small></strong></div><div class="pv-grade">B−</div></div><div class="pv-skill"><span>Opening</span><b>92</b><i style="--w:92%"></i></div><div class="pv-skill pv-skill-focus"><span>Discovery</span><b>61</b><i style="--w:61%"></i></div><div class="pv-skill"><span>Objection handling</span><b>81</b><i style="--w:81%"></i></div></section><section class="pv-coach-task"><span class="pv-task-kicker">TODAY'S PRACTICE</span><h4>Explore the customer's motivation</h4><p>Ask a meaningful follow-up before discussing price.</p><div class="pv-coach-progress"><span><i>✓</i> Review call evidence</span><b><i>2</i> Practice the response</b><span><i>3</i> Demonstrate the skill</span></div>{button('Start practice','primary')}</section></div></div>
    </div>'''
    return frame('Live coaching','Ready',body,role='Producer')

def work():
    rows=[('10:30','<b>Jamie Davis</b><small>Quote follow-up</small>',pill('Due now','gold')),('11:00','<b>Sam Brooks</b><small>Scheduled callback</small>',pill('Upcoming')),('14:00','<b>Casey Morgan</b><small>Finish application</small>',pill('Upcoming')),('15:30','<b>Riley Thompson</b><small>Review coverage</small>',pill('Upcoming'))]
    body=f'''<div class="pv-body pv-work-body">{head('Good morning, Alex','Tuesday, December 29',pill('Available for calls','active'))}
      <div class="pv-daily-score"><div><span>Applications today</span><b>3 <small>/ 5 goal</small></b><div class="pv-goal-track"><i></i></div></div><div><span>Connected calls</span><b>18</b><small>6 quotes created</small></div><div><span>Follow-ups due</span><b>4</b><small>1 due now</small></div></div>
      <div class="pv-work-layout"><section class="pv-work-queue">{section_title('Priority queue','Today')}{table(['Time','Customer / task','Status'],rows,'pv-work-table')}</section><section class="pv-next-task"><div class="pv-selection-label">Next action</div><div class="pv-person"><span class="pv-person-avatar">JD</span><div><b>Jamie Davis</b><small>Final expense</small></div></div><h4>Follow up on quote</h4><p>Discuss the $10,000 coverage illustration. Confirm the beneficiary and health answers.</p><div class="pv-field-pair"><span>Last contact</span><b>Dec 18</b></div><div class="pv-field-pair"><span>Due</span><b>10:30 AM</b></div>{button('Open customer','primary')}</section></div>
    </div>'''
    return frame('My work','Sales Desk',body,role='Producer')

def network():
    rows=[('<span class="pv-company-mark">N</span><b>Northstar Agency</b>','182','164','90.1%','8 / 12',pill('Active','active')),('<span class="pv-company-mark pv-company-lilac">S</span><b>Summit Group</b>','146','138','94.5%','4 / 8',pill('Active','active')),('<span class="pv-company-mark pv-company-gold">H</span><b>Horizon Insurance</b>','104','92','88.5%','2 / 6',pill('Active','active'))]
    body=f'''<div class="pv-body pv-network-body">{head('Distribution network','Campaign delivery and agency availability',button('Last 7 days ⌄'))}
      <div class="pv-scoreband">{value('Partner agencies','12','','Active organizations')}{value('Calls delivered','960','','Last 7 days')}{value('Calls accepted','816','85.0%','acceptance',True)}</div>
      <div class="pv-route"><div class="pv-route-source"><span>CAMPAIGN</span><b>CTV · Final Expense</b><small>Inbound opportunities</small></div><div class="pv-route-wire"></div><div class="pv-route-engine"><span class="pv-engine-symbol">⇄</span><b>Routing rules</b><small>State · Capacity · Availability</small></div><div class="pv-route-wire"></div><div class="pv-route-dests"><div><i></i><b>Northstar</b><small>8 available</small></div><div><i></i><b>Summit</b><small>4 available</small></div><div><i></i><b>Horizon</b><small>2 available</small></div></div></div>
      <div class="pv-report-table">{section_title('Agency delivery','Top partners by delivered calls')}{table(['Partner','Delivered','Accepted','Rate','Available','Status'],rows,'pv-network-table')}<div class="pv-table-footer">Example allocation · configured routing determines actual delivery</div></div>
    </div>'''
    return frame('Agency distribution','Network',body,role='Network owner')

VIEWS={'results':report,'salesdesk':script,'quote':quotes,'ready':coach,'work':work,'network':network}
def visual(name,label,kind,alt):
    return f'<figure class="screen-frame pv-figure" aria-label="{escape(alt)}"><div class="shot pv-shot {kind}">{VIEWS[name]()}</div><figcaption class="pv-figure-caption"><strong>{escape(label)}</strong><span>Product concept · illustrative data</span></figcaption></figure>'
def hero_visual():
    return f'<figure class="hero-art pv-hero-art" aria-label="NetEnroll Results product concept showing applications, conversion and acquisition cost, using illustrative data"><div class="pv-hero-screen">{report("hero")}</div><figcaption class="art-caption"><span>NetEnroll Results</span><span>Product concept · illustrative data</span></figcaption></figure>'
