"""End-to-end for built static files. Optional: pip install playwright; playwright install chromium."""
from pathlib import Path
import os,sys,threading,urllib.parse,http.server,functools
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
out=Path(os.environ.get('QA_OUTPUT','/tmp/vlb-qa'));out.mkdir(parents=True,exist_ok=True)
class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*a,app,**kw):
        self.app=app
        super().__init__(*a,directory=str(ROOT/'apps'/app/'dist'),**kw)
    def do_GET(self):
        if self.app=='identity':
            u=urllib.parse.urlsplit(self.path)
            if u.path in ('/','/about','/privacy','/terms','/contact'):
                self.path='/'+('home' if u.path=='/' else u.path[1:])+('.en.html' if urllib.parse.parse_qs(u.query).get('lang')==['en'] else '.zh.html')
        super().do_GET()
    def end_headers(self):
        self.send_header('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'"+(" 'unsafe-inline'" if self.app=='demo' else "")+"; img-src 'self' data:; connect-src 'none'; base-uri 'none'; frame-ancestors 'none'")
        super().end_headers()
    def log_message(self,*a):pass
servers={}
for app in ['web','demo','identity']:
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,app=app))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    servers[app]=f'http://127.0.0.1:{server.server_port}'
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':1440,'height':1000})
    errors=[];external=[];console=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:external.append(r.url) if r.url.startswith('http') and '127.0.0.1' not in r.url else None)
    page.on('console',lambda m:console.append(m.text) if m.type=='error' else None)
    for w in [1440,768,390,320]:
        page.set_viewport_size({'width':w,'height':900})
        for app in ['web','demo','identity']:
            page.goto(servers[app]+'/')
            page.locator('h1').wait_for()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(app,w,page.evaluate('document.documentElement.scrollWidth'))
            if w in [1440,390]:page.screenshot(path=str(out/f'{app}-{w}.png'),full_page=True)
    # The production homepage must also work in a browser with JavaScript disabled.
    static_page=browser.new_page(java_script_enabled=False)
    response=static_page.goto(servers['web']+'/')
    assert response.status==200 and static_page.locator('main h1').count()==1
    assert static_page.locator('script').count()==0
    static_page.locator('footer').get_by_role('link',name='隐私政策').click()
    assert static_page.locator('h1').inner_text()=='隐私政策'
    static_page.close()
    for w in [1440,390,320]:
        page.set_viewport_size({'width':w,'height':900})
        for route,label in [('privacy','隐私政策'),('terms','服务条款')]:
            page.goto(servers['web']+'/')
            page.locator('footer').get_by_role('link',name=label).click()
            assert page.url.endswith('/'+route+'/')
            assert page.locator('h1').inner_text()==label
            assert page.locator('script').count()==0
            assert page.locator('meta[name=robots][content*=noindex]').count()==0
            assert page.locator('a[href="mailto:support@vlb.cn"]').count()>0
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert page.locator('header img').evaluate('(img) => img.complete && img.naturalWidth > 0')
            response=page.goto(servers['web']+'/'+route)
            assert response.status==200 and page.url.endswith('/'+route+'/')
    page.set_viewport_size({'width':1440,'height':900})
    page.goto(servers['demo'])
    page.get_by_role('button',name='运行模拟流水线').click()
    page.wait_for_selector('.terminal')
    assert 'No runner was contacted' in page.locator('.terminal').inner_text()
    page.get_by_role('button',name='Release Hub').click()
    page.get_by_role('button',name='模拟发布').click()
    page.wait_for_timeout(800)
    assert '已归档' in page.locator('#main').inner_text()
    page.locator('[data-product=xfer]').click()
    page.get_by_role('button',name='模拟 OCI 事件').click()
    page.wait_for_timeout(800)
    assert 'demo-job-003' in page.locator('#main').inner_text()
    page.get_by_role('button',name='重试模拟失败任务').click()
    page.wait_for_timeout(800)
    assert 'retry' in page.locator('#inspect').inner_text()
    page.locator('[data-product=aistd]').click()
    page.locator('#projectName').fill('Bad; rm')
    page.get_by_role('button',name='生成命令预览').click()
    assert '422' in page.locator('#inspect').inner_text()
    page.locator('#projectName').fill('demo-app')
    page.locator('#api').select_option('nestjs')
    page.get_by_role('button',name='生成命令预览').click()
    page.wait_for_timeout(800)
    assert '--api-stack nestjs' in page.locator('.terminal').inner_text()
    page.locator('#target').select_option('admin')
    page.locator('#admin').select_option('soybean')
    page.get_by_role('button',name='生成命令预览').click()
    page.wait_for_timeout(800)
    assert '--admin-stack soybean' in page.locator('.terminal').inner_text()
    page.get_by_role('button',name='完整性检查',exact=True).click()
    page.get_by_role('button',name='模拟 doctor 检查').click()
    page.wait_for_timeout(800)
    page.locator('#scenario').select_option('error')
    assert '503' in page.locator('#inspect').inner_text()
    page.get_by_role('button',name='重试请求').click()
    page.wait_for_timeout(800)
    page.locator('#scenario').select_option('empty')
    assert '暂无记录' in page.locator('#main').inner_text()
    page.get_by_role('button',name='重置本场景').click()
    page.get_by_role('button',name='确认重置').click()
    assert '暂无记录' in page.locator('#main').inner_text()
    for route in ['','about','privacy','terms','contact']:
        for lang in ['zh','en']:
            response=page.goto(servers['identity']+'/'+route+('' if lang=='zh' else '?lang=en'))
            assert response.status==200
            assert page.locator('h1').count()==1
            assert page.locator('html').get_attribute('lang')==('en' if lang=='en' else 'zh-CN')
            assert page.locator('script').count()==0
    assert not errors,errors
    assert not external,external
    # Browser may request an implicit favicon before React mounts; report separately rather than hide.
    print('Console errors:',console)
    assert not [x for x in console if '404' not in x],console
    print('PASS: web/demo/identity 1440/768/390/320, demo actions/reset, 10 identity static pages, no external requests or JS errors.')
    browser.close()
