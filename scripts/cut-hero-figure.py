"""【仮画像用】Hero の人物を、リファレンス画像（赤い円の前のモノクロ写真）から透過で切り抜く。円・文字・ボタンは画像に含めず、HTML/CSS で描く。
python scripts/cut-hero-figure.py <リファレンス画像>   本番用は scripts/generate-tokyo-photos.mjs figure で新しく生成し、同じ figure.webp を置き換える。"""
import os, sys
import numpy as np
from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)
x0, y0, x1, y1 = 515, 60, 1375, 751
a = a[y0:y1, x0:x1]; R, G, B = a[..., 0], a[..., 1], a[..., 2]
yy, xx = np.mgrid[y0:y1, x0:x1]; d = np.hypot(xx - 921.5, yy - 460) - 399.5
gb = (G + B) / 2
inside = 1 - np.clip((R - gb - 10) / 215, 0, 1)      # 赤地の上：赤みの残り具合がそのまま透明度
outside = np.clip((238 - R) / 170, 0, 1)             # 白地の上：暗さが不透明度（髪と上着だけ）
al = np.where(d < -3, inside, outside)
col = np.where(d < -3, np.clip(gb / np.maximum(al, .15), 0, 255), np.minimum(gb, 60))
al[(yy < 240) & (xx > 1318)] = 0; al[(xx < 590) & (yy < 560)] = 0
al[(np.abs(d) < 16) & (col > 45)] = 0
al[al < .06] = 0; al[al > .95] = 1
out = np.dstack([col, col, col, al * 255]).clip(0, 255).astype('uint8')
im = Image.fromarray(out, 'RGBA').resize((1720, 1382), Image.LANCZOS)
p = os.path.join(os.path.dirname(__file__), '..', 'public/images/tokyo/photo/figure.webp'); im.save(p, quality=82, method=6)
print(os.path.getsize(p) // 1024, 'KB')
