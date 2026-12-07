# DigiMic Recipes

[Predicting microbial community abundance](abundance_prediction.ipynb) demonstrates
a synthetic DigiMicPy simulation and a genus-level comparison for ENA sample
ERR1543746. The notebook includes installation, input, execution, and output
instructions. The published page renders the saved notebook and its archived
real-data figure.

To build the page locally from the repository root:

```bash
python -m pip install 'nbconvert==7.16.6'
python -m jupyter nbconvert --to html --output index --output-dir _site abundance_prediction.ipynb
cp abundance_prediction.ipynb _site/
cp -R examples _site/
```

Open `_site/index.html` in a browser. In GitHub repository settings, choose
**Pages → Build and deployment → Source → GitHub Actions** to enable publication
from the workflow on `main`.

[Browse the notebook online](https://digimicorg.github.io/DigiMic-Recipes/)
