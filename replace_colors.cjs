const fs = require('fs');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace remaining medieval vibe colors with sleek neon variants
  content = content.replace(/var\(--color-rpg-gold\)/g, '#64d2ff');
  content = content.replace(/D4A017/g, '64d2ff');
  content = content.replace(/8B6914/g, '64d2ff');
  
  content = content.replace(/bg-red-[89]50(\/\d+)?/g, 'bg-[#ff453a]/20');
  content = content.replace(/border-red-900(\/\d+)?/g, 'border-[#ff453a]/50');
  content = content.replace(/text-red-[239]00/g, 'text-[#ff453a]');
  
  content = content.replace(/bg-amber-[89]50(\/\d+)?/g, 'bg-[#ff9f0a]/20');
  content = content.replace(/border-amber-[89]00(\/\d+)?/g, 'border-[#ff9f0a]/50');
  
  content = content.replace(/bg-emerald-[89]50(\/\d+)?/g, 'bg-[#64d2ff]/20');
  content = content.replace(/bg-emerald-[6]00(\/\d+)?/g, 'bg-[#64d2ff]/20');
  content = content.replace(/border-emerald-[89]00(\/\d+)?/g, 'border-[#64d2ff]/50');
  content = content.replace(/text-emerald-[6]00(\/\d+)?/g, 'text-[#64d2ff]/70');
  
  content = content.replace(/#1[aA]1510/g, '000000');
  
  fs.writeFileSync(filePath, content);
}

function walk(dir) {
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      walk(file);
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
         replaceInFile(file);
      }
    }
  });
}

walk('./src');
