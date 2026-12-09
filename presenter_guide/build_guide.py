# Builds NileFresh_Presenter_Guide.pdf (+ .txt for WhatsApp). Plain black & white. Run: python presenter_guide/build_guide.py
import re, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
def en(s): return re.sub(r'\[\[(.+?)\]\]', r'<span class="en" dir="ltr">\1</span>', s)
def plain(s): return re.sub(r'\[\[(.+?)\]\]', r'\1', s)

P = [
 dict(name='Marc Emad', code='922240075'.replace('922240075','922230075'), slides='1–6', phase='Project & Goals',
  items=[
   ('Title', 'المادة، الدكتورة، وإننا [[Team 1]] فريق الـ [[Scope]].'),
   ('The project', 'مصنع واحد، منتجين، [[zero manual handling]]. بنبني المصنع ومش بنشغّله.'),
   ('Stakeholders', '4 أطراف، كل طرف له تعريف مختلف للنجاح.'),
   ('Location', '[[10th of Ramadan City]]: [[55 km]] من القاهرة، قريبة من الموانئ ومزارع الشرقية.'),
   ('Why this location', 'قارنّا 4 مدن بـ [[weighted scoring]] وكسبنا بـ [[83]].'),
   ('Six goals', '[[460,000]] carton في اليوم، [[OEE ≥ 85%]]، صفر [[non-sterile]]، صفر [[manual handling]]، رخصة [[NFSA]].'),
  ],
  terms=[('Weighted scoring','أوزان تتجمع 100%، تضرب وتجمع، الأعلى يكسب'),('OEE','كفاءة الماكينات الفعلية'),('NFSA','هيئة سلامة الغذاء'),
         ('Stakeholders','الأطراف أصحاب المصلحة'),('Project','مؤقت وبيطلّع حاجة [[unique]]'),('Measurable goals','أهداف كلها أرقام')],
  why=['إنت اللي بتحط الإطار: لو الناس فهمت إيه المشروع وحدوده، باقي الفريق يكمّل عليه.','الموقع والأهداف بيبرّروا كل قرار بعد كده (السعة، الماكينات، المساحة).']),
 dict(name='Ahmed Hossam Abdelaziz', code='922240012', slides='7–10', phase='Scope Management & Capacity',
  items=[
   ('Scope management', '[[All the work, and only the work]]. [[Scope creep]] و[[gold plating]].'),
   ('The six processes', '[[Plan · Collect · Define · WBS · Verify · Control]]: استخدمناهم كلهم.'),
   ('Product scope', '4 منتجات: [[milk 3.0%]]، [[milk 1.5%]]، [[orange]]، [[mango]]. من غير تلاجة.'),
   ('Capacity', '3 [[fillers]] = [[23,000 / hour]] = [[460,000 / day]]. عند 85% = [[391,000]].'),
  ],
  terms=[('Triple constraint','[[Time · Cost · Quality]]: غيّر ضلع التانيين يتحركوا'),('Scope creep','شغل زيادة داخل من غير تحكم'),('Gold plating','إضافات محدش طلبها'),
         ('Product scope','المنتج نفسه'),('Project scope','الشغل اللي بيوصّلنا للمنتج'),('Filler','ماكينة التعبئة')],
  why=['الـ [[scope]] أول ضلع في المثلث: من غيره الـ [[time]] والـ [[cost]] مش هيتضبطوا.','الـ [[fillers]] أبطأ حلقة، فهم اللي بيحدّدوا سرعة المصنع كله.']),
 dict(name='Ahmed Mohamed Ahmed Mohamed', code='922240027', slides='11–14', phase='Production Line',
  items=[
   ('Production flow', '[[Processing → Filling → Tetra Pak]]. خطين وبيتقابلوا في [[shared packing]].'),
   ('Milk line', '[[Tanker → silos → homogenise → UHT → aseptic tank → F1]]. الـ [[UHT]] = [[137 °C]] لمدة [[4 s]].'),
   ('Juice line', '[[Blend → deaerate → pasteurise → aseptic tank → F2 + F3]].'),
   ('The golden rule', 'اللبن والعصير [[never share a pipe]]، بيتقابلوا بعد ما العلبة تتقفل.'),
  ],
  terms=[('UHT','تسخين عالي جداً بيعقّم اللبن'),('Pasteurise','تسخين أخف، يكفي للعصير'),('Homogenise','تكسير الدهون لقطرات صغيرة'),
         ('Aseptic tank','تانك معقّم [[buffer]] قبل التعبئة'),('CIP','[[Clean-In-Place]]: تنضيف المواسير من غير فكّها'),('Low / High acid','اللبن [[low-acid]]، العصير [[high-acid]]')],
  why=['اللبن [[low-acid]] فمحتاج [[UHT]]. العصير [[high-acid]] فالـ [[pasteurise]] يكفي. عشان كده خطين.','الفصل بين المواسير قرار [[food safety]] مكتوب في الـ [[scope statement]] كـ [[constraint]].']),
 dict(name='Ahmed Mohamed Sobhy Mostafa', code='922240031', slides='15–18', phase='Machinery · Zones 1–3',
  items=[
   ('Machinery & automation', '[[≈ 40 machines · 6 zones · 1 control system]]. كل ماكينة فيها [[sensors]] و[[actuators]] متوصلين بـ [[PLC]] و[[SCADA]].'),
   ('Zone 1 · Raw intake', '[[Tanker pump · plate cooler · 3 silos · 2 mixing tanks]].'),
   ('Zone 2 · Processing', '[[Separator · homogeniser · UHT · deaerator · pasteuriser]].'),
   ('Zone 3 · Aseptic & CIP', '[[2 aseptic tanks · 2 CIP stations]].'),
  ],
  terms=[('Sensor','بيقيس: [[flow meter · PT100 · radar level · load cell]]'),('Actuator','بينفّذ: [[valve · pump · VFD motor]]'),('PLC','الكمبيوتر الصناعي لكل ماكينة'),
         ('SCADA','شاشة مراقبة وتحكم للمصنع كله'),('SAT','[[Site Acceptance Test]]: اختبار الاستلام في الموقع'),('Decomposition','تقسيم المشروع لأجزاء أصغر')],
  why=['الـ 6 [[zones]] مترتبين زي رحلة المنتج، وكل [[zone]] بتبقى [[work packages]] وتتقبل بـ [[SAT]].','لكل ماكينة قول [[sensor]] واحد و[[actuator]] واحد: ده اللي الدكتورة هتدوّر عليه.']),
 dict(name='Ahmed Emad Eldin Mohamed', code='922240024', slides='19–22', phase='Machinery · Zones 4–6 & Control',
  items=[
   ('Zone 4 · Filling', '3 [[fillers]] = [[23,000 cartons / hour]]. كل filler بيعمل [[sterilise · fold · fill · seal]].'),
   ('Zone 5 · End of line', '[[Packers · checkweigher · ABB robot · 3 AGVs]]. [[Robot]] واحد كفاية: [[770]] مطلوب من [[1,570]] = [[49%]].'),
   ('Zone 6 · Utilities', '[[Boiler · chiller · compressors · water treatment · wastewater · generator]].'),
   ('Control system', 'هرم [[5 levels]]: [[Sensors → PLC → SCADA → MES → ERP]].'),
  ],
  terms=[('Checkweigher','ميزان بيرفض الكراتين الغلط'),('AGV','[[Automated Guided Vehicle]]: عربية بدون سواق'),('Utilities','بخار، مياه مبرّدة، هوا مضغوط، مياه'),
         ('HMI','شاشة المشغّل'),('MES','بيحسب [[OEE]] وبيسجّل كل [[batch]] ([[traceability]])'),('ERP','الطلبات والمخزون')],
  why=['الـ [[filling]] قلب المصنع: أغلى الماكينات وهي اللي بتحدد الـ [[capacity]].','من غير [[utilities]] الـ [[UHT]] والـ [[CIP]] مش هيشتغلوا. والـ [[MES]] مطلوب لـ [[traceability]].']),
 dict(name='Ahmed Abdelfattah Sayed', code='922240020', slides='23–26', phase='Site, Area & Permits',
  items=[
   ('The site', '[[35,000 m²]] أرض، [[16,700 m²]] مبني = [[48%]]. فيه مكان محجوز لـ [[4th filler]].'),
   ('Area plan', 'أكبر مساحة: [[Production hall 6,500 m²]]، بعدها [[warehouse 3,000 m²]].'),
   ('Operating needs', 'كل يوم: [[30,600 kWh]] كهربا، [[650 m³]] مياه، [[480 m³]] [[wastewater]]. [[Team 3]] بتسعّرهم.'),
   ('Permits & laws', '[[9 steps]] لمصنع قانوني. أهمهم: [[Food licence · NFSA]]. من غيره مفيش بيع.'),
  ],
  terms=[('Built-up area','المساحة المبنية'),('Layout','ترتيب المباني على الأرض'),('Assumption','افتراض مسجّل في الـ [[scope statement]]'),
         ('Preliminary estimate','تقدير مبدئي'),('Benchmark','أرقام منشورة لمصانع ألبان مشابهة'),('NFSA licence','رخصة بيع الأغذية')],
  why=['الأرض والمباني بتتحدد من الماكينات اللي اتشرحت قبلك.','الأرقام دي بتروح لـ [[Team 3]] و[[Team 4]]. قول إنها [[preliminary]] ومبنية على [[benchmarks]].']),
 dict(name='Ahmed Osama Ahmed', code='922240006', slides='27–30', phase='Scope Statement & WBS',
  items=[
   ('In / Out of scope', '<b>جوه:</b> [[design · buildings · machines · testing · training]]. <b>بره:</b> [[farms · trucks · sales · 4th filler · running the plant]].'),
   ('WBS', '[[10 tasks · 40 work packages]]. لو مش في الـ [[WBS]] مش هنعمله. أي تغيير يروح [[Team 1]].'),
   ('Deliverables', '[[D1 → D10]]، وكل واحد له [[proof]] ([[acceptance criteria]]). اقرا 2 أو 3 بس.'),
   ('Acceptance rule', 'المصنع بيتقبل بعد [[72 hours]]: [[OEE ≥ 85%]]، صفر [[non-sterile]]، [[100% safety]].'),
  ],
  terms=[('Scope statement','وثيقة بتقول إيه جوه وإيه بره'),('Exclusions','اللي بره الـ [[scope]]'),('Work package','أصغر وحدة شغل في الـ [[WBS]]'),
         ('Deliverable','ناتج لازم يتسلّم ويتقبل'),('Scope baseline','[[statement + WBS + dictionary]]'),('Handover certificate','[[D10]]: العميل يمضي')],
  why=['الـ [[exclusions]] بتحمي المشروع من [[scope creep]]. عشان كده بنقول [[no]] للـ 4th filler.','كل [[deliverable]] له إثبات، والـ [[72-hour test]] هو خط النهاية. باقي الـ teams بتبدأ من الـ [[baseline]] ده.']),
]
GLOSS = [('Scope','اللي المشروع هيسلّمه وبس'),('WBS','تقسيم الشغل: 10 tasks · 40 packages'),('OEE','كفاءة الماكينات الفعلية، الهدف ≥ 85%'),
 ('UHT','[[137 °C]] لمدة [[4 s]]: لبن من غير تلاجة'),('Filler','ماكينة تعبئة، 3 منهم = [[460,000 / day]]'),('CIP','تنضيف المواسير من غير فكّها'),
 ('PLC / SCADA','تحكم الماكينة / مراقبة المصنع'),('NFSA','هيئة سلامة الغذاء، الرخصة لازم'),('Deliverable','ناتج بإثبات قبول D1 → D10'),('Scope creep','شغل زيادة داخل من غير تحكم')]
GLOSS = [(a, b.replace('10 tasks · 40 packages','[[10 tasks · 40 packages]]').replace('≥ 85%','[[≥ 85%]]').replace('D1 → D10','[[D1 → D10]]')) for a,b in GLOSS]

def block(i, p):
    items = ''.join(f'<li><b class="en" dir="ltr">{a}</b> — {en(b)}</li>' for a, b in p['items'])
    terms = ''.join(f'<div><b class="en" dir="ltr">{a}</b> = {en(b)}</div>' for a, b in p['terms'])
    why = ''.join(f'<li>{en(w)}</li>' for w in p['why'])
    return f'''<section class="blk">
<h2><span class="en" dir="ltr">{i}. {p['name']}</span> <small class="en" dir="ltr">{p['code']} · Slides {p['slides']} · {p['phase']}</small></h2>
<h4>هتقول إيه</h4><ol>{items}</ol>
<h4>الكلمات</h4><div class="terms">{terms}</div>
<h4>ليه ده في المصنع</h4><ul>{why}</ul></section>'''

rows = ''.join(f'<tr><td>{i}</td><td class="en" dir="ltr">{p["name"]}</td><td class="en" dir="ltr">{p["phase"]}</td><td class="en" dir="ltr">{p["slides"]}</td></tr>' for i, p in enumerate(P, 1))
gl = ''.join(f'<div><b class="en" dir="ltr">{a}</b> = {en(b)}</div>' for a, b in GLOSS)
HTML = f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>NileFresh · Presenter Guide</title><style>
@page {{ size:A4; margin:14mm 15mm }}
* {{ box-sizing:border-box; margin:0; padding:0 }}
html {{ font-family:'Segoe UI',Tahoma,sans-serif; color:#000; font-size:11pt; line-height:1.55 }}
.en {{ unicode-bidi:isolate }}
h1 {{ font-size:19pt; margin-bottom:1mm }} .sub {{ color:#444; margin-bottom:4mm }}
table {{ width:100%; border-collapse:collapse; margin:2mm 0 5mm }} th,td {{ border:1px solid #999; padding:1.4mm 2.5mm; text-align:start }} th {{ background:#eee }}
.blk {{ page-break-inside:avoid; border-top:2px solid #000; padding-top:3mm; margin-top:5mm }}
h2 {{ font-size:13.5pt }} h2 small {{ font-size:9.5pt; font-weight:400; color:#444; margin-inline-start:3mm }}
h4 {{ font-size:10.5pt; margin:2.6mm 0 1mm }}
ol,ul {{ padding-inline-start:6mm }} li {{ margin-bottom:.8mm }}
.terms {{ display:grid; grid-template-columns:1fr 1fr; gap:.8mm 6mm; font-size:10.3pt }}
.note {{ margin-top:4mm; font-size:10.3pt }}
</style></head><body>
<h1>NileFresh · Team 1 (Scope) — Presenter Guide</h1>
<div class="sub" dir="ltr">Project Management · Helwan National University · Dr. Nariman</div>
<p>{en("مشروعنا مصنع [[UHT milk & juice]] أوتوماتيك بالكامل في [[10th of Ramadan City]]. شغلنا إحنا الـ [[Scope]]: إيه اللي المشروع هيسلّمه. بنبني المصنع ونسلّمه، مش بنشغّله.")}</p>
<table><thead><tr><th>#</th><th dir="ltr">Presenter</th><th dir="ltr">Phase</th><th dir="ltr">Slides</th></tr></thead><tbody>{rows}</tbody></table>
<p class="note">{en("في الـ presentation: ‏[[N]] بيفتح الـ speaker notes، و[[1]] لحد [[7]] بينقلك لأول slide للمقدّم، و[[F]] fullscreen. كل slide فيها مربع [[Lecture]]: قوله بجملة واحدة.")}</p>
{''.join(block(i, p) for i, p in enumerate(P, 1))}
<section class="blk"><h2>الكلمات اللي كل الفريق لازم يعرفها <small class="en" dir="ltr">Team glossary</small></h2><div class="terms" style="margin-top:2mm">{gl}</div></section>
</body></html>'''

(HERE / 'guide.html').write_text(HTML, encoding='utf-8')
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page()
    pg.goto((HERE / 'guide.html').as_uri()); pg.pdf(path=str(ROOT / 'NileFresh_Presenter_Guide.pdf'), prefer_css_page_size=True, print_background=True); b.close()

# plain-text version (paste into WhatsApp)
t = ['NileFresh · Team 1 (Scope) — Presenter Guide', '']
for i, p in enumerate(P, 1):
    t += [f"{i}. {p['name']} — Slides {p['slides']} — {p['phase']}", 'هتقول إيه:']
    t += [f"  {k}. {a}: {plain(b)}" for k, (a, b) in enumerate(p['items'], 1)]
    t += ['الكلمات:'] + [f"  - {a} = {plain(b)}" for a, b in p['terms']]
    t += ['ليه ده في المصنع:'] + [f"  - {plain(w)}" for w in p['why']] + ['']
t += ['الكلمات اللي كل الفريق لازم يعرفها:'] + [f"  - {a} = {plain(b)}" for a, b in GLOSS]
(ROOT / 'NileFresh_Presenter_Guide.txt').write_text('\n'.join(re.sub(r'</?b>', '', x) for x in t) + '\n', encoding='utf-8')
print('ok')
