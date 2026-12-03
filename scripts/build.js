import { execSync } from 'node:child_process';

console.log('[build] Compilando frontend O Quarto das Ideias com Vite...');
execSync('npx vite build', { stdio: 'inherit' });
console.log('[build] Build concluído em dist/');
