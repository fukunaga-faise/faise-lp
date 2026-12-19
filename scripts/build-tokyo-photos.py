"""Faise Tokyo のイメージ写真を、既存の写真からコントラストの強いモノクロに揃えて public/images/tokyo/photo/ に書き出す。
実写や新しい写真が用意できたら、同じ名前の webp で置き換える（scripts/generate-tokyo-photos.mjs も同じ名前で書き出す）。"""
import os
import numpy as np
from PIL import Image
P = os.path.join(os.path.dirname(__file__), '..', 'public')
OUT = os.path.join(P, 'images/tokyo/photo'); os.makedirs(OUT, exist_ok=True)

def mono(src, name, gamma=1.0, contrast=1.25, keep_warm=False):
    im = Image.open(os.path.join(P, src)).convert('RGB')
    a = np.asarray(im).astype(np.float32) / 255
    g = (a @ np.array([.3, .6, .1], np.float32)) ** gamma
    g = np.clip((g - .5) * contrast + .5, 0, 1)[..., None]
    out = np.repeat(g, 3, axis=2)
    if keep_warm:  # 東京タワーの灯りだけ赤を残す
        h, w = g.shape[:2]; xx = np.mgrid[0:h, 0:w][1] / w
        m = np.clip((a[..., 0] - a[..., 2] - .06) * 4, 0, 1) * np.clip(1 - np.abs(xx - .652) / .045, 0, 1) ** .5
        red = np.clip(a[..., :1] * np.array([1.25, .06, .05], np.float32), 0, 1)
        out = out * (1 - m[..., None]) + red * m[..., None]
    Image.fromarray((out * 255).astype('uint8')).save(os.path.join(OUT, name + '.webp'), quality=82, method=6)

mono('images/bg-candidate-b.jpg', 'city', gamma=.8, contrast=1.35)
mono('images/hero-bg.jpg', 'tower', gamma=.85, contrast=1.1, keep_warm=True)
mono('images/japan-launch/tokyo.jpg', 'shop')
mono('images/japan-launch/shoot.jpg', 'power')
mono('images/japan-launch/gadgets.jpg', 'gadget')
mono('kirei-casting/images/creator.jpg', 'creator', gamma=1.25, contrast=1.3)
mono('images/redesign/svc4-content.jpg', 'crew')
mono('images/redesign/svc4-ads.jpg', 'desk', gamma=1.15)
mono('images/bg-candidate-c.jpg', 'set', gamma=.85)
