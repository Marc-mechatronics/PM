/* =========================================================================
   NileFresh · Team 1 (Scope) · slide content
   -------------------------------------------------------------------------
   EDIT THE TEAM LIST BELOW: put each presenter's name and code.
   Order = speaking order. Marc is presenter 1 and also closes the deck (WBS, stakeholders, risks, handoff).

   Slides are written to be READ FROM THE BACK OF A ROOM: few words, big text.
   The detail that does not fit on screen is in each slide's `notes`
   (press N while presenting to see them).
   ========================================================================= */
window.TEAM = [
  { name: 'Marc Emad',                   code: '922230075' },
  { name: 'Ahmed Hossam Abdelaziz',      code: '922240012' },
  { name: 'Ahmed Mohamed Ahmed Mohamed', code: '922240027' },
  { name: 'Ahmed Mohamed Sobhy Mostafa', code: '922240031' },
  { name: 'Ahmed Emad Eldin Mohamed',    code: '922240024' },
  { name: 'Ahmed Abdelfattah Sayed',     code: '922240020' },
  { name: 'Ahmed Osama Ahmed',           code: '922240006' },
];

window.COURSE = {
  university: 'Helwan National University',
  subject: 'Project Management',
  doctor: 'Dr. Nariman',
  team: 'Team 1 · Scope',
};

/* Section names shown in the progress bar (one per presenter). */
window.SECTIONS = [
  'Project, WBS & wrap-up', 'Scope & capacity', 'Production line', 'Zones 1–3',
  'Zones 4–6 & control', 'Site & area', 'Scope statement',
];

const LEC = (src, text) => `<div class="lec"><span class="lec-h">Lecture · ${src}</span><span class="lec-t">${text}</span></div>`;
const TAG = (t) => `<span class="tag">${t}</span>`;

window.SLIDES = [
/* ------------------------------------------------------------------ TITLE */
{
  id: 'title', p: -1, hero: true,
  cam: { p: [-140000, 1750000, 1650000], t: [-140000, 0, 420000] }, orbit: 0.012,
  labels: ['eg_site'],
  body: '',
  notes: 'Marc opens: name the course, the doctor, and that we are Team 1, the scope team.',
},

/* ================================================= 1 · MARK · PROJECT & LOCATION */
{
  id: 'm1', p: 0, kicker: 'The project',
  title: 'One factory. Two products. <em>Zero</em> manual handling.',
  cam: { p: [160000, 1450000, 1400000], t: [-60000, 0, 330000] },
  labels: ['eg_cairo', 'eg_alex', 'eg_site', 'eg_med', 'eg_red', 'eg_nile', 'eg_aswan'],
  body: `
  <p class="lead">We are <b>Team 1</b>. We wrote the <b>scope</b>: <i>what</i> the project delivers.</p>
  <div class="charter">
    <div><span>Client</span><b>NileFresh Foods</b></div>
    <div><span>Products</span><b>UHT milk &amp; juice</b></div>
    <div><span>Automation</span><b>Intake → robot palletiser</b></div>
    <div><span>Suppliers</span><b>Tetra Pak · ABB</b></div>
  </div>
  <div class="startend"><div><span>Starts</span>Board approves the scope</div><div class="arrow"></div><div><span>Ends</span>72-hour test passed, plant handed over</div></div>
  ${LEC('Lecture 1', 'A project is <b>temporary</b> and creates something <b>unique</b>. Running the plant afterwards is not part of it.')}
  `,
  notes: 'Key message: we build the factory; we do not run it. That is the project boundary. Client NileFresh Foods is a made-up client for this course. Products: Tetra Brik Aseptic 1 L and 200 ml. 2 process lines feed 3 fillers (milk line, juice line). Sponsor: NileFresh Board, who sign the scope. Other suppliers: an integrator and a civil contractor.',
},
{
  id: 'm2', p: 0, kicker: 'Location',
  title: 'Where: <em>10th of Ramadan City</em>',
  cam: { p: [20000, 215000, 175000], t: [5000, 0, -2000] },
  labels: ['r_cairo', 'r_site', 'r_airport', 'r_ismailia', 'r_portsaid', 'r_suez', 'r_sokhna', 'r_zagazig', 'r_canal', 'r_delta'],
  routes: true,
  body: `
  <p class="lead">An industrial city on the <b>Cairo–Ismailia road</b>, between the market and the ports.</p>
  <div class="dist">
    <div><b>55 km</b><span>Cairo: the biggest market</span></div>
    <div><b>70 km</b><span>Ismailia &amp; Suez Canal</span></div>
    <div><b>120 km</b><span>Ain Sokhna port</span></div>
    <div><b>Next door</b><span>Sharqia farms: milk &amp; oranges</span></div>
  </div>
  <div class="facts">
    <div><b>35,000 m²</b><span>land needed</span></div>
    <div><b>16,700 m²</b><span>built area</span></div>
  </div>
  `,
  notes: 'Point at the map: the city, Cairo to the west, the canal to the east, the port to the south-east. Also: Cairo International Airport is about 40 km away (Tetra Pak and ABB engineers fly in). Imported machines arrive by sea at Ain Sokhna. A reference listing for a 2,300 m² plot was EGP 18 M (Jul 2026). Distances are approximate road distances.',
},
{
  id: 'm3', p: 0, kicker: 'Why this location', wide: true,
  title: 'We <em>scored</em> the alternatives',
  cam: { p: [2600, 3300, 4300], t: [0, 0, 0] },
  labels: ['c_site', 'c_city'],
  body: `
  <table class="tbl score">
    <thead><tr><th>Criterion</th><th>Weight</th><th class="win">10th of Ramadan</th><th>6th of Oct.</th><th>Sadat</th><th>Sokhna</th></tr></thead>
    <tbody>
      <tr><td>Near Cairo market</td><td>25%</td><td class="win">90</td><td>85</td><td>60</td><td>40</td></tr>
      <tr><td>Milk &amp; fruit supply</td><td>20%</td><td class="win">80</td><td>70</td><td>85</td><td>40</td></tr>
      <tr><td>Port access</td><td>15%</td><td class="win">80</td><td>50</td><td>40</td><td>95</td></tr>
      <tr><td>Land &amp; utilities</td><td>15%</td><td class="win">85</td><td>85</td><td>80</td><td>75</td></tr>
      <tr><td>Skilled workers</td><td>15%</td><td class="win">85</td><td>85</td><td>65</td><td>55</td></tr>
      <tr><td>Land cost</td><td>10%</td><td class="win">70</td><td>65</td><td>85</td><td>70</td></tr>
    </tbody>
    <tfoot><tr><td>Weighted score</td><td>100%</td><td class="win"><b data-count="83">83</b></td><td>74.8</td><td>68.3</td><td>58.8</td></tr></tfoot>
  </table>
  ${LEC('Scope Management', '<b>Weighted scoring model</b>: weights add to 100%, multiply, add. Highest score wins.')}
  `,
  notes: 'Walk through one row, then the total. Scores are our team\'s judgement. Example: 10th of Ramadan = 0.25×90 + 0.20×80 + 0.15×80 + 0.15×85 + 0.15×85 + 0.10×70 = 83. Full criterion names: close to Cairo market; raw milk & fruit supply; port access for imported machines; ready industrial land & utilities; skilled workers & suppliers; land cost. Alternatives identification is also a tool of Define Scope.',
},
{
  id: 'm4', p: 0, kicker: 'Project goals',
  title: 'Six goals that <em>define success</em>',
  cam: { p: [190, 150, 250], t: [0, 0, -5] }, orbit: 0.03,
  labels: ['s_hall'],
  body: `
  <div class="goals">
    <div><i>1</i><b>460,000</b><span>cartons / day capacity</span></div>
    <div><i>2</i><b>≥ 85%</b><span>OEE in the 72-hour test</span></div>
    <div><i>3</i><b>0</b><span>non-sterile cartons</span></div>
    <div><i>4</i><b>0</b><span>manual handling, intake to pallet</span></div>
    <div><i>5</i><b>NFSA</b><span>food licence before first sale</span></div>
    <div><i>6</i><b>On plan</b><span>time &amp; cost from Teams 2 and 3</span></div>
  </div>
  ${LEC('MBO', 'Objectives must be <b>unambiguous and measurable</b>. Every goal here is a number.')}
  `,
  notes: 'Design capacity is 460,000 cartons/day; the target at 85% OEE is 391,000 cartons/day (about 277 tonnes/day). Hand over to presenter 2, who explains how scope management works.',
},

/* ================================================= 2 · SCOPE THEORY + PRODUCTS */
{
  id: 'p2a', p: 1, kicker: 'Scope management',
  title: 'All the work, and <em>only</em> the work',
  cam: { p: [-270, 170, 150], t: [0, 0, 0] }, orbit: 0.025,
  labels: [],
  body: `
  <blockquote>Include <b>all the work required, and only the work required</b>, to complete the project.</blockquote>
  <div class="tri-wrap">
    <svg class="tri" viewBox="0 0 260 200">
      <polygon points="130,14 246,186 14,186" class="tri-p"/>
      <circle cx="130" cy="128" r="42" class="tri-c"/>
      <text x="130" y="124" class="tri-in">SCOPE</text><text x="130" y="142" class="tri-in2">Team 1</text>
      <text x="130" y="10" class="tri-l">TIME · T2</text>
      <text x="16" y="200" class="tri-l" text-anchor="start">COST · T3</text>
      <text x="244" y="200" class="tri-l" text-anchor="end">QUALITY · T5</text>
    </svg>
    <ul class="bul">
      <li><b>Scope creep:</b> work grows, time and cost do not.</li>
      <li><b>Gold plating:</b> extras nobody asked for.</li>
      <li>We say <b>no</b> to work outside the charter.</li>
    </ul>
  </div>
  ${LEC('Scope Management', 'The <b>triple constraint</b>: change one side and the others move.')}
  `,
  notes: 'Explain why the scope team goes first: you cannot manage schedule and budget if scope is out of control.',
},
{
  id: 'p2b', p: 1, kicker: 'The six processes', wide: true,
  title: 'How we used the <em>six scope processes</em>',
  cam: { p: [230, 130, -210], t: [0, 0, 0] }, orbit: 0.02,
  labels: [],
  body: `
  <div class="proc">
    <div><i>1</i><b>Plan scope</b><span>rules for changes</span></div>
    <div><i>2</i><b>Collect requirements</b><span>goals, NFSA rules</span></div>
    <div><i>3</i><b>Define scope</b><span>in / out of scope</span></div>
    <div><i>4</i><b>Create WBS</b><span>10 tasks, 40 packages</span></div>
    <div><i>5</i><b>Verify scope</b><span>acceptance D1–D10</span></div>
    <div><i>6</i><b>Control scope</b><span>change log</span></div>
  </div>
  <div class="two">
    <div class="box"><h4>Product scope</h4><p>What the <b>result</b> is: milk, juice, shelf life.</p></div>
    <div class="box"><h4>Project scope</h4><p>The <b>work</b> to deliver it: design to testing.</p></div>
  </div>
  ${LEC('Scope Management', 'Our scope statement has all six parts the lecture lists.')}
  `,
  notes: 'Map each lecture process to the section of our document where it appears: Plan = Part B rules ("send changes to Team 1"); Collect = goals and NFSA rules; Define = section 6 in/out of scope; WBS = section 7; Verify = D1 to D10 acceptance criteria; Control = WBS 1.3 change log. Product scope is measured against product requirements (UHT milk 3.0% / 1.5%, orange and mango juice, 6 to 9 months shelf life). Project scope is measured against the project management plan (design, permits, buildings, 40 machines, software, tests, training). The six parts: product description, acceptance criteria, deliverables, exclusions, constraints, assumptions.',
},
{
  id: 'p2c', p: 1, kicker: 'Product scope',
  title: 'Four products, <em>no fridge</em> needed',
  cam: { p: [6, 15, 34], t: [22, 1.2, 0] }, xray: 1,
  labels: ['i_f1', 'i_f2', 'i_f3'],
  body: `
  <div class="prods">
    <div class="pr milk"><div class="carton"></div><b>Milk, full cream</b><span>3.0% fat · 1 L</span><em>6 months</em></div>
    <div class="pr milk lo"><div class="carton"></div><b>Milk, low fat</b><span>1.5% fat · 1 L</span><em>6 months</em></div>
    <div class="pr oj"><div class="carton"></div><div class="carton s"></div><b>Orange juice</b><span>1 L · 200 ml</span><em>9 months</em></div>
    <div class="pr mg"><div class="carton"></div><div class="carton s"></div><b>Mango juice</b><span>1 L · 200 ml</span><em>9 months</em></div>
  </div>
  <p>Sterile product in a sterile <b>Tetra Brik Aseptic</b> carton: stored at room temperature.</p>
  ${LEC('Scope Management', '<b>Product scope</b> = the features of the product: fat level, pack size, shelf life.')}
  `,
  notes: 'Point at the cartons moving on the conveyors behind. Juice cartons: 1 L and 200 ml with straw.',
},
{
  id: 'p2d', p: 1, kicker: 'Capacity',
  title: 'The fillers set the speed: <em>460,000</em> a day',
  cam: { p: [44, 24, 36], t: [20, 1, -2] }, xray: 1,
  labels: ['i_f1', 'i_f2', 'i_f3'],
  body: `
  <table class="tbl">
    <thead><tr><th>Filler</th><th>Per hour</th><th>Per day</th><th>At 85% OEE</th></tr></thead>
    <tbody>
      <tr><td><b>F1</b> milk 1 L</td><td>7,000</td><td>140,000</td><td>119,000</td></tr>
      <tr><td><b>F2</b> juice 1 L</td><td>7,000</td><td>140,000</td><td>119,000</td></tr>
      <tr><td><b>F3</b> juice 200 ml</td><td>9,000</td><td>180,000</td><td>153,000</td></tr>
    </tbody>
    <tfoot><tr><td>Total</td><td>23,000</td><td>460,000</td><td>391,000</td></tr></tfoot>
  </table>
  <div class="facts">
    <div><b data-count="277">277</b><span>tonnes / day at target</span></div>
    <div><b>117 M</b><span>cartons / year</span></div>
  </div>
  `,
  notes: 'Assumptions: 20 production hours a day (4 h cleaning and changeover), 300 days a year, target = nominal × 85% OEE. Machines are sized for nominal; the acceptance test uses target. Per year: F1 35.7 M, F2 35.7 M, F3 45.9 M, total 117.3 M cartons; 80.6 M litres a year. About 7% of Juhayna\'s 4,000 t/day (2016). Hand over to presenter 3.',
},

/* ================================================= 3 · PRODUCTION LINE */
{
  id: 'p3a', p: 2, kicker: 'Production flow',
  title: 'From the whiteboard to <em>two process lines</em>',
  cam: { p: [0, 115, 34], t: [0, 0, -3] }, xray: 1, flowHi: true,
  labels: ['i_milkline', 'i_juiceline', 'i_packing', 'i_wh'],
  body: `
  <div class="wb"><span>Processing</span><i></i><span>Filling</span><i></i><span>Tetra Pak</span></div>
  <div class="lines2">
    <div class="ml"><b>Milk line</b><span>reception → UHT → aseptic tank → <b>F1</b></span></div>
    <div class="jl"><b>Juice line</b><span>blend → pasteurise → aseptic tank → <b>F2 + F3</b></span></div>
    <div class="pl"><b>Shared packing</b><span>cartons → robot palletiser → warehouse</span></div>
  </div>
  ${LEC('Scope Management', '<b>Product analysis</b>: each product decides its process. Milk needs UHT, juice needs pasteurising.')}
  `,
  notes: 'White particles are milk, green particles are juice; follow them across the hall. Milk line: reception, standardise and homogenise, UHT, aseptic tank, F1. Juice line: blend, deaerate, pasteurise, aseptic tank, F2 and F3. Behind everything: CIP cleaning, steam, chilled water, compressed air, water treatment. Low-acid milk needs UHT; high-acid juice needs pasteurisation.',
},
{
  id: 'p3b', p: 2, kicker: 'Milk line', zone: 'milk',
  title: 'The milk line: from tanker to <em>F1</em>',
  cam: { p: [-12, 26, 12], t: [-14, 2, -25] }, xray: 1,
  labels: ['i_tanker', 'i_silos', 'i_cooler', 'i_sep', 'i_homo', 'i_uht', 'i_asm', 'i_f1'],
  body: `
  <ol class="steps ml">
    <li><b>Reception</b><span>lab test, cooling, 3 silos</span></li>
    <li><b>Standardise &amp; homogenise</b><span>fat set to 3.0% or 1.5%</span></li>
    <li><b>UHT</b><span>137 °C for 4 seconds</span></li>
    <li><b>Aseptic tank</b><span>sterile buffer</span></li>
    <li><b>Filler F1</b><span>1 L · 7,000 packs / hour</span></li>
  </ol>
  <div class="facts">
    <div><b>8,000 L/h</b><span>UHT unit</span></div>
    <div><b>123,000 L</b><span>raw milk / day</span></div>
  </div>
  `,
  notes: 'The 4 seconds at 137 °C is what makes 6 months without a fridge possible. UHT is indirect: 95 °C for 60 s, then 137 °C for 4 s. Filler F1 is a Tetra Pak A3/Flex. Raw milk is about 123,000 litres a day at target.',
},
{
  id: 'p3c', p: 2, kicker: 'Juice line', zone: 'juice',
  title: 'The juice line: one tank, <em>two fillers</em>',
  cam: { p: [-18, 25, 46], t: [-12, 2, 13] }, xray: 1,
  labels: ['i_mix', 'i_dea', 'i_past', 'i_asj', 'i_f2', 'i_f3'],
  body: `
  <ol class="steps jl">
    <li><b>Dissolve &amp; blend</b><span>concentrate, water, sugar</span></li>
    <li><b>Deaerate</b><span>remove air</span></li>
    <li><b>Pasteurise</b><span>heat, hold, cool</span></li>
    <li><b>Aseptic tank</b><span>feeds <b>both</b> fillers</span></li>
    <li><b>F2 + F3</b><span>1 L at 7,000/h · 200 ml at 9,000/h</span></li>
  </ol>
  <div class="facts">
    <div><b>10,000 L/h</b><span>pasteuriser</span></div>
    <div><b>2 flavours</b><span>orange · mango</span></div>
  </div>
  `,
  notes: 'Juice is high-acid, so pasteurisation (HTST) is enough; milk needs UHT. Load cells dose the mix and a Brix sensor checks it. F2 is an A3/Flex (1 L), F3 an A3/Compact Flex (200 ml).',
},
{
  id: 'p3d', p: 2, kicker: 'The golden rule',
  title: 'Milk and juice <em>never</em> share a pipe',
  cam: { p: [20, 28, 38], t: [36, 1, 0] }, xray: 1,
  labels: ['i_packing', 'i_robot', 'i_wh', 'i_cip'],
  body: `
  <div class="rule">
    <div class="ml">LOW-ACID<br><b>Milk</b></div>
    <div class="x">✕</div>
    <div class="jl">HIGH-ACID<br><b>Juice</b></div>
  </div>
  <p class="lead">They only meet <b>after</b> they are sealed in cartons, on the shared packing line.</p>
  <ul class="bul">
    <li><b>One</b> palletising robot</li>
    <li><b>One</b> ambient warehouse</li>
    <li><b>CIP stations</b> clean pipes in place</li>
  </ul>
  ${LEC('Scope Management', 'Separate pipework is a design <b>constraint</b> in the scope statement.')}
  `,
  notes: 'This keeps low-acid and high-acid products apart for food safety. Shared packing: cap and straw applicators, cardboard packers, film wrapper, one palletising robot. CIP stations clean pipes and tanks automatically; mix-proof valves keep cleaning liquid out of the product. Hand over to presenter 4 for the machines.',
},

/* ================================================= 4 · ZONES 1–3 */
{
  id: 'p4a', p: 3, kicker: 'Machinery & automation', zone: 'all',
  title: '≈ 40 machines · <em>6 zones</em> · 1 control system',
  cam: { p: [-46, 88, 92], t: [0, 0, -6] }, xray: 1,
  labels: ['z1', 'z2', 'z3', 'z4', 'z5', 'z6'],
  body: `
  <div class="zones">
    <div class="z1"><i>1</i><b>Raw material intake</b></div>
    <div class="z2"><i>2</i><b>Processing</b></div>
    <div class="z3"><i>3</i><b>Aseptic storage &amp; cleaning</b></div>
    <div class="z4"><i>4</i><b>Filling</b></div>
    <div class="z5"><i>5</i><b>End of line &amp; robots</b></div>
    <div class="z6"><i>6</i><b>Utilities</b></div>
  </div>
  <p>Every machine has <b>sensors</b> and <b>actuators</b>, wired to a PLC and one <b>SCADA</b>.</p>
  ${LEC('Scope Management', '<b>Decomposition</b>: 6 zones, each one becomes WBS work packages.')}
  `,
  notes: 'Point at each coloured zone on the floor, from left to right. WBS links: zone 1 = 6.1, zone 2 = 6.2, zone 3 = 6.3, zone 4 = 7, zone 5 = 8, zone 6 = 5.2. Zone 4 is the Tetra Pak filling area.',
},
{
  id: 'p4b', p: 3, kicker: 'Zone 1', zone: 'z1',
  title: 'Zone 1 · <em>Raw material intake</em>',
  cam: { p: [-72, 26, 22], t: [-40, 2, -12] }, xray: 1,
  labels: ['i_tanker', 'i_pump', 'i_cooler', 'i_silos', 'i_mix'],
  body: `
  <table class="tbl mach">
    <thead><tr><th>Machine</th><th>Sensor / actuator</th></tr></thead>
    <tbody>
      <tr><td>Tanker unloading pump</td><td>flow meter · VFD motor</td></tr>
      <tr><td>Plate cooler</td><td>PT100 probe · control valve</td></tr>
      <tr><td>Raw milk silos ×3</td><td>radar level · agitator</td></tr>
      <tr><td>Juice mixing tanks ×2</td><td>load cells · Brix sensor</td></tr>
    </tbody>
  </table>
  <div class="wbsline">${TAG('WBS 6.1')} → ${TAG('D4')} accepted by site acceptance test (SAT)</div>
  `,
  notes: 'Mention one sensor and one actuator for each machine. Jobs: the pump moves raw milk from trucks, the cooler chills it on arrival, silos store it, mixing tanks dissolve concentrate in water and sugar.',
},
{
  id: 'p4c', p: 3, kicker: 'Zone 2', zone: 'z2',
  title: 'Zone 2 · <em>Processing</em>',
  cam: { p: [-30, 24, 30], t: [-17, 2, -8] }, xray: 1,
  labels: ['i_sep', 'i_homo', 'i_uht', 'i_dea', 'i_past'],
  body: `
  <table class="tbl mach">
    <thead><tr><th>Machine</th><th>Job</th></tr></thead>
    <tbody>
      <tr><td>Separator</td><td>sets fat to 3.0% / 1.5%</td></tr>
      <tr><td>Homogeniser</td><td>breaks fat into tiny drops</td></tr>
      <tr><td>UHT unit</td><td>137 °C for 4 s</td></tr>
      <tr><td>Deaerator</td><td>removes air from juice</td></tr>
      <tr><td>Pasteuriser</td><td>heat-treats juice</td></tr>
    </tbody>
  </table>
  <div class="wbsline">${TAG('WBS 6.2')} → ${TAG('D4')}</div>
  `,
  notes: 'The flow-diversion valve sends milk back if it does not reach 137 °C. Sensors and actuators: separator has an inline fat analyser and a centrifuge drive; homogeniser has a high-pressure piston pump and a pressure transmitter; UHT has PT100s, a flow-diversion valve and a steam valve; deaerator has a vacuum pump and level sensor; pasteuriser has probes, holding tube and a divert valve. UHT is 8,000 L/h (unit class 7,400 to 14,300); juice pasteuriser is 10,000 L/h.',
},
{
  id: 'p4d', p: 3, kicker: 'Zone 3', zone: 'z3',
  title: 'Zone 3 · <em>Aseptic storage &amp; cleaning</em>',
  cam: { p: [-12, 22, 24], t: [2, 2, -6] }, xray: 1,
  labels: ['i_asm', 'i_asj', 'i_cip'],
  body: `
  <table class="tbl mach">
    <thead><tr><th>Machine</th><th>Job</th></tr></thead>
    <tbody>
      <tr><td>Aseptic tanks ×2</td><td>sterile buffer before filling</td></tr>
      <tr><td>CIP stations ×2</td><td>clean pipes without taking them apart</td></tr>
    </tbody>
  </table>
  <ul class="bul">
    <li><b>Why a buffer?</b> A filler can stop without losing sterility.</li>
    <li><b>CIP</b> = Clean-In-Place. A sensor confirms the rinse.</li>
  </ul>
  <div class="wbsline">${TAG('WBS 6.3')} → ${TAG('D4')} water &amp; sterilisation tests pass</div>
  `,
  notes: 'Sensors and actuators: aseptic tanks have sterile-air pressure control and a level sensor; CIP stations have a conductivity sensor, dosing pumps and mix-proof valves. Hand over to presenter 5 for filling, robots and control.',
},

/* ================================================= 5 · ZONES 4–6 + CONTROL */
{
  id: 'p5a', p: 4, kicker: 'Zone 4', zone: 'z4',
  title: 'Zone 4 · <em>Filling</em>: 23,000 cartons an hour',
  cam: { p: [2, 24, 30], t: [21, 2, -2] }, xray: 1,
  labels: ['i_f1', 'i_f2', 'i_f3', 'i_cap', 'i_straw', 'i_helix'],
  body: `
  <table class="tbl mach">
    <thead><tr><th>Machine</th><th>Job</th><th>Speed</th></tr></thead>
    <tbody>
      <tr><td>F1 · A3/Flex</td><td>milk, 1 L</td><td>7,000/h</td></tr>
      <tr><td>F2 · A3/Flex</td><td>juice, 1 L</td><td>7,000/h</td></tr>
      <tr><td>F3 · A3/Compact Flex</td><td>juice, 200 ml</td><td>9,000/h</td></tr>
      <tr><td>Caps · straws · accumulators</td><td>finish &amp; buffer</td><td>match filler</td></tr>
    </tbody>
  </table>
  <p>Each filler <b>sterilises</b> the paper, <b>folds</b>, <b>fills</b> and <b>seals</b> the carton.</p>
  <div class="wbsline">${TAG('WBS 7.1–7.3')} → ${TAG('D5')} rated speed for 4 h</div>
  `,
  notes: 'FAT = factory acceptance test at the supplier; SAT = site acceptance test here. Inside each filler: servo motors fold the carton and the seal is monitored continuously. Cap applicators (F1, F2) glue screw caps on 1 L cartons. StrawApplicator 30 plus a detector glues straws and rejects cartons without one. Helix accumulators buffer cartons if a downstream machine stops.',
},
{
  id: 'p5b', p: 4, kicker: 'Zone 5', zone: 'z5',
  title: 'Zone 5 · <em>One robot</em> stacks everything',
  cam: { p: [30, 16, 22], t: [44, 1.5, 1] }, xray: 1,
  labels: ['i_robot', 'i_packer', 'i_wrap', 'i_check', 'i_agv', 'i_stretch'],
  body: `
  <ul class="bul">
    <li><b>Packers</b> put cartons into cases</li>
    <li><b>Checkweigher + camera</b> reject bad cases</li>
    <li><b>ABB IRB 660</b> robot stacks the pallets</li>
    <li><b>3 AGVs</b> carry pallets to the warehouse</li>
  </ul>
  <div class="calc">
    <div class="calc-h">Why is one robot enough?</div>
    <div class="calc-r"><span>Needed</span><b>770 cycles / h</b></div>
    <div class="calc-r"><span>Robot limit</span><b>1,570 cycles / h</b></div>
    <div class="meter"><i style="--w:49%"></i><span>49% used</span></div>
  </div>
  ${LEC('Scope Management', '<b>Expert judgement</b> and supplier data: <b>one</b> robot, not three.')}
  `,
  notes: 'Watch the robot arm behind: it serves all three lines. Tetra Cardboard Packer 70 ×2 packs 1 L cartons in cases of 12 (up to 7,000/h); Film Wrapper 32 packs 200 ml cartons in packs of 24 (9,000/h). ABB IRB 660: 180 kg payload, 3.15 m reach. Cases per hour at full speed: 583 + 583 + 375 = 1,540; the robot picks 2 cases per cycle, so 770 cycles/h against a limit of 1,570. ABB supports up to 4 infeed conveyors.',
},
{
  id: 'p5c', p: 4, kicker: 'Zone 6', zone: 'z6',
  title: 'Zone 6 · <em>Utilities</em> keep everything alive',
  cam: { p: [44, 38, -112], t: [12, 3, -56] },
  labels: ['u_boiler', 'u_chiller', 'u_comp', 'u_ro', 'u_ww', 'u_gen', 'u_rack'],
  body: `
  <div class="util">
    <div><b>Steam boiler</b><span>UHT, pasteuriser, cleaning</span></div>
    <div><b>Chiller</b><span>chilled water</span></div>
    <div><b>Air compressors</b><span>valves &amp; actuators</span></div>
    <div><b>Water treatment</b><span>juice &amp; CIP water</span></div>
    <div><b>Wastewater plant</b><span>480 m³ / day</span></div>
    <div><b>Backup generator</b><span>protects sterile zones</span></div>
  </div>
  <div class="wbsline">${TAG('WBS 4.3')} buy · ${TAG('WBS 5.2')} install → ${TAG('D3')} full-load test</div>
  `,
  notes: 'The steam from the chimney is the boiler serving UHT and CIP. Each utility has its own PLC panel linked to the main SCADA. A pipe rack carries steam, water and air into the production hall.',
},
{
  id: 'p5d', p: 4, kicker: 'Control system', zone: 'all',
  title: 'Five levels link <em>every sensor</em> to the business',
  cam: { p: [58, 64, 92], t: [0, 0, -2] }, xray: 1, pulses: true,
  labels: ['i_ctrl'],
  body: `
  <div class="pyr">
    <div class="l4"><b>Level 4 · ERP</b><span>orders &amp; stock</span></div>
    <div class="l3"><b>Level 3 · MES</b><span>OEE, batch records</span></div>
    <div class="l2"><b>Level 2 · SCADA &amp; HMI</b><span>whole-plant view, alarms</span></div>
    <div class="l1 core"><b>Level 1 · PLCs &amp; controllers</b><span>one per machine</span></div>
    <div class="l0 core"><b>Level 0 · Sensors &amp; actuators</b><span>the real world</span></div>
  </div>
  <div class="wbsline">${TAG('WBS 9.1–9.4')} → ${TAG('D7')} every I/O signal checked</div>
  `,
  notes: 'The moving pulses show data flowing from each machine to the control room. Levels 0 and 1 are the mechatronics core. All levels talk over industrial Ethernet (for example PROFINET). MES traceability supports NFSA Decision 16/2022. Level 0 examples: PT100s, flow meters, load cells, cameras, lidar, servos, valves, pumps. D7 also covers alarms, interlocks and e-stops. Hand over to presenter 6.',
},

/* ================================================= 6 · SITE & AREA */
{
  id: 'p6a', p: 5, kicker: 'The site',
  title: '35,000 m² of land, <em>half</em> of it built',
  cam: { p: [0, 360, 70], t: [0, 0, 0] },
  labels: ['s_hall', 's_store', 's_wh', 's_util', 's_ww', 's_lab', 's_admin', 's_workers', 's_gate', 's_silos', 's_green'],
  body: `
  <p class="lead">The layout follows the product: trucks in on the left, pallets out on the right.</p>
  <ul class="bul">
    <li><b>Production hall</b> in the middle</li>
    <li><b>Utilities</b> behind the hall</li>
    <li><b>Admin &amp; workers</b> at the front, away from trucks</li>
    <li><b>Reserved space</b> for a 4th filler</li>
  </ul>
  <div class="facts">
    <div><b>35,000 m²</b><span>land</span></div>
    <div><b>16,700 m²</b><span>built</span></div>
    <div><b>48%</b><span>built ratio</span></div>
  </div>
  `,
  notes: 'Top-down view: follow the material flow from left to right. The rest of the land is truck yards, roads and green space.',
},
{
  id: 'p6b', p: 5, kicker: 'Area plan', wide: true,
  title: 'Where the <em>16,700 m²</em> goes',
  cam: { p: [-150, 105, 175], t: [-20, 4, 20] }, floors: true,
  labels: ['s_admin', 's_workers', 's_lab', 's_gate'],
  body: `
  <div class="areas">
    <div style="--w:100%"><span>Production hall</span><b>6,500</b></div>
    <div style="--w:46.2%"><span>Finished-goods warehouse</span><b>3,000</b></div>
    <div style="--w:30.8%"><span>Raw &amp; packaging store</span><b>2,000</b></div>
    <div style="--w:23.1%"><span>Utilities building</span><b>1,500</b></div>
    <div style="--w:15.4%"><span>Wastewater treatment</span><b>1,000</b></div>
    <div style="--w:15.4%"><span>Administration (2 floors)</span><b>1,000</b></div>
    <div style="--w:10.8%"><span>Workers' facilities</span><b>700</b></div>
    <div style="--w:9.2%"><span>Gate &amp; parking</span><b>600</b></div>
    <div style="--w:6.2%"><span>Quality lab</span><b>400</b></div>
  </div>
  ${LEC('Scope Management', 'The scope statement records <b>assumptions</b>. This is a preliminary estimate.')}
  `,
  notes: 'The admin building opens up to show its two floors of 500 m² each. Real benchmark: a food factory for rent in 10th of Ramadan has a 6,500 m² hall, 1,000 m² admin and 700 m² workers\' building; we started from those three figures. The other rows are our assumptions (warehouse is about 5 days of output). An engineer approves it, Team 4 checks it, and we update it when the layout (WBS 2.2 and 2.5) is approved. Workers\' facilities: lockers, canteen, prayer, clinic.',
},
{
  id: 'p6c', p: 5, kicker: 'Operating needs',
  title: 'What the plant needs <em>every day</em>',
  cam: { p: [118, 82, 22], t: [38, 2, -52] },
  labels: ['u_boiler', 'u_ww', 'u_ro', 'u_gen'],
  body: `
  <div class="needs">
    <div class="e"><b data-count="30600">30,600</b><i>kWh/day</i><span>Electricity</span></div>
    <div class="h"><b data-count="97000">97,000</b><i>kWh/day</i><span>Boiler heat</span></div>
    <div class="w"><b data-count="650">650</b><i>m³/day</i><span>Water</span></div>
    <div class="ww"><b data-count="480">480</b><i>m³/day</i><span>Wastewater</span></div>
  </div>
  <p>Preliminary estimates from published dairy benchmarks. <b>Team 3 prices them.</b></p>
  `,
  notes: 'Numbers are preliminary; Team 3 confirms the tariff. Electricity is about 1.5 MW average. Water range is 400 to 1,000 m³/day, 70 to 75% for cleaning; wastewater is about 74% of water. How we estimated: target output about 269,000 L/day × published benchmarks (18 Irish dairy plants: 114 kWh electricity + 360 kWh heat per m³; Polish dairies: 2.42 L water per L; an Indian dairy study for wastewater). Illustration: 30,600 kWh × EGP 2.33 = about EGP 71,000/day, EGP 21 M/yr. Plus maintenance, 3 guard shifts and cleaning of about 2,700 m² of non-production areas. Hand over to presenter 7.',
},

/* ================================================= 7 · SCOPE STATEMENT */
{
  id: 'p7a', p: 6, kicker: 'Scope statement', f4: true,
  title: 'In scope, and just as important, <em>out</em> of scope',
  cam: { p: [-4, 22, 12], t: [18, 1, -10] }, xray: 1,
  labels: ['i_f4', 'i_f1', 'i_f2'],
  body: `
  <div class="two inout">
    <div class="box in"><h4>✓ In scope</h4>
      <ul><li>Plant design &amp; layout</li><li>Buildings &amp; permits</li><li>All machines: buy, install, program</li><li>Testing &amp; training</li><li>Robot cell &amp; safety</li></ul></div>
    <div class="box out"><h4>✕ Out of scope</h4>
      <ul><li>Farms</li><li>Trucks, sales &amp; marketing</li><li>Other products</li><li><b>A 4th filler</b> (space only)</li><li>Running the plant</li></ul></div>
  </div>
  ${LEC('Scope Management', '<b>Exclusions</b> are part of the scope statement. Say <b>no</b> to gold plating.')}
  `,
  notes: 'Point at the dashed rectangle: space reserved, but the machine is not in our scope. In scope in full: design of the whole plant and machine layout; buildings, utilities and permits; all machines (buy, install, wire, program); robot cell with fences, light curtains and e-stops; PLC, SCADA and MES software; testing every machine and then the whole line; training operators and technicians. Out of scope in full: dairy farms and fruit farms; delivery trucks, sales and marketing; other products such as yoghurt and soft drinks; a 4th filling machine; detailed cost and schedule (Teams 3 and 2); running the factory after handover.',
},
{
  id: 'p7b', p: 6, kicker: 'Deliverables', wide: true,
  title: 'Ten deliverables, each with a <em>proof</em>',
  cam: { p: [250, 150, 160], t: [0, 0, 0] }, orbit: 0.02,
  labels: [],
  body: `
  <table class="tbl dl">
    <thead><tr><th>#</th><th>Deliverable</th><th>Accepted when</th></tr></thead>
    <tbody>
      <tr><td>D1</td><td>Plant design &amp; layout</td><td>sponsor &amp; Tetra Pak approve</td></tr>
      <tr><td>D2</td><td>Permits &amp; food licence</td><td>all issued, incl. NFSA</td></tr>
      <tr><td>D3</td><td>Buildings &amp; utilities</td><td>full-load test passed</td></tr>
      <tr><td>D4</td><td>Process machines</td><td>sterilisation tests pass</td></tr>
      <tr><td>D5</td><td>Filling machines</td><td>rated speed for 4 h</td></tr>
      <tr><td>D6</td><td>Robotics</td><td>8 h with no faults</td></tr>
      <tr><td>D7</td><td>Control system</td><td>every I/O checked</td></tr>
      <tr><td>D8</td><td>Trained staff</td><td>operators pass tests</td></tr>
      <tr><td>D9</td><td>Final performance test</td><td>72 h at ≥ 85% OEE</td></tr>
      <tr class="hl"><td>D10</td><td>Handover file</td><td>D1–D9 accepted</td></tr>
    </tbody>
  </table>
  ${LEC('Scope Management', '<b>Verify Scope</b>: tool = inspection, output = accepted deliverables.')}
  `,
  notes: 'Read two or three rows, not all ten. Each row is something we inspect. WBS and proof for each: D1 WBS 2.1-2.5, signed approval. D2 WBS 3.1-3.7, copies of permits. D3 WBS 5.1-5.2, snag list closed, occupancy certificate, inspection report. D4 WBS 6.1-6.3, SAT reports, sensors calibrated. D5 WBS 7.1-7.3, FAT and SAT with sterile cartons. D6 WBS 8.1-8.4, safety devices tested, safety record. D7 WBS 9.1-9.4, signed I/O list, interlocks and e-stops tested. D8 WBS 10.4, certificates. D9 WBS 10.1-10.3, zero non-sterile, signed report. D10 WBS 10.5, drawings, manuals and spares, handover certificate.',
},
{
  id: 'p7c', p: 6, kicker: 'Acceptance rule',
  title: 'The plant is accepted only after <em>72 hours</em>',
  cam: { p: [58, 38, 58], t: [8, 1, -2] }, xray: 1, zone: 'all',
  labels: [],
  body: `
  <div class="clock"><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg"/></svg><b><span id="hrs">72</span><small>hours</small></b></div>
    <div class="cl-r">
      <div><b>≥ 85% OEE</b><span>on average</span></div>
      <div><b>0</b><span>non-sterile cartons</span></div>
      <div><b>100%</b><span>safety functions pass</span></div>
    </div>
  </div>
  <div class="chain"><span>D1</span><span>D2</span><span>D3</span><span>D4</span><span>D5</span><span>D6</span><span>D7</span><span>D8</span><span class="d9">D9</span><i></i><span class="d10">D10 ✍</span></div>
  ${LEC('Scope Management', 'Product scope and project scope are both checked by the 72-hour test.')}
  `,
  notes: 'This is the finish line of the whole project. 85% OEE is about 391,000 cartons per 20-hour day. D1 to D9 must all be accepted; then the client signs the handover certificate (D10). WBS 1 (management) and WBS 4 (buying) support every deliverable. Product scope completion is measured against the product requirements; project scope completion against the project management plan.',
},
{
  id: 'p7d', p: 6, kicker: 'Permits & laws', wide: true,
  title: 'Nine steps to a <em>legal</em> factory',
  cam: { p: [-2600, 2300, 3600], t: [0, 0, 0] },
  labels: ['c_site'],
  body: `
  <div class="permits">
    <div><i>1</i><b>Land &amp; company</b></div>
    <div><i>2</i><b>Design files</b></div>
    <div><i>3</i><b>Building permit</b></div>
    <div><i>4</i><b>Environment</b></div>
    <div><i>5</i><b>Fire safety</b></div>
    <div><i>6</i><b>Industrial licence</b></div>
    <div><i>7</i><b>Occupancy</b></div>
    <div class="key"><i>8</i><b>Food licence · NFSA</b></div>
    <div><i>9</i><b>Power &amp; water</b></div>
  </div>
  <div class="laws">
    <div><b>Law 1 / 2017</b><span>created NFSA</span></div>
    <div><b>Res. 412 / 2019</b><span>licensing rules</span></div>
    <div><b>Dec. 16 / 2022</b><span>traceability → MES</span></div>
  </div>
  `,
  notes: 'Without step 8 we cannot sell a single carton (goal 5). Authorities: 1 zone / investment authority; 2 our engineering office; 3 city / governorate; 4 EEAA, Law 4 / 1994; 5 Civil Protection; 6 IDA, Law 15 / 2017; 7 site authority; 8 NFSA; 9 utility companies. Typical order; the authorities may change it, and Team 2 sets the duration of each step. Step 9 is our own addition. Built by WBS 3.1-3.7 to give D2. Hand over to Marc, who comes back for the WBS, stakeholders, risks and the wrap-up.',
},

/* ================================================= 8 · WBS, STAKEHOLDERS, RISKS, HANDOFF */
{
  id: 'p8a', p: 0, kicker: 'Work Breakdown Structure', wide: true,
  title: '10 tasks · <em>40 work packages</em>',
  cam: { p: [-70, 300, 250], t: [0, 0, 0] },
  labels: [],
  body: `
  <div class="wbs">
    <div class="root">NileFresh Automated Plant</div>
    <div class="tasks">
      <div><b>1</b> Project management</div>
      <div><b>2</b> Engineering design</div>
      <div><b>3</b> Permits &amp; licences</div>
      <div><b>4</b> Buying equipment</div>
      <div><b>5</b> Buildings &amp; utilities</div>
      <div class="m"><b>6</b> Process machinery</div>
      <div class="m"><b>7</b> Filling machines</div>
      <div class="m"><b>8</b> End-of-line robotics</div>
      <div class="m"><b>9</b> Automation &amp; controls</div>
      <div><b>10</b> Testing &amp; handover</div>
    </div>
  </div>
  ${LEC('Scope Management', 'The WBS is the foundation. <b>If it is not in the WBS, it does not need to be done.</b>')}
  `,
  notes: 'Tasks 6 to 9 (highlighted) are the machinery work. Every package has an output we can check. Lecture 1: Program, Project, Task, Work package, Work unit; our WBS follows project, task, work package. Packages: 1 = 1.1 scope baseline, 1.2 reports, 1.3 change control. 2 = 2.1 P&IDs, 2.2 layout, 2.3 electrical, 2.4 building, 2.5 area plan. 3 = 3.1 land to 3.7 utilities. 4 = 4.1 Tetra Pak, 4.2 robot & AGVs, 4.3 utilities, 4.4 shipping. 5 = 5.1 civil works, 5.2 utility installation. 6 = 6.1 intake, 6.2 processing, 6.3 aseptic & CIP. 7 = 7.1 FAT, 7.2 install F1-F3, 7.3 caps, straws, accumulators. 8 = 8.1 packers, 8.2 robot cell & safety, 8.3 programming, 8.4 AGVs. 9 = 9.1 panels, 9.2 PLC, 9.3 SCADA/MES, 9.4 I/O & safety tests. 10 = 10.1 SAT, 10.2 trials, 10.3 72-h test, 10.4 training, 10.5 handover. The WBS is also the basis for estimating, staffing, risk and network diagrams.',
},
{
  id: 'p8b', p: 0, kicker: 'Stakeholders',
  title: 'Four parties, four <em>definitions of success</em>',
  cam: { p: [110, 42, 210], t: [-10, 4, 30] },
  labels: ['s_admin', 's_gate'],
  body: `
  <div class="stake">
    <div><b>NileFresh board</b><small>client</small><span>on time, on budget</span></div>
    <div><b>Team &amp; suppliers</b><small>Tetra Pak · ABB</small><span>clear scope, few changes</span></div>
    <div><b>Regulators</b><small>NFSA · EOS · city</small><span>safe food, legal factory</span></div>
    <div><b>The public</b><small>consumers · workers</small><span>safe products, jobs</span></div>
  </div>
  ${LEC('Lecture 1', 'The four <b>parties-at-interest</b> each define success differently. A clear scope lowers conflict.')}
  `,
  notes: 'These four groups are the four stakeholder types from Lecture 1: client, parent organization, project team and the public. The public includes consumers, workers and neighbours (jobs, no pollution).',
},
{
  id: 'p8c', p: 0, kicker: 'Top risks',
  title: 'Five risks, and <em>scope creep</em> is one of them',
  cam: { p: [58, 14, 16], t: [44, 1.5, 1] }, xray: 1, zone: 'z5',
  labels: ['i_robot'],
  body: `
  <table class="tbl risk">
    <thead><tr><th>Risk</th><th>What we do</th></tr></thead>
    <tbody>
      <tr><td>Fillers arrive late</td><td>order in month 1</td></tr>
      <tr><td>Food licence late</td><td>involve NFSA early</td></tr>
      <tr><td>Exchange rate moves</td><td>fix prices in contracts</td></tr>
      <tr><td>Robot / PLC integration</td><td>simulate first</td></tr>
      <tr class="hl"><td>Scope creep</td><td><b>every change goes through Team 1</b></td></tr>
    </tbody>
  </table>
  ${LEC('Control Scope', '<b>Change control</b> and <b>variance analysis</b> give change requests, logged in WBS 1.3.')}
  `,
  notes: 'Scope creep is the risk our team owns directly. Effects: late fillers slip the whole project (late-delivery penalty in the contract); a late food licence means we cannot sell; exchange rate makes imported machines cost more; poor integration means the line misses speed; scope creep means more time and cost (new products).',
},
{
  id: 'p8d', p: 0, kicker: 'Handoff', wide: true,
  title: 'Our scope is the <em>baseline</em> for every team after us',
  cam: { p: [330, 220, -250], t: [0, 0, 0] }, orbit: 0.03,
  labels: [],
  body: `
  <div class="relay">
    <div class="t1"><i>T1</i><b>Scope</b><span>this document</span></div>
    <div class="t2"><i>T2</i><b>Time</b><span>40 work packages</span></div>
    <div class="t3"><i>T3</i><b>Cost</b><span>machine list, areas</span></div>
    <div class="t4"><i>T4</i><b>Resources</b><span>capacity, 20 h/day</span></div>
    <div class="t5"><i>T5</i><b>Quality</b><span>specs, D1–D10</span></div>
  </div>
  <div class="rulebar">Do not change the scope: <b>send changes to Team 1.</b></div>
  ${LEC('Scope Management', 'The <b>scope baseline</b> = scope statement + WBS + WBS dictionary.')}
  `,
  notes: 'Close the content, then go to the thank-you slide. What each team gets and builds: T2 gets 40 work packages, an 18-month target and long-lead machines, and builds durations, dependencies, network diagram, critical path, Gantt. T3 gets the machine list, area plan, operating needs and land price, and builds cost per package, budget and reserve, S-curve, earned value. T4 gets capacity, 40 machines and 20 h/day, and checks land size, staff per shift, suppliers, levelling. T5 gets product specs, D1 to D10 and regulators, and builds the quality plan, HACCP, test plans, audits. Each team starts from Part A.',
},

/* ------------------------------------------------------------------ CLOSING */
{
  id: 'end', p: -1, hero: true, closing: true,
  cam: { p: [-300, 190, 300], t: [0, 0, 0] }, orbit: 0.045, xray: 0,
  labels: [],
  body: '',
  notes: 'Questions.',
},
];
