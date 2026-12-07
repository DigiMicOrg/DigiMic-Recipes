# DigiMic Recipes

[Predicting microbial community abundance](abundance_prediction.ipynb) demonstrates
a synthetic simulation with DigiMic-CRM and a DigiMic-GEM analysis of ENA sample
ERR1543746. The notebook includes installation, input, execution, and output
instructions. The published page renders the saved notebook and its archived
real-data figure.

To build the page locally from the repository root:

```bash
python -m pip install 'jupyter-book==1.0.4'
python docs/build.py
```

Open `_site/_build/html/index.html` in a browser. In GitHub repository settings, choose
**Pages → Build and deployment → Source → GitHub Actions** to enable publication
from the workflow on `main`.

[Browse the notebook online](https://digimicorg.github.io/DigiMic-Recipes/)
