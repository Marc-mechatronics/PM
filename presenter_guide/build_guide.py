# Builds NileFresh_Presenter_Guide_v2.pdf (+ .txt for WhatsApp). Plain black & white. Run: python presenter_guide/build_guide.py
import re, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
def en(s):
    s = s.replace(']] · [[', ' · ')
    return re.sub(r'\[\[(.+?)\]\]', r'<span class="en" dir="ltr">\1</span>', s)
def plain(s): return re.sub(r'</?b>', '', re.sub(r'\[\[(.+?)\]\]', r'\1', s))

# each slide: (global slide no., title on screen, what is on the screen, what to say)
P = [
 dict(name='Marc Emad', code='922230075', phase='Project & Goals', slides=[
  (1, 'Title', '[[NileFresh · Team 1 · Scope]]، اسم الجامعة والمادة.',
      'قدّم نفسك والفريق: "إحنا [[Team 1]]، فريق الـ [[Scope]] في مادة [[Project Management]] مع [[Dr. Nariman]]. المشروع اسمه [[NileFresh]]."'),
  (2, 'One factory. Two products. Zero manual handling.', '[[Client: NileFresh Foods]] · [[UHT milk & juice]] · [[Intake → robot palletiser]] · [[Tetra Pak · ABB]]. وتحتهم: المشروع [[Starts]] لما الـ board يوافق على الـ scope و[[Ends]] بعد نجاح الـ [[72-hour test]].',
      'الـ [[project]] مؤقت وبيطلّع حاجة [[unique]] (من [[Lecture 1]]). إحنا بنبني المصنع ونسلّمه، مش بنشغّله: ده حدود المشروع.'),
  (3, 'Four parties, four definitions of success', '4 أطراف: [[NileFresh board]] · [[Team & suppliers]] · [[Regulators]] · [[The public]]، وتحت كل واحد معنى النجاح عنده.',
      'كل طرف شايف النجاح بشكل مختلف: الـ board عايز [[on time, on budget]]، المورّدين عايزين [[clear scope]]، والجهات عايزة [[safe food]]. الـ scope الواضح بيقلل الخلاف بينهم.'),
  (4, 'Where: 10th of Ramadan City', 'خريطة، و[[55 km]] القاهرة · [[70 km]] Ismailia · [[120 km]] Ain Sokhna · مزارع Sharqia جنبنا. تحت: [[35,000 m²]] أرض و[[16,700 m²]] مبني.',
      'مدينة صناعية على طريق القاهرة–الإسماعيلية: قريبة من السوق الكبير (القاهرة) ومن الموانئ ومن اللبن والبرتقال (الشرقية).'),
  (5, 'We scored the alternatives', 'جدول [[weighted scoring]]: 6 معايير وأوزانها، و4 مدن. الإجمالي: [[10th of Ramadan 83]] · [[6th of Oct. 74.8]] · [[Sadat 68.3]] · [[Sokhna 58.8]].',
      'اشرح صف واحد، وبعدها الإجمالي: الأوزان بتتجمع 100%، بنضرب كل درجة في وزنها ونجمع. الأعلى كسب ([[83]]). ده [[tool]] من محاضرة الـ [[Scope Management]].'),
  (6, 'Six goals that define success', '6 أرقام: [[460,000]] carton/day · [[≥ 85% OEE]] · [[0 non-sterile]] · [[0 manual handling]] · [[NFSA licence]] · [[On plan]] time & cost.',
      'كل هدف رقم ينفع يتقاس ([[measurable]]، من محاضرة الـ [[MBO]]). بعد كده سلّم لـ [[Ahmed Hossam]]: "إزاي بنتحكم في الـ scope؟"'),
 ], terms=[('Weighted scoring','أوزان تتجمع 100%، تضرب وتجمع، الأعلى يكسب'),('OEE','كفاءة الماكينات الفعلية'),('NFSA','هيئة سلامة الغذاء'),
           ('Stakeholders','الأطراف أصحاب المصلحة'),('Project','مؤقت وبيطلّع حاجة [[unique]]'),('Measurable goals','أهداف كلها أرقام')]),

 dict(name='Ahmed Hossam Abdelaziz', code='922240012', phase='Scope Management & Capacity', slides=[
  (7, 'All the work, and only the work', 'مثلث: [[TIME · T2]] و[[COST · T3]] و[[QUALITY · T5]] والـ [[SCOPE]] في النص. 3 نقط: [[Scope creep]] · [[Gold plating]] · بنقول [[no]] لأي شغل بره الـ charter.',
      'الـ [[scope]] هو أول ضلع: غيّر ضلع والتانيين يتحركوا ([[triple constraint]]). [[Scope creep]] = الشغل يكبر والوقت والفلوس لأ. [[Gold plating]] = إضافات محدش طلبها.'),
  (8, 'How we used the six scope processes', '6 مربعات: [[1 Plan scope · 2 Collect requirements · 3 Define scope · 4 Create WBS · 5 Verify scope · 6 Control scope]]. وتحتهم: [[Product scope]] و[[Project scope]].',
      'عدّي على الـ 6 بسرعة واربط كل واحد بمكانه في الـ document (مثلاً [[WBS]] = [[10 tasks, 40 packages]]). الـ [[product scope]] = المنتج نفسه، والـ [[project scope]] = الشغل اللي بيوصّلنا له.'),
  (9, 'Four products, no fridge needed', '4 منتجات: [[Milk 3.0% · 1 L · 6 months]] · [[Milk 1.5% · 1 L · 6 months]] · [[Orange juice · 1 L, 200 ml · 9 months]] · [[Mango juice · 1 L, 200 ml · 9 months]].',
      'ده الـ [[product scope]]: نسبة الدهون والحجم والـ [[shelf life]]. العلبة [[Tetra Brik Aseptic]] معقّمة، فالمنتج بيتخزن في درجة حرارة الغرفة من غير تلاجة.'),
  (10, 'The fillers set the speed: 460,000 a day', 'جدول: [[F1 milk 1 L: 7,000/h]] · [[F2 juice 1 L: 7,000/h]] · [[F3 juice 200 ml: 9,000/h]]. الإجمالي [[23,000/h = 460,000/day]]، وعند 85% [[391,000]]. وتحت: [[277 tonnes/day]] · [[117 M cartons/year]].',
      'الـ [[fillers]] أبطأ حلقة في الخط، فهم اللي بيحدّدوا سرعة المصنع كله. [[23,000/h]] × [[20 h]] في اليوم = [[460,000]]. بعد كده سلّم لـ [[Ahmed Mohamed Ahmed]]: "إزاي الرقم ده بيتحول لخطوط إنتاج؟"'),
 ], terms=[('Triple constraint','[[Time · Cost · Quality]]: غيّر ضلع التانيين يتحركوا'),('Scope creep','شغل زيادة داخل من غير تحكم'),('Gold plating','إضافات محدش طلبها'),
           ('Product scope','المنتج نفسه'),('Project scope','الشغل اللي بيوصّلنا للمنتج'),('Filler','ماكينة التعبئة')]),

 dict(name='Ahmed Mohamed Ahmed Mohamed', code='922240027', phase='Production Line', slides=[
  (11, 'From the whiteboard to two process lines', 'شريط: [[Processing → Filling → Tetra Pak]]. 3 مربعات: [[Milk line]] ([[reception → UHT → aseptic tank → F1]]) · [[Juice line]] ([[blend → pasteurise → aseptic tank → F2 + F3]]) · [[Shared packing]].',
      'كل منتج بيحدد عمليته ([[product analysis]]): اللبن محتاج [[UHT]] والعصير [[pasteurise]]. فعندنا خطين، وبيتقابلوا في الـ [[shared packing]] بس. أشّر على الـ particles: [[أبيض = لبن]]، [[أخضر = عصير]].'),
  (12, 'The milk line: from tanker to F1', '5 خطوات: [[Reception]] · [[Standardise & homogenise]] · [[UHT 137 °C for 4 s]] · [[Aseptic tank]] · [[Filler F1]]. وتحت: [[8,000 L/h]] UHT · [[123,000 L]] raw milk/day.',
      'من التانكر للـ filler. الـ [[UHT]] = [[137 °C]] لمدة [[4 s]]: ده اللي بيخلّي اللبن يعيش 6 شهور من غير تلاجة. الـ [[aseptic tank]] [[buffer]] معقّم قبل التعبئة.'),
  (13, 'The juice line: one tank, two fillers', '5 خطوات: [[Dissolve & blend]] · [[Deaerate]] · [[Pasteurise]] · [[Aseptic tank]] · [[F2 + F3]]. وتحت: [[10,000 L/h]] pasteuriser · [[2 flavours: orange · mango]].',
      'العصير [[high-acid]] فالـ [[pasteurise]] يكفي. الـ [[deaerate]] بيشفط الهوا. والمميز: تانك [[aseptic]] واحد بيغذّي [[filler]] 1 لتر و[[filler]] 200 ml مع بعض.'),
  (14, 'Milk and juice never share a pipe', 'قاعدة: [[LOW-ACID Milk ✕ HIGH-ACID Juice]]. وتحتها: [[One palletising robot]] · [[One ambient warehouse]] · [[CIP stations]].',
      'اللبن والعصير ماينفعش يتشاركوا مواسير ([[food safety]])، بيتقابلوا بعد ما العلبة تتقفل. الـ [[CIP]] بينضّف المواسير من غير فكّها. ده [[constraint]] في الـ [[scope statement]]. سلّم لـ [[Ahmed Mohamed Sobhy]]: "تعالوا ندخل المصنع."'),
 ], terms=[('UHT','تسخين عالي جداً بيعقّم اللبن'),('Pasteurise','تسخين أخف، يكفي للعصير'),('Homogenise','تكسير الدهون لقطرات صغيرة'),
           ('Aseptic tank','تانك معقّم [[buffer]] قبل التعبئة'),('CIP','[[Clean-In-Place]]: تنضيف المواسير من غير فكّها'),('Low / High acid','اللبن [[low-acid]]، العصير [[high-acid]]')]),

 dict(name='Ahmed Mohamed Sobhy Mostafa', code='922240031', phase='Machinery · Zones 1–3', slides=[
  (15, '≈ 40 machines · 6 zones · 1 control system', '6 zones: [[1 Raw material intake · 2 Processing · 3 Aseptic storage & cleaning · 4 Filling · 5 End of line & robots · 6 Utilities]]. وتحتهم: كل ماكينة فيها [[sensors]] و[[actuators]] متوصلين بـ [[PLC]] وواحد [[SCADA]].',
      'قسّمنا المصنع لـ 6 [[zones]] بترتيب رحلة المنتج ([[decomposition]]). أشّر على كل [[zone]] من الشمال لليمين. كل [[zone]] بتتحول لـ [[work packages]] في الـ [[WBS]].'),
  (16, 'Zone 1 · Raw material intake', 'جدول: [[Tanker unloading pump: flow meter · VFD motor]] · [[Plate cooler: PT100 · control valve]] · [[Raw milk silos ×3: radar level · agitator]] · [[Juice mixing tanks ×2: load cells · Brix sensor]]. تحت: [[WBS 6.1 → D4]].',
      'لكل ماكينة قول وظيفتها و[[sensor]] واحد و[[actuator]] واحد: الطلمبة بتشفط اللبن، المبرّد بيبرّده، الـ silos بتخزّنه، وتانكات الخلط بتذوّب الـ concentrate. بتتقبل بـ [[SAT]].'),
  (17, 'Zone 2 · Processing', 'جدول: [[Separator]] · [[Homogeniser]] · [[UHT unit]] ([[137 °C, 4 s]]) · [[Deaerator]] · [[Pasteuriser]]، وجنب كل واحد وظيفته. تحت: [[WBS 6.2 → D4]].',
      'ده قلب المعالجة: الـ [[separator]] بيضبط الدهون، الـ [[homogeniser]] بيكسّرها، الـ [[UHT]] بيعقّم، والـ [[deaerator]] والـ [[pasteuriser]] للعصير. لو اللبن ماوصلش [[137 °C]] الـ [[valve]] بيرجّعه.'),
  (18, 'Zone 3 · Aseptic storage & cleaning', 'جدول: [[Aseptic tanks ×2]] · [[CIP stations ×2]]. نقطتين: [[Why a buffer?]] و[[CIP = Clean-In-Place]]. تحت: [[WBS 6.3 → D4]].',
      'الـ [[buffer]] معمول عشان لو الـ filler وقف المنتج يفضل معقّم. والـ [[CIP]] بينضّف المواسير من غير فكّها وفي [[sensor]] بيأكّد الشطف. سلّم لـ [[Ahmed Emad Eldin]]: "بعد التخزين تيجي التعبئة."'),
 ], terms=[('Sensor','بيقيس: [[flow meter · PT100 · radar level · load cell]]'),('Actuator','بينفّذ: [[valve · pump · VFD motor]]'),('PLC','الكمبيوتر الصناعي لكل ماكينة'),
           ('SCADA','شاشة مراقبة وتحكم للمصنع كله'),('SAT','[[Site Acceptance Test]]: اختبار الاستلام في الموقع'),('Decomposition','تقسيم المشروع لأجزاء أصغر')]),

 dict(name='Ahmed Emad Eldin Mohamed', code='922240024', phase='Machinery · Zones 4–6 & Control', slides=[
  (19, 'Zone 4 · Filling: 23,000 cartons an hour', 'جدول: [[F1 A3/Flex milk 1 L 7,000/h]] · [[F2 A3/Flex juice 1 L 7,000/h]] · [[F3 A3/Compact Flex juice 200 ml 9,000/h]] · [[Caps · straws · accumulators]]. تحت: [[WBS 7.1–7.3 → D5]].',
      'كل [[filler]] بيعقّم الورق ويطويه ويملّاه ويقفله ([[sterilise · fold · fill · seal]]). ده أغلى جزء في المصنع وهو اللي بيحدد الـ [[capacity]]. الـ [[D5]] بيتقبل لما يشتغل بالسرعة المقررة 4 ساعات.'),
  (20, 'Zone 5 · One robot stacks everything', '4 نقط: [[Packers]] · [[Checkweigher + camera]] · [[ABB IRB 660]] · [[3 AGVs]]. ومربع: [[Needed 770 cycles/h]] · [[Robot limit 1,570]] · [[49% used]].',
      'الكراتين بتتحط في صناديق، الـ [[checkweigher]] بيرفض الغلط، والـ [[robot]] بيرصّها على [[pallets]] والـ [[AGVs]] بتنقلها للمخزن. ليه [[robot]] واحد كفاية؟ لأن المطلوب [[770]] والحد [[1,570]]، يعني [[49%]] بس.'),
  (21, 'Zone 6 · Utilities keep everything alive', '6 مربعات: [[Steam boiler]] · [[Chiller]] · [[Air compressors]] · [[Water treatment]] · [[Wastewater plant 480 m³/day]] · [[Backup generator]]. تحت: [[WBS 4.3 · 5.2 → D3]].',
      'من غير الـ [[utilities]] مفيش مصنع: البخار للـ [[UHT]] والـ [[CIP]]، والهوا المضغوط للـ [[valves]]، والـ [[generator]] بيحمي المناطق المعقّمة.'),
  (22, 'Five levels link every sensor to the business', 'هرم: [[Level 4 ERP]] · [[Level 3 MES]] · [[Level 2 SCADA & HMI]] · [[Level 1 PLCs]] · [[Level 0 Sensors & actuators]]. تحت: [[WBS 9.1–9.4 → D7]].',
      'ابدأ من تحت: الـ [[sensors]] بتقيس، الـ [[PLCs]] بتتحكم، الـ [[SCADA]] بيراقب، الـ [[MES]] بيحسب الـ [[OEE]] والـ [[traceability]]، والـ [[ERP]] للطلبات. سلّم لـ [[Ahmed Abdelfattah]]: "المصنع جوّه، تعالوا نشوف الأرض."'),
 ], terms=[('Checkweigher','ميزان بيرفض الكراتين الغلط'),('AGV','[[Automated Guided Vehicle]]: عربية بدون سواق'),('Utilities','بخار، مياه مبرّدة، هوا مضغوط، مياه'),
           ('HMI','شاشة المشغّل'),('MES','بيحسب [[OEE]] وبيسجّل كل [[batch]] ([[traceability]])'),('ERP','الطلبات والمخزون')]),

 dict(name='Ahmed Abdelfattah Sayed', code='922240020', phase='Site, Area & Permits', slides=[
  (23, '35,000 m² of land, half of it built', '4 نقط: [[Production hall]] في النص · [[Utilities]] ورا · [[Admin & workers]] قدّام · [[Reserved space for a 4th filler]]. وأرقام: [[35,000 m²]] · [[16,700 m²]] · [[48%]].',
      'الـ [[layout]] ماشي مع المنتج: الشاحنات تدخل من الشمال والـ [[pallets]] تخرج يمين. الـ [[admin]] قدّام وبعيد عن الشاحنات. فاضل مكان محجوز لـ [[4th filler]] مش داخل في الـ scope.'),
  (24, 'Where the 16,700 m² goes', 'أعمدة: [[Production hall 6,500]] · [[Warehouse 3,000]] · [[Raw & packaging store 2,000]] · [[Utilities 1,500]] · [[Wastewater 1,000]] · [[Admin 1,000]] · [[Workers 700]] · [[Gate & parking 600]] · [[Quality lab 400]].',
      'ابدأ بالأكبر ([[hall]]) وبعدها الـ [[warehouse]]. قول إنه [[preliminary estimate]] مبني على [[assumptions]] وأرقام مصنع حقيقي للإيجار في العاشر، وهنحدّثه لما الـ [[layout]] يتعتمد.'),
  (25, 'What the plant needs every day', '4 أرقام: [[30,600 kWh/day]] Electricity · [[97,000 kWh/day]] Boiler heat · [[650 m³/day]] Water · [[480 m³/day]] Wastewater.',
      'احتياجات التشغيل اليومية من [[benchmarks]] منشورة لمصانع ألبان. أرقام مبدئية، و[[Team 3]] هي اللي هتسعّرها.'),
  (26, 'Nine steps to a legal factory', '9 خطوات: [[Land & company · Design files · Building permit · Environment · Fire safety · Industrial licence · Occupancy · Food licence NFSA · Power & water]]. و3 قوانين: [[Law 1/2017]] · [[Res. 412/2019]] · [[Dec. 16/2022]].',
      'من غير الخطوة 8 ([[Food licence · NFSA]]) مفيش علبة تتباع. و[[Dec. 16/2022]] بيطلب [[traceability]] وده سبب الـ [[MES]]. سلّم لـ [[Ahmed Osama]]: "كل ده ممكن يكبر، فإيه جوه الـ scope وإيه بره؟"'),
 ], terms=[('Built-up area','المساحة المبنية'),('Layout','ترتيب المباني على الأرض'),('Assumption','افتراض مسجّل في الـ [[scope statement]]'),
           ('Preliminary estimate','تقدير مبدئي'),('Benchmark','أرقام منشورة لمصانع ألبان مشابهة'),('NFSA licence','رخصة بيع الأغذية')]),

 dict(name='Ahmed Osama Ahmed', code='922240006', phase='Scope Statement & WBS', slides=[
  (27, 'In scope, and just as important, out of scope', 'عمودين: [[In scope]]: design & layout · buildings & permits · all machines · testing & training · robot cell. [[Out of scope]]: farms · trucks, sales & marketing · other products · [[4th filler (space only)]] · running the plant.',
      'الـ [[scope statement]] بيقول إيه جوه وإيه بره. الـ [[exclusions]] بتحمي المشروع من [[scope creep]] و[[gold plating]]: عشان كده بنقول [[no]] للـ 4th filler.'),
  (28, '10 tasks · 40 work packages', 'شجرة الـ [[WBS]]: الجذر [[NileFresh Automated Plant]] و10 [[tasks]] (6 لـ 9 ملوّنين: الماكينات). وتحتهم: [[send changes to Team 1]].',
      'الـ [[WBS]] هو الأساس: لو الحاجة مش فيه مش هنعملها. الـ [[scope baseline]] = [[scope statement + WBS + WBS dictionary]]، وكل الـ teams بعدنا بتبدأ منه.'),
  (29, 'Ten deliverables, each with a proof', 'جدول: [[D1]] Plant design → [[D2]] Permits → [[D3]] Buildings → [[D4]] Process machines → [[D5]] Filling → [[D6]] Robotics → [[D7]] Control → [[D8]] Trained staff → [[D9]] Final test → [[D10]] Handover file. وعمود [[Accepted when]].',
      'اقرا 2 أو 3 صفوف بس. كل [[deliverable]] له [[acceptance criteria]] (إثبات قبول)، وده الـ [[Verify Scope]] من المحاضرة: [[inspection]].'),
  (30, 'The plant is accepted only after 72 hours', 'ساعة [[72 hours]] ومعاها: [[≥ 85% OEE]] · [[0 non-sterile]] · [[100% safety functions pass]]. وسلسلة [[D1 → D9]] ثم [[D10]].',
      'ده خط نهاية المشروع: كل [[D1]] لـ [[D9]] لازم يتقبلوا، وبعدين العميل يمضي [[D10]] ([[handover certificate]]). اختم واشكر الدكتورة: "[[Questions]]؟"'),
 ], terms=[('Scope statement','وثيقة بتقول إيه جوه وإيه بره'),('Exclusions','اللي بره الـ [[scope]]'),('Work package','أصغر وحدة شغل في الـ [[WBS]]'),
           ('Deliverable','ناتج لازم يتسلّم ويتقبل'),('Scope baseline','[[statement + WBS + dictionary]]'),('Handover certificate','[[D10]]: العميل يمضي')]),
]
GLOSS = [('Scope','اللي المشروع هيسلّمه وبس'),('WBS','تقسيم الشغل: [[10 tasks · 40 packages]]'),('OEE','كفاءة الماكينات الفعلية، الهدف [[≥ 85%]]'),
 ('UHT','[[137 °C]] لمدة [[4 s]]: لبن من غير تلاجة'),('Filler','ماكينة تعبئة، 3 منهم = [[460,000 / day]]'),('CIP','تنضيف المواسير من غير فكّها'),
 ('PLC / SCADA','تحكم الماكينة / مراقبة المصنع'),('NFSA','هيئة سلامة الغذاء، الرخصة لازم'),('Deliverable','ناتج بإثبات قبول [[D1 → D10]]'),('Scope creep','شغل زيادة داخل من غير تحكم')]

def block(i, p):
    n = len(p['slides'])
    pts = ' · '.join(f'{k}' for k in range(1, n + 1))
    sl = ''
    for k, (no, title, screen, say) in enumerate(p['slides'], 1):
        sl += f'''<div class="sl"><div class="t"><span class="k">{k}</span> <b class="en" dir="ltr">Slide {no} — {title}</b></div>
<div><u>على الشاشة:</u> {en(screen)}</div><div><u>قول:</u> {en(say)}</div></div>'''
    terms = ''.join(f'<div><b class="en" dir="ltr">{a}</b> = {en(b)}</div>' for a, b in p['terms'])
    first, last = p['slides'][0][0], p['slides'][-1][0]
    return f'''<section class="blk">
<h2><span class="en" dir="ltr">{i}. {p['name']}</span> <small class="en" dir="ltr">{p['code']} · {p['phase']}</small></h2>
<p class="intro">{en(f"إنت هتتكلم في <b>{n} نقط</b> ([[{pts}]]). كل نقطة = [[slide]] واحدة، من [[slide {first}]] لحد [[slide {last}]].")}</p>
{sl}
<h4>الكلمات</h4><div class="terms">{terms}</div></section>'''

rows = ''.join(f'<tr><td>{i}</td><td class="en" dir="ltr">{p["name"]}</td><td class="en" dir="ltr">{p["phase"]}</td><td class="en" dir="ltr">{p["slides"][0][0]}–{p["slides"][-1][0]}</td></tr>' for i, p in enumerate(P, 1))
gl = ''.join(f'<div><b class="en" dir="ltr">{a}</b> = {en(b)}</div>' for a, b in GLOSS)
HTML = f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>NileFresh · Presenter Guide</title><style>
@page {{ size:A4; margin:14mm 15mm }}
* {{ box-sizing:border-box; margin:0; padding:0 }}
html {{ font-family:'Segoe UI',Tahoma,sans-serif; color:#000; font-size:10.6pt; line-height:1.55 }}
.en {{ unicode-bidi:isolate }}
h1 {{ font-size:19pt; margin-bottom:1mm }} .sub {{ color:#444; margin-bottom:4mm }}
table {{ width:100%; border-collapse:collapse; margin:2mm 0 5mm }} th,td {{ border:1px solid #999; padding:1.4mm 2.5mm; text-align:start }} th {{ background:#eee }}
.blk {{ page-break-before:always }}
h2 {{ font-size:14pt; border-bottom:2px solid #000; padding-bottom:1.5mm }} h2 small {{ font-size:9.5pt; font-weight:400; color:#444; margin-inline-start:3mm }}
.intro {{ margin:2.5mm 0 1mm }}
.sl {{ border-bottom:1px dashed #999; padding:2.2mm 0 2.4mm }} .sl div+div {{ margin-top:.8mm }}
.t {{ font-size:11pt }} .k {{ display:inline-block; width:6mm; height:6mm; line-height:6mm; text-align:center; border:1.5px solid #000; border-radius:50%; font-weight:700; font-size:9.5pt }}
u {{ text-decoration:none; font-weight:700 }}
h4 {{ font-size:10.5pt; margin:3mm 0 1mm }}
.terms {{ display:grid; grid-template-columns:1fr 1fr; gap:.8mm 6mm; font-size:10pt }}
.note {{ margin-top:4mm; font-size:10.3pt }}
</style></head><body>
<h1>NileFresh · Team 1 (Scope) — Presenter Guide</h1>
<div class="sub" dir="ltr">Project Management · Helwan National University · Dr. Nariman</div>
<p>{en("مشروعنا مصنع [[UHT milk & juice]] أوتوماتيك بالكامل في [[10th of Ramadan City]]. شغلنا إحنا الـ [[Scope]]: إيه اللي المشروع هيسلّمه. بنبني المصنع ونسلّمه، مش بنشغّله.")}</p>
<table><thead><tr><th>#</th><th dir="ltr">Presenter</th><th dir="ltr">Phase</th><th dir="ltr">Slides</th></tr></thead><tbody>{rows}</tbody></table>
<p><b>إزاي تقرا الدليل:</b></p>
<p>{en("كل مقدّم له صفحة. نقطة [[1]] و[[2]] و[[3]] و[[4]] في صفحتك هي نفس الـ [[slides]] بتاعتك بالترتيب. لكل نقطة: <b>على الشاشة</b> = المكتوب فعلاً على الـ slide، و<b>قول</b> = اللي تشرحه وليه موجود.")}</p>
<p class="note">{en("في الـ presentation: [[N]] بيفتح الـ speaker notes، و[[1]] لحد [[7]] بينقلك لأول slide للمقدّم، و[[F]] fullscreen. كل slide فيها مربع [[Lecture]]: قوله بجملة واحدة.")}</p>
{''.join(block(i, p) for i, p in enumerate(P, 1))}
<section class="blk"><h2>الكلمات اللي كل الفريق لازم يعرفها <small class="en" dir="ltr">Team glossary</small></h2><div class="terms" style="margin-top:3mm">{gl}</div></section>
</body></html>'''

(HERE / 'guide.html').write_text(HTML, encoding='utf-8')
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page()
    pg.goto((HERE / 'guide.html').as_uri()); pg.pdf(path=str(ROOT / 'NileFresh_Presenter_Guide_v2.pdf'), prefer_css_page_size=True, print_background=True); b.close()

# plain-text version (paste into WhatsApp)
t = ['NileFresh · Team 1 (Scope) — Presenter Guide', '']
for i, p in enumerate(P, 1):
    n = len(p['slides'])
    t += [f"{i}. {p['name']} — {p['phase']}", f"إنت هتتكلم في {n} نقط، كل نقطة = slide:"]
    for k, (no, title, screen, say) in enumerate(p['slides'], 1):
        t += [f"{k}) Slide {no} — {title}", f"   على الشاشة: {plain(screen)}", f"   قول: {plain(say)}"]
    t += ['الكلمات:'] + [f"  - {a} = {plain(b)}" for a, b in p['terms']] + ['']
t += ['الكلمات اللي كل الفريق لازم يعرفها:'] + [f"  - {a} = {plain(b)}" for a, b in GLOSS]
(ROOT / 'NileFresh_Presenter_Guide_v2.txt').write_text('\n'.join(t) + '\n', encoding='utf-8')
print('ok')
