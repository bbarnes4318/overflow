/* Single source of truth for public-facing product names and descriptions. */
export const groups = [
 { id:'sell', label:'Sell more', title:'Sales infrastructure for licensed producers', intro:'Bring acquisition, communications, customer information, quoting and application tracking together where your producers sell.', products:[
  ['Live Calls','Final Expense CTV inbound calls','Connect with consumers responding to television advertising. NetEnroll Handshake confirms affirmative intent before introducing the prospect to an eligible licensed agent.'],
  ['Producer Desk','Insurance sales workspace','Keep scripts, prospect details, call controls, quoting and follow-up in one place while the producer works.'],
  ['Insurance CRM','Contacts and pipeline management','Maintain organized prospect and client records, dispositions, notes, activity, tasks and callbacks.'],
  ['Connect','Business phone, dialer & messaging','Handle inbound and outbound calls, power dialing, voicemail, SMS and call history from the sales workflow.'],
  ['Quote','Insurance quoting & underwriting','Compare configured carrier products and premiums, capture underwriting information and guide the next step.'],
  ['Policy Center','Application & policy management','Maintain submitted application records, policy statuses, client details and servicing follow-up.']
 ]},
 { id:'performance', label:'Improve performance', title:'Agency intelligence and performance', intro:'Give leadership the operating visibility to evaluate acquisition spend, coach sales talent and track submitted business.', products:[
  ['Command','Agency operations & live visibility','Manage campaigns, agent availability, routing, permissions and daily operations from the agency owner workspace.'],
  ['Coach','AI coaching & quality assurance','Review actual sales conversations and practice better openings, objection handling and closing with AI video coaching where enabled.'],
  ['Production','Analytics & reporting','Analyze agents, campaigns and publishers, compare conversion and acquisition costs, and export reports for review.'],
  ['Commissions','Commission & financial visibility','Track commission records, producer compensation and production against acquisition spending.']
 ]},
 { id:'grow', label:'Grow your agency', title:'Distribution infrastructure built to scale', intro:'Manage agency structure, commercial relationships, recruitment, call sourcing and white-label operations under your brand.', products:[
  ['Downline','Agency hierarchy & team management','Organize producers and sub-agencies with role-based access and management visibility.'],
  ['Call Network','Call sourcing & distribution','Configure call campaigns, publisher relationships, routing rules, buyer destinations and delivery tracking.'],
  ['Partner Sales','B2B relationships & opportunities','Organize partner relationships and commercial sales activity for your agency network.'],
  ['Recruit','Agent recruitment & onboarding','Manage candidate and producer onboarding workflows, invitations and recruitment activity.'],
  ['Studio','White-label agency configuration','Customize agency branding and configured workflows so agents operate within your own agency identity.']
 ]}
];
export const solutions = [
 {slug:'agents', nav:'Independent agents', kicker:'For insurance agents', h1:'Spend more of your day selling insurance.', lead:'Bring your calls, prospects, quotes, applications and follow-up into a single insurance sales workspace. Put your attention where it belongs: the consumer on the other end of the line.', visual:'producer', intro:'Every opportunity deserves a complete sales process.', detail:'Work your pipeline, receive calls, document the conversation, compare coverage and track the application without continually moving between systems.', items:[
 ['Work the opportunity','Receive inbound calls and work outbound campaigns. Keep call controls, scripts and prospect context together.'],
 ['Find the right coverage','Capture underwriting information and compare configured insurance products and premiums.'],
 ['Never lose the next step','Maintain dispositions, tasks and callbacks, track applications and manage existing policy records.'],
 ['Know how you are performing','Review your activity, conversion, submitted business and coaching feedback within your agency workspace.']
 ], cta:'See the producer experience'},
 {slug:'agencies',nav:'Insurance agencies',kicker:'For agency owners',h1:'Build production capacity without multiplying systems.',lead:'Unify your sales floor, lead and call operations, agent development, production and commissions under your own brand. Manage the business behind every policy.',visual:'owner', intro:'Know what your agency is producing—and what it costs.',detail:'Connect your people, campaigns, publisher traffic and production records. Make operating decisions with the full picture instead of relying on spreadsheets and disconnected dashboards.',items:[
 ['Increase selling capacity','Put communications, CRM, quoting and application tracking in each producer’s workspace.'],
 ['Manage acquisition spend','Compare billable calls, cost per quote, submitted applications and campaign economics.'],
 ['Develop your producers','Use call review, evaluation and training workflows to focus coaching where agents need it.'],
 ['Run the agency under your name','Configure the brand, operating rules, teams, permissions and network around your organization.']
 ],cta:'Request an agency demonstration'},
 {slug:'call-centers',nav:'Insurance call centers',kicker:'For insurance call centers',h1:'Connect every staffed seat to the business it produces.',lead:'Manage inbound traffic, outbound activity, available agents, routing and outcomes in the same operating environment. Connect call center activity to the business it generates.',visual:'owner',intro:'Manage the floor beyond the call count.',detail:'See the relationship between call supply, agent capacity, conversations, dispositions and production. Give managers the context needed to improve staffing and traffic allocation.',items:[
 ['Route according to your rules','Configure campaigns, destinations, availability, licenses and delivery conditions.'],
 ['See the floor as it works','Monitor agent status, call activity, dispositions and recorded conversations.'],
 ['Work inbound and outbound','Use configured dialing and phone features while maintaining prospect and activity records.'],
 ['Measure the outcome','Compare campaigns, agents and publishers using operational and production reporting.']
 ],cta:'Discuss your call center'},
 {slug:'networks',nav:'IMOs, FMOs & distribution',kicker:'For insurance distribution organizations',h1:'Equip your distribution network with a connected operating platform.',lead:'Provide a branded operating platform to the agencies and producers you support, while managing relationships, call distribution and performance visibility across your organization.',visual:'network',intro:'Your organization. Your identity. Your operating rules.',detail:'Organize participating agencies and teams, configure role-based access, and connect call sourcing and distribution to production visibility.',items:[
 ['Protect your brand','Present a white-label agency environment with your own identity and configured access.'],
 ['Organize the network','Manage team and sub-agency structures, invitations and roles.'],
 ['Connect call supply to demand','Configure publishers, campaigns and destinations based on your commercial relationships.'],
 ['Understand performance','Review production and operational reporting across the organizational scope available to your role.']
 ],cta:'Discuss your distribution model'}
];

