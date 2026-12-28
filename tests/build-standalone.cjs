const fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../reference'),read=n=>fs.readFileSync(path.join(dir,n),'utf8');
function embed(s){return s.replace(/assets\/[\w-]+\.webp/g,f=>'data:image/webp;base64,'+fs.readFileSync(path.join(dir,f)).toString('base64'))}
const html=read('index.html').replace('<link rel="stylesheet" href="style.css">','<style>\n'+embed(read('style.css'))+'\n</style>').replace('<script src="core.js"></script>','<script>\n'+read('core.js')+'\n</script>').replace('<script src="bot.js"></script>','<script>\n'+read('bot.js')+'\n</script>').replace('<script src="demo.js"></script>','<script>\n'+read('demo.js')+'\n</script>').replace('<script src="input.js"></script>','<script>\n'+read('input.js')+'\n</script>').replace('<script src="game.js"></script>','<script>\n'+embed(read('game.js'))+'\n</script>');
fs.writeFileSync(path.join(dir,'play.html'),html);
console.log('Built offline standalone reference/play.html; all local art embedded.');
