#!/usr/bin/env python3
"""Baut index.html aus den Teilen in src/ (eine einzige, offline spielbare Datei)."""
from pathlib import Path
root = Path(__file__).parent
parts = ['1_data.js', '2_art.js', '3_game.js', '4_draw.js', '5_ui.js', '6_boss.js']
code = '\n'.join((root / 'src' / p).read_text(encoding='utf-8') for p in parts)
shell = (root / 'src' / 'shell.html').read_text(encoding='utf-8')
(root / 'index.html').write_text(shell.replace('/*__CODE__*/', code), encoding='utf-8')
print('index.html gebaut')
