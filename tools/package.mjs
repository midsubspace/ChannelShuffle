import {readFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const root=new URL('../',import.meta.url).pathname;
const version=JSON.parse(readFileSync(root+'manifest.json','utf8')).version;
mkdirSync(root+'dist',{recursive:true});
const name=`ChannelShuffle-v${version}-unsigned.zip`;
execFileSync('zip',['-q','-X','-j',root+'dist/'+name,'manifest.json','content.js','style.css'],{cwd:root});
execFileSync('zip',['-q','-X','-u',root+'dist/'+name,'icons/icon-48.png','icons/icon-96.png','icons/icon-128.png'],{cwd:root});
console.log(root+'dist/'+name);
