"""Tren på lokalt syntetiserte prøver og pakk inferens + vekter til stilbyggeren."""
import os
os.environ['OPENBLAS_NUM_THREADS'] = '1'
os.environ['OMP_NUM_THREADS'] = '1'
import json
import subprocess
import sys
from pathlib import Path
import numpy as np
from sklearn.neural_network import MLPRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

root = Path(__file__).resolve().parent
seed = 94715
names = ['ink', 'bold', 'hard', 'texture']
if len(sys.argv) > 1:
    rows = Path(sys.argv[1]).read_text().splitlines()
else:
    rows = subprocess.check_output(['node', str(root / 'sample.cjs'), str(seed), '4200'],text=True).splitlines()
x, y = [np.asarray(col) for col in zip(*(json.loads(row) for row in rows))]
a, b, c, d = train_test_split(x, y, test_size=0.2, random_state=seed)
scale = StandardScaler().fit(a)
net = MLPRegressor(hidden_layer_sizes=(24,), activation='tanh', solver='adam', random_state=seed,
                  alpha=0.6, max_iter=1000, early_stopping=True, n_iter_no_change=32, tol=1e-5)
net.fit(scale.transform(a), c)
pred = np.clip(net.predict(scale.transform(b)), 0, 1)
print(f'{len(a)} treningsprøver inkl. validering, {len(b)} uavhengige kontrollprøver')
print('Mål', 'MAE', 'MAE med gjennomsnitt', 'korrelasjon')
for ix, name in enumerate(names):
    print(name, *[round(float(n),3) for n in (mean_absolute_error(d[:,ix],pred[:,ix]), np.abs(d[:,ix]-c[:,ix].mean()).mean(), np.corrcoef(d[:,ix],pred[:,ix])[0,1])])
weights = dict(mu=scale.mean_, sigma=scale.scale_, w1=net.coefs_[0].T, b1=net.intercepts_[0],
               w2=net.coefs_[1].T, b2=net.intercepts_[1])
packed = json.dumps({k:v.round(8).tolist() for k,v in weights.items()},separators=(',',':'))
out = """// Generert med vision/train.py. Modellen anslår formtrekk, ingen gjenkjenning av figurer.
const StyleModel=(()=>{
""" + (root / 'inference.js').read_text() + 'const model=' + packed + ';\n' + (root / 'predict.js').read_text() + '\n})();\n'
(root.parent / 'style-model.js').write_text(out)
