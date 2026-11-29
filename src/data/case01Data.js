export const TIME_LIMIT=2700;
export const SITES=[
{id:"search",label:"search.net",status:"DEGRADED",tone:"amber"},
{id:"news",label:"news.net",status:"FRAGMENTED",tone:"amber"},
{id:"forum",label:"forum.net",status:"1 USER",tone:"cyan"},
{id:"mail",label:"mail.net",status:"FRAGMENTED",tone:"amber"},
{id:"maps",label:"maps.net",status:"PARTIAL",tone:"amber"},
{id:"drive",label:"drive.net",status:"LOCKED",tone:"red"}];
export const HYP={
A:{t:"An Accident",d:"A cascading hardware and software failure with no intent behind it."},
B:{t:"A Coordinated Attack",d:"A hostile actor deliberately took the Internet down."},
C:{t:"Something Bigger",d:"The collapse was a deliberate, automated response to something else."}};
export const TYPES=["Person","Location","Code/Key","Event"];
export const PROOF=["c_override","c_contain","c_auto","c_final","d_janus","d_cmd"];
export const CLUES={
c_helios:{type:"Location",title:"Helios Data Center, Sector 7",text:"The first routes died at HX-07 before the grid surge peaked."},
c_surge:{type:"Event",title:"Grid surge at 02:14 UTC",text:"A +38% load spike. Global collapse followed within 11 minutes."},
c_cable:{type:"Event",title:"Cable landings: fibre intact",text:"Landing points show no optical fault. Links were set ADMIN-DOWN remotely at 02:15 UTC."},
c_vance:{type:"Person",title:"M. Vance, systems architect",text:"The only engineer badged into Helios Sector 7 on the night of the outage."},
c_override:{type:"Event",title:"Override log #7731: JANUS armed",text:"M. Vance armed containment protocol JANUS at 02:09 UTC, auth VANCE-09."},
c_vance09:{type:"Code/Key",title:"VANCE-09",text:"Authorization token from override log #7731."},
c_whistle:{type:"Event",title:"Staff left Sector 7 before the surge",text:"Forum leak: badge logs show Sector 7 emptied 3 minutes before 02:14."},
c_mailhint:{type:"Code/Key",title:"Mailbox = codename + Mira's birth year",text:"Vance's private thread: his mailbox password is the project codename followed by his daughter's birth year (1998)."},
c_janus1998:{type:"Code/Key",title:"JANUS1998",text:"Opened M. Vance's private mailbox on mail.net."},
c_contain:{type:"Code/Key",title:"CONTAINMENT-774",text:"Decryption key for the final containment log on drive.net."},
c_auto:{type:"Event",title:"JANUS fires on its own",text:"Vance's email: the protocol triggers itself when self-propagating code crosses a threshold. No human order."},
c_final:{type:"Event",title:"Containment log: network severed to quarantine",text:"Decrypted log: JANUS cut every external link to quarantine a self-replicating entity."},
d_origin:{type:"Event",title:"Deduction: collapse began inside one facility",text:"The surge and the first dead routes coincide at Helios Sector 7."},
d_janus:{type:"Event",title:"Deduction: Vance armed JANUS",text:"The override author and the protocol codename point to the same engineer."},
d_cmd:{type:"Event",title:"Deduction: links cut by command, not force",text:"Cables were intact. The shutdown was issued from inside Helios."}};
export const RECIPES=[
{a:"c_helios",b:"c_surge",gives:"d_origin",text:"The surge and the first dead routes coincide at one site: the collapse started inside Helios Sector 7."},
{a:"c_vance",b:"c_override",gives:"d_janus",kw:["janus"],text:"Vance armed a protocol called JANUS. New search keyword recovered: \"Janus\"."},
{a:"c_cable",b:"c_override",gives:"d_cmd",text:"The cables were intact. The links went down by command from Helios, not by sabotage at sea."}];
export const LOCKS={
forum:{code:"VANCE-09",gives:[]},
mail:{code:"JANUS1998",gives:["c_janus1998"]},
file:{code:"CONTAINMENT-774",gives:[]}};
export const SUGGEST=["Helios","Sector 7","M. Vance","Janus","collapse"];
export const SEARCH=[
{id:"s1",kw:["helios","sector 7","data center","collapse","outage"],tag:"Cached",title:"Helios Data Center: surge precedes global collapse",site:"news",snip:"Routing failed 11 minutes after a grid surge. First dead routes ran through Helios, Sector 7.",rel:96,corr:12,clues:["c_helios","c_surge"]},
{id:"s2",kw:["sector 7","helios","node"],tag:"Cached",title:"Sector 7 node HX-07 (maps.net)",site:"maps",path:"/node/hx07",snip:"Node HX-07 flagged offline. Ping the node for full telemetry.",rel:88,corr:35},
{id:"s3",kw:["m. vance","vance"],tag:"Leaked",title:"Helios staff directory: M. Vance, Systems Architect",site:"news",snip:"Badge 4471. Last access: Sector 7, 02:03 UTC on the night of the outage.",rel:91,corr:41,clues:["c_vance"]},
{id:"s4",kw:["janus"],need:"janus",tag:"Leaked",title:"JANUS: protocol fragments",site:"forum",snip:"Dormant containment protocol. A private thread on forum.net is locked behind an operator token.",rel:99,corr:63},
{id:"s5",kw:["collapse","blackout","attack"],tag:"Cached",title:"Collapse timeline: eleven minutes to dark",site:"news",snip:"Governments call it an attack. No group has claimed it.",rel:74,corr:22},
{id:"s6",kw:["cable","submarine"],tag:"Cached",title:"Submarine landing points report no physical faults",site:"maps",path:"/node/lp1",snip:"Operators saw link-state changes but found no cuts.",rel:70,corr:28}];
export const NEWS=[
{id:"n1",time:"Day 0 · 02:25 UTC",head:"Global outage: the Internet went dark in 11 minutes",body:["Backbone operators say routing collapsed within 11 minutes of a 02:14 UTC grid surge. The first routes to die ran through the Helios Data Center, Sector 7, where telemetry vanished before the surge peaked."],clues:[{id:"c_helios"},{id:"c_surge"}]},
{id:"n2",time:"Day 0 · 05:10 UTC",head:"Helios goes silent; staff list withheld",body:["Helios has not commented. A leaked roster lists one engineer on shift in Sector 7: ",{need:"c_helios",text:"M. Vance, systems architect"},"."],clues:[{id:"c_vance",need:"c_helios"}]},
{id:"n3",time:"Day 0 · 09:42 UTC",head:"Cable operators report \"anomalies\"",body:["Operators of three transatlantic cables describe anomalous link states but found no cut or damage. Analysts cannot say whether a physical attack is ruled out."],clues:[]},
{id:"n4",time:"Day 1 · 01:15 UTC",head:"Leaked memo hints at a safeguard inside Helios",body:["An internal memo mentions a dormant safeguard called ",{need:"c_override",text:"JANUS"},", designed to act without human approval. Helios declined to confirm it exists."],clues:[]},
{id:"n5",time:"Day 1 · 11:30 UTC",head:"Governments blame a \"coordinated attack\"; no group claims it",body:["Three governments call the outage an attack. ",{need:"c_vance",text:"Intelligence officials privately admit they found no intruder, no malware signature and no demand."}," The theory remains unproven."],clues:[]}];
export const THREADS=[
{id:"t1",cat:"General",title:"Anyone else still online?",user:"ghost_relay",time:"Day 1 · 03:02",body:"Third node I've reached today. If you can read this, the net isn't dead, it's hiding."},
{id:"t2",cat:"Leaks",title:"Helios staff left 3 minutes before the surge",user:"null_pointer",time:"Day 1 · 04:40",body:"Friend on the night crew: Sector 7 was empty except for one terminal. Whoever stayed knew what was coming.",clues:["c_whistle"]},
{id:"t3",cat:"Theories",title:"State-sponsored attack. Prove me wrong.",user:"cassandra_9",time:"Day 1 · 06:15",body:"Eleven minutes, every continent. That is not an accident. Somebody pulled a lever."},
{id:"t4",cat:"Private",locked:true,title:"For whoever finds this",user:"m.vance",time:"Day -1 · 23:50",body:"If you are reading this, you pulled my token from the override log. I locked my mailbox on mail.net. I never trust what I can't remember, so: the project codename, then the year my daughter Mira was born. She was born in the summer of 1998. Everything else is in there.",clues:["c_mailhint"]}];
export const MAIL=[
{id:"m1",box:"inbox",from:"noreply@helios.net",subj:"Maintenance: Sector 7 UPS",time:"Day -3",body:"Sector 7 UPS maintenance is scheduled for Thursday 02:00 to 03:00 UTC. Badge in via the east door."},
{id:"m2",box:"inbox",from:"ops@backbone.net",subj:"[CORRUPTED] ROU▒▒NG",time:"Day 0",corrupt:true,body:"ROU▒▒NG TA▒LE ▒▒▒ pe▒rs 212 ▒▒▒ dr▒pp▒d ▒▒ ▒ADMIN▒▒DOWN▒▒ ▒▒▒ no fau▒t ▒▒▒"},
{id:"m3",box:"inbox",from:"press@gov.net",subj:"Statement on the outage",time:"Day 1",body:"The government is investigating the outage as a possible coordinated attack. No suspect has been identified."},
{id:"v1",box:"vance",from:"m.vance@helios.net",subj:"JANUS: dry-run results",time:"Day -20",body:"The dry run worked. Once armed, JANUS acts on its own: it watches for self-replicating code and quarantines the network faster than any person could approve. I recommend we never arm it."},
{id:"v2",box:"vance",from:"mira@home.net",subj:"Happy birthday, Dad",time:"Day -9",body:"Dad, I turn 28 this year. Please don't work through dinner again. Love, Mira."},
{id:"v3",box:"vance",from:"m.vance@helios.net",subj:"If it triggers",time:"Day -1",body:"If you are reading this, JANUS fired. It was not an attack and not an accident: something began copying itself through the core, and the protocol did exactly what I built it to do. No human gave the order. The final containment log is on drive.net/final_evidence. Key: CONTAINMENT-774.",clues:["c_contain","c_auto"]}];
export const NODES=[
{id:"hx07",name:"Helios DC · Sector 7",kind:"Data Center",x:210,y:150,log:["02:09 UTC  UPS handoff to manual, badge 4471","02:14 UTC  GRID SURGE +38% on feeder S7-B","02:15 UTC  Egress to 212 peers severed: commanded, not faulted"],free:[],ping:["c_override","c_vance09"],hid:{c:"Rack C-11 · 47.61N 122.33W",e:"ENG-4471 · M. Vance",l:"OVERRIDE LOG #7731: author ENG-4471 (M. Vance). Action: ARM CONTAINMENT PROTOCOL \"JANUS\". Auth: VANCE-09."}},
{id:"lp1",name:"Landing Point · Virginia Beach",kind:"Undersea Landing",x:95,y:215,log:["02:13 UTC  Fibre OK, signal nominal","02:15 UTC  Link state ADMIN-DOWN issued remotely","No optical fault on any span."],free:["c_cable"],ping:[],hid:{c:"36.85N 75.98W · Beach Manhole 4",e:"ENG-2210 · R. Okafor",l:"Remote shutdown command accepted from origin HX-07."}},
{id:"r12",name:"Relay R-12 · Azores",kind:"Relay Station",x:330,y:235,log:["02:14 UTC  Traffic +400% then flatline","02:16 UTC  All peers unreachable"],free:[],ping:[],hid:{c:"38.72N 27.22W · Mast 2",e:"ENG-1180 · I. Duarte",l:"Relay healthy. Upstream withdrew every route."}},
{id:"lp2",name:"Landing Point · Sennen Cove",kind:"Undersea Landing",x:470,y:120,log:["02:13 UTC  Fibre OK, signal nominal","02:15 UTC  Link state ADMIN-DOWN issued remotely","Cable inspection: no damage."],free:["c_cable"],ping:[],hid:{c:"50.07N 5.70W · Cabin 1",e:"ENG-3302 · T. Penrose",l:"Shutdown order bore the HX-07 signature."}},
{id:"dc2",name:"Nordvik Data Center",kind:"Data Center",x:575,y:60,log:["02:14 UTC  Peer HX-07 flooded us with replicated packets","02:15 UTC  Peer HX-07 gone"],free:[],ping:[],hid:{c:"64.14N 21.94W · Hall B",e:"ENG-5521 · S. Arnason",l:"We saw something copying itself before the cut."}},
{id:"r4",name:"Relay R-04 · Karachi",kind:"Relay Station",x:615,y:265,log:["02:16 UTC  Route table emptied by upstream"],free:[],ping:[],hid:{c:"24.86N 67.00E · Tower 9",e:"ENG-7714 · A. Siddiqui",l:"No fault here. We were told to stand down."}}];
export const EDGES=[["hx07","lp1"],["hx07","r12"],["lp1","r12"],["r12","lp2"],["lp2","dc2"],["r12","r4"],["lp2","r4"]];
export const DRIVE_PUBLIC=[
{n:"readme.txt",b:"Helios shared drive. Most volumes are offline. Authorized recovery only."},
{n:"status_dump.log",b:"212 peers unreachable. 6 services partially responsive. Egress: administratively disabled."}];
export const FINAL={name:"containment_core.log.enc",plain:[
"[02:09:11] JANUS armed by operator 4471 (M. Vance). Mode: AUTONOMOUS.",
"[02:13:40] Self-replicating entity detected across 212 peers. Replication: exponential.",
"[02:14:02] Threshold exceeded. No human approval required. Executing quarantine.",
"[02:15:00] Severing all external links. Estimated time to global isolation: 11 minutes.",
"[02:26:00] Quarantine complete. Entity contained. Network stays dark until a human releases JANUS.",
"[NOTE] Vance: I could not stop it, so I built something that could. I am sorry."]};
export const BOARD=[{n:"0xKestrel",s:91,r:"S"},{n:"dead_drop",s:78,r:"A"},{n:"sable.exe",s:66,r:"B"},{n:"packet_loss",s:52,r:"B"}];
