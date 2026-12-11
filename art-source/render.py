import asyncio, sys, json
from playwright.async_api import async_playwright
# usage: render.py name1 name2 ...  (functions in page returning svg strings)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':1000,'height':1000})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///tmp/art/page.html'); await pg.wait_for_timeout(300)
        for fn in sys.argv[1:]:
            svg = await pg.evaluate(f'{fn}()')
            open(f'/tmp/art/{fn}.svg','w').write(svg)
            await pg.evaluate('(s)=>{document.body.innerHTML=s}', svg)
            await pg.wait_for_timeout(500)
            el = await pg.query_selector('svg')
            await el.screenshot(path=f'/tmp/art/{fn}.png', omit_background=True)
        print('errs', errs)
        await b.close()
asyncio.run(main())
