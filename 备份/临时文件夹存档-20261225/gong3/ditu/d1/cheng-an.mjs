/* 城镇是不是都在陆地上；全部国家：打开那个国家的时候看得见几个城镇 */
import { readFileSync } from 'fs'; import { L10, on10 } from './lu.mjs'; const C = JSON.parse(readFileSync('./cities.json', 'utf8'));
const wet = C.filter(c => !on10(c[1], c[2])); console.log('不在陆地上：', wet.map(c => c.slice(0, 5).join(' ')).join('；') || '没有');
