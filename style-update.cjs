const fs = require('fs');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace class names with modern sleek theme

  // Backgrounds
  content = content.replace(/bg-\[var\(--color-rpg-bg\)\]/g, 'bg-black');
  content = content.replace(/bg-\[var\(--color-rpg-card\)\]/g, 'bg-[#1c1c1e]');
  content = content.replace(/bg-\[#d5c4a1\]/g, 'bg-[#1c1c1e]');
  content = content.replace(/bg-\[#c4b59d\]/g, 'bg-[#2c2c2e]');
  content = content.replace(/bg-\[#1a1510\]/g, 'bg-black');
  content = content.replace(/bg-\[#0a0806\]/g, 'bg-[#111111]');

  // Borders
  content = content.replace(/border-\[var\(--color-rpg-border\)\]/g, 'border-[#2c2c2e]');
  content = content.replace(/border-\[#8B6914\]/g, 'border-[#2c2c2e]');

  // Texts
  content = content.replace(/text-\[var\(--color-rpg-gold\)\]/g, 'text-white');
  content = content.replace(/text-\[#D4A017\]/g, 'text-white');
  content = content.replace(/text-\[#e5e5e5\]/g, 'text-white');
  content = content.replace(/text-\[#2c1a0e\]/g, 'text-white');
  content = content.replace(/text-\[#6e543c\]/g, 'text-neutral-400');
  content = content.replace(/text-\[#8B6914\]/g, 'text-neutral-500');

  // Pastels for states (Blue, Yellow, Orange, Red)
  // Perfect / >80% -> Blue
  content = content.replace(/text-emerald-[457]00/g, 'text-[#64d2ff]');
  content = content.replace(/bg-emerald-500/g, 'bg-[#64d2ff]');
  content = content.replace(/bg-emerald-900\/30/g, 'bg-[#64d2ff]/20');
  content = content.replace(/bg-emerald-950\/40/g, 'bg-[#64d2ff]/20');
  content = content.replace(/border-emerald-500\/50/g, 'border-[#64d2ff]/50');
  content = content.replace(/border-emerald-900\/50/g, 'border-[#64d2ff]/50');
  content = content.replace(/border-l-emerald-500/g, 'border-l-[#64d2ff]');

  // Warning / 75-79% -> Orange
  content = content.replace(/text-amber-[457]00/g, 'text-[#ff9f0a]');
  content = content.replace(/bg-amber-500/g, 'bg-[#ff9f0a]');
  content = content.replace(/bg-amber-950\/40/g, 'bg-[#ff9f0a]/20');
  content = content.replace(/border-amber-900\/50/g, 'border-[#ff9f0a]/50');
  
  // Critical / < 75% -> Red
  content = content.replace(/text-red-[4578]00/g, 'text-[#ff453a]');
  content = content.replace(/bg-red-[45]00/g, 'bg-[#ff453a]');
  content = content.replace(/bg-red-950\/40/g, 'bg-[#ff453a]/20');
  content = content.replace(/bg-red-900\/30/g, 'bg-[#ff453a]/20');
  content = content.replace(/bg-red-100\/80/g, 'bg-[#ff453a]/20');
  content = content.replace(/border-red-900\/50/g, 'border-[#ff453a]/50');
  content = content.replace(/border-red-500\/50/g, 'border-[#ff453a]/50');
  content = content.replace(/border-red-[38]00/g, 'border-[#ff453a]/50');
  content = content.replace(/border-l-red-500/g, 'border-l-[#ff453a]');

  // Remove fake shadows and old colors
  content = content.replace(/shadow-\[.*?\]/g, 'shadow-none');
  content = content.replace(/drop-shadow-sm/g, '');
  content = content.replace(/font-\['JetBrains_Mono'\]/g, 'font-mono');
  
  // Misc remaining
  content = content.replace(/text-stone-100/g, 'text-white');
  content = content.replace(/text-stone-200/g, 'text-white');
  content = content.replace(/text-stone-300/g, 'text-neutral-300');
  content = content.replace(/text-stone-400/g, 'text-neutral-400');
  content = content.replace(/text-stone-500/g, 'text-neutral-500');
  content = content.replace(/border-stone-800\/50/g, 'border-[#2c2c2e]');
  content = content.replace(/border-stone-[78]00/g, 'border-[#2c2c2e]');
  content = content.replace(/bg-stone-[89]00/g, 'bg-[#1c1c1e]');
  content = content.replace(/bg-stone-950/g, 'bg-black');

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
