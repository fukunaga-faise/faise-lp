# Faise Tokyo（/en/launch-ninja）用の画像を書き出す。元画像は実際のストアのスクリーンショット・実際の広告・代表写真だけ（AI 生成画像は使わない）。
# 実行: python scripts/build-tokyo-images.py <スクリーンショットのフォルダ> <元素材のフォルダ>
import sys
from PIL import Image
shots, src = sys.argv[1], sys.argv[2]
out = 'public/images/tokyo/'
def save(im, name, w, q=80):
    im = im.convert('RGB')
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(f'{out}{name}.webp', quality=q, method=6)
    print(name, im.size)
d = Image.open(f'{shots}/lx-d.png'); save(d.crop((0, 60, 2160, 1410)), 'store-product', 1600)
c = Image.open(f'{shots}/lx-c.png'); save(c.crop((0, 60, 2160, 1410)), 'store-catalog', 1600)
m = Image.open(f'{shots}/lx-m.png'); save(m.crop((0, 130, 780, 1730)), 'store-mobile', 640)
f = Image.open('public/images/founder.jpg'); save(f.crop((830, 90, 1950, 1490)), 'founder', 1120, 84); save(f.crop((830, 90, 1950, 1490)), 'founder-640', 640, 82); save(f.crop((1090, 120, 1640, 670)), 'founder-face', 240, 84)
save(Image.open(f'{src}/Cyspera_1.png'), 'ad-howto', 640)
save(Image.open(f'{src}/cyspera_square2.jpg'), 'ad-square', 480, 88)
save(Image.open(f'{src}/cyspera.png'), 'ad-portrait', 800)
