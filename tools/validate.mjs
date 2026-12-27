import {readFileSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const root=new URL('../',import.meta.url);
const m=JSON.parse(readFileSync(new URL('manifest.json',root),'utf8'));
function check(condition,message){if(!condition)throw Error(message);}
check(m.manifest_version===3,'Expected MV3');
check(/^\d+\.\d+\.\d+\.\d+$/.test(m.version),'Version must have four numbers');
check(m.browser_specific_settings?.gecko?.id==='channelshuffle@local.example','Do not change Mozilla add-on ID');
check(JSON.stringify(m.browser_specific_settings.gecko.data_collection_permissions?.required)==='["none"]','Missing Firefox data collection declaration');
for(const name of [m.content_scripts[0].js[0],m.content_scripts[0].css[0]])check(existsSync(new URL(name,root)),`Missing ${name}`);
execFileSync(process.execPath,['--check',new URL('content.js',root).pathname],{stdio:'inherit'});
console.log('ChannelShuffle static validation passed',m.version);
