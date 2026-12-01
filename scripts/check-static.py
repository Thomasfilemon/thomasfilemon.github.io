"""Release artifact checks: route/asset integrity, sitemap, privacy and size budgets."""
from pathlib import Path
from html.parser import HTMLParser
import os, json, re, xml.etree.ElementTree as ET
from urllib.parse import urlsplit, unquote
root=Path('dist')
origin='https://thomasfilemon.github.io'
release=os.environ.get('PORTFOLIO_RELEASE')=='1'
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs=[]; self.meta={}; self.links={}; self.ids=set()
    def handle_starttag(self,tag,attrs):
        d=dict(attrs)
        if 'id' in d: self.ids.add(d['id'])
        if tag=='meta': self.meta[d.get('name',d.get('property'))]=d.get('content','')
        if tag=='link' and d.get('rel')=='canonical': self.links['canonical']=d['href']
        if tag=='link' and d.get('hreflang'): self.links[d['hreflang']]=d['href']
        for key in ('href','src'):
            v=d.get(key,'')
            if v.startswith('/') and not v.startswith('//'): self.refs.append(v)
            if key=='src' and v.startswith(('https://','http://','//')): raise AssertionError('External runtime dependency: '+v)
pages={}; count=0; max_inline_js=0
for file in root.rglob('*.html'):
    text=file.read_text()
    inline_js=sum(len(body.encode()) for attrs,body in re.findall(r"<script([^>]*)>(.*?)</script>",text,re.S) if "application/ld+json" not in attrs)
    max_inline_js=max(max_inline_js,inline_js)
    p=Page();p.feed(text)
    rel=file.relative_to(root).as_posix()
    path='/'+rel.removesuffix('index.html')
    pages[path]=p
    assert not any(x in text for x in ('821-7626','13375/H8/CSR','alumka_management_system','angkutan-system.git')),f'Unexpected public data {path}'
    assert p.meta.get('description'),path
    assert p.links.get('canonical')==origin+path,path
    assert ('noindex' in p.meta.get('robots',''))==(not release or path=='/404.html'),path
    for ref in p.refs:
        u=urlsplit(ref);q=root/unquote(u.path).lstrip('/')
        assert q.is_file() or (q/'index.html').is_file(),(path,ref)
        count+=1
expected=set(pages)-{'/404.html'}
for path in expected:
    p=pages[path]
    assert p.links.get('en') in {origin+v for v in expected}
    assert p.links.get('id') in {origin+v for v in expected}
    assert p.links.get('x-default')==p.links.get('en')
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
sitemap=set()
for file in root.glob('sitemap-*.xml'):
    tree=ET.parse(file)
    sitemap.update(x.text for x in tree.findall('.//s:url/s:loc',ns))
assert sitemap=={origin+v for v in expected},(sitemap,expected)
robots=(root/'robots.txt').read_text()
assert ('Allow: /' in robots)==release
assert ('Disallow: /' in robots)==(not release)
assert (root/'resume/thomas-filemon.pdf').read_bytes().startswith(b'%PDF-')
all_files=[p for p in root.rglob('*') if p.is_file()]
sizes={k:sum(p.stat().st_size for p in all_files if p.suffix==k) for k in ('.html','.css','.js','.woff2','.webp','.png','.pdf')}
total=sum(p.stat().st_size for p in all_files)
# Explicit, conservative transfer/build budgets (raw bytes, not Lighthouse scores).
assert sizes['.js']+max_inline_js<=20_000,sizes
assert sizes['.css']<=45_000,sizes
assert total<=1_000_000,total
assert not (root/'idx').exists()
print(json.dumps({'pages':len(pages),'local_references':count,'broken_links':0,'sitemap_pages':len(sitemap),'release':release,'raw_bytes':total,'asset_bytes':sizes,'max_inline_js_per_page':max_inline_js},indent=2))
