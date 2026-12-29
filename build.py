from pathlib import Path
import re,shutil,base64
base=Path(__file__).resolve().parent
src=base/'source'
dest=base/'public'
dest.mkdir(exist_ok=True)
(dest/'assets').mkdir(exist_ok=True)
def ship(name):
 shutil.copyfile(src/name,dest/name)
 return (src/name).read_text(encoding='utf-8')
s=ship('index.html')
for k in ['style.css','entry.css']:
 s=s.replace('<link rel="stylesheet" href="'+k+'">','<style>'+ship(k)+'</style>')
for k in ['firebase-config.js','cloud.js']:
 s=s.replace('<script src="'+k+'"></script>','<script>'+ship(k)+'</script>')
for k in re.findall('data-part="([^"]+)"',s):
 part=ship(k)
 assert '</script' not in part.lower()
 tag='<script type="text/plain" data-part="'+k+'">'
 s=s.replace(tag+'</script>',tag+part+'</script>')
asset='assets/havoc.webp'
shutil.copyfile(src/asset,dest/asset)
s=s.replace(asset,'data:image/webp;base64,'+base64.b64encode((src/asset).read_bytes()).decode())
(base/'Infinite-Havoc.html').write_text(s,encoding='utf-8')
