"""Builds js/faculty.js from the RUET website teacher list (archived), EEE profile pages and the 2024 syllabus list.
usage: python build_faculty.py <webdir> <repo>"""
import sys, os, re, json, html, subprocess
web, repo = sys.argv[1], sys.argv[2]
rows = json.load(open(os.path.join(web, 'rows.json'), encoding='utf-8'))
old = open(os.path.join(repo, 'js', 'faculty.js'), encoding='utf-8').read()
syl = []
m = re.search(r'window\.FACULTY_SYLLABUS = (\[.*?\]);', old, re.S) or re.search(r'window\.FACULTY = (\[.*?\]);', old, re.S)
if m:
    syl = [x for x in json.loads(m.group(1)) if 'degrees' in x or 'leave' in x]
def norm(n):
    n = re.sub(r'\b(dr|mr|ms|mrs|prof|engr)\b\.?', ' ', n.lower())
    w = [x for x in re.sub(r'[^a-z ]', ' ', n).split() if x not in ('md', 'mohammad', 'muhammad', 'mohammod', 'mst')]
    return w
def same(a, b):
    x, y = norm(a), norm(b)
    if not x or not y: return False
    if ''.join(x) == ''.join(y): return True
    return len(x) > 1 and len(y) > 1 and x[0] == y[0] and x[-1][:4] == y[-1][:4]
def text_of(h):
    h = re.sub(r'<script.*?</script>|<style.*?</style>', '', h, flags=re.S)
    t = html.unescape(re.sub(r'<[^>]+>', '\n', h))
    return [l.strip() for l in t.split('\n') if l.strip()]
def parse_profile(path):
    L = text_of(open(path, encoding='utf-8', errors='replace').read())
    out = {}
    def after(label):
        for i, l in enumerate(L):
            if l.startswith(label):
                v = l[len(label):].strip(' :')
                return v if v else (L[i + 1] if i + 1 < len(L) else '')
        return ''
    out['pabx'] = after('PABX:')
    emails = []
    for i, l in enumerate(L):
        if l.startswith('Email:'):
            for x in [l[6:]] + L[i + 1:i + 3]:
                emails += re.findall(r'[\w.+-]+@[\w-]+\.[\w.]+', x)
            break
    out['emails'] = list(dict.fromkeys(emails))
    if 'Field of Research' in L:
        i = L.index('Field of Research'); v = L[i + 1]
        if not v.startswith('First Joined'): out['research'] = v
    j = after('First Joined:')
    if j: out['joined'] = re.sub(r'\s+', ' ', j)
    pos, edu = [], []
    if 'Position' in L and 'Education' in L:
        a, b = L.index('Position') + 1, L.index('Education')
        seg = L[a:b]; k = 0
        while k + 3 < len(seg) + 1 and k + 2 < len(seg):
            title, when, unit = seg[k], re.sub(r'\s+', ' ', seg[k + 1]), seg[k + 2]
            k += 4 if k + 3 < len(seg) and 'Rajshahi University' in seg[k + 3] else 3
            if 'Present' in when: pos.append([title, when.replace(' to Present', ' – now'), unit])
    if 'Education' in L:
        a = L.index('Education') + 1
        end = next((i for i in range(a, len(L)) if L[i].startswith('More about')), len(L))
        seg = L[a:end]
        for k in range(0, len(seg) - 2, 3):
            d, y, inst = seg[k], seg[k + 1], seg[k + 2]
            if re.fullmatch(r'\d{4}', y) and not re.search(r'Secondary|Higher Secondary|SSC|HSC', d, re.I): edu.append([d, y, inst])
    out['pos'] = pos; out['edu'] = edu
    return out
os.makedirs(os.path.join(repo, 'img', 'fac'), exist_ok=True)
def local_photo(url):
    if not url: return ''
    fn = url.rsplit('/', 1)[-1]
    src = os.path.join(web, 'ph', fn)
    if not os.path.exists(src) or os.path.getsize(src) < 1500: return ''
    with open(src, 'rb') as f:
        head = f.read(16)
    if head.startswith(b'<') or head.startswith(b'\n'): return ''
    base = os.path.splitext(fn)[0] + '.jpg'
    dst = os.path.join(repo, 'img', 'fac', base)
    if not os.path.exists(dst):
        r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', "crop='min(iw,ih)':'min(iw,ih)':(iw-min(iw\\,ih))/2:0,scale=160:160", '-q:v', '5', dst])
        if r.returncode != 0 or not os.path.exists(dst): return ''
    return 'img/fac/' + base
out = []
for o in rows:
    if o['status'] == 'Retired': continue
    slug = o['profile'].rstrip('/').rsplit('/', 1)[-1] if o['profile'] else re.sub(r'\W+', '-', o['name'].lower())
    f = {'id': slug, 'name': re.sub(r'\s+', ' ', o['name'].replace(' . ', '. ')).strip(), 'bn': o['bn'], 'desig': o['desig'], 'dept': o['dept'],
         'email': o['email'], 'phone': o['phone'], 'office': o['office'], 'leave': o['status'] == 'On leave',
         'photo': o['photo'], 'img': local_photo(o['photo'])}
    pp = os.path.join(web, 'prof', slug + '.html')
    if o['dept'] == 'EEE' and os.path.exists(pp) and os.path.getsize(pp) > 20000:
        p = parse_profile(pp)
        if p.get('pabx', '').strip(): f['pabx'] = p['pabx'].strip()
        em = [e for e in p.get('emails', []) if e.lower() != f['email'].lower()]
        if em: f['email2'] = em[0]
        for k in ('research', 'joined', 'pos', 'edu'):
            if p.get(k): f[k if k != 'research' else 'field'] = p[k]
    s = next((x for x in syl if same(x['name'], f['name'])), None)
    if s:
        if s.get('degrees'): f['degrees'] = s['degrees']
        if s.get('field') and not f.get('field'): f['field'] = s['field']
        if s.get('email') and not f['email']: f['email'] = s['email']
    out.append({k: v for k, v in f.items() if v not in ('', None, [], False)})
# syllabus teachers missing from the website list (keep them)
for s in syl:
    if not any(same(s['name'], f['name']) for f in out):
        out.append({k: v for k, v in {'id': re.sub(r'\W+', '-', s['name'].lower()), 'name': s['name'], 'desig': s.get('desig', ''), 'dept': s.get('dept', 'EEE'), 'degrees': s.get('degrees', ''), 'field': s.get('field', ''), 'email': s.get('email', ''), 'leave': s.get('leave', False)}.items() if v not in ('', None, False)})
rank = {'Professor': 0, 'Associate Professor': 1, 'Assistant Professor': 2, 'Lecturer': 3}
out.sort(key=lambda f: (f.get('dept', '') != 'EEE', f.get('dept', ''), rank.get(f.get('desig', ''), 9), f['name']))
js = ('/* RUET faculty — from the RUET website teacher list (archive.org copy, Jul 2026), EEE profile pages and the EEE 2024 syllabus.\n'
      '   Generated by scripts/build_faculty.py. photo = live URL on ruet.ac.bd, img = bundled thumbnail. */\n'
      'window.FACULTY_SYLLABUS = ' + json.dumps(syl, ensure_ascii=False) + ';\n'
      'window.FACULTY = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
open(os.path.join(repo, 'js', 'faculty.js'), 'w', encoding='utf-8').write(js)
print(len(out), 'teachers;', sum(1 for f in out if f.get('img')), 'bundled photos;', sum(1 for f in out if f.get('edu')), 'with education;', len(js) // 1024, 'KB')
