# Worked example: soil microbiome coalescence

## Download DigiMic and set up the environment

Install both packages from source in the supplied Conda environment.

```bash
git clone https://github.com/DigiMicOrg/DigiMic-GEM.git
git clone https://github.com/DigiMicOrg/DigiMicPy.git
cd DigiMic-GEM
conda env create -f environment.yml
conda activate micrm16s
python -m pip install -e ../DigiMicPy -e ./amplicon_to_gem -e ./gem_traits -e .
python -m pip check
python -c 'from digimic_gem import run; from digimicpy import solve_micrm'
```

The default soil prior requires a 3.6 GB download and about 16 GB of temporary disk space on first use.

## Analyze the parental and coalesced communities

From the DigiMic-GEM checkout, save the parent FASTQs in `16data/parents/`
and the day-60 FASTQs in `16data/day60/` using their original names.
DigiMic-GEM uses R1 and fits each sample independently, processing the
parents first and then the day-60 sample.

```python
from pathlib import Path
import tomllib

from digimic_gem import run

root = Path.cwd()
for batch in ("parents", "day60"):
    with (root / "config.toml").open("rb") as stream:
        config = tomllib.load(stream)
    config["paths"]["raw_data"] = f"16data/{batch}"
    config["paths"]["results"] = f"results/soil-coalescence/{batch}"

    summary = run(config, root)
    for sample, result in summary.items():
        print(sample, result)
    if any(result["status"] != "completed" for result in summary.values()):
        raise RuntimeError(f"Check the workflow results for {batch}")
```

Compare the `observed` and `predicted` columns in each run's
`digimic/abundance_comparison.csv`.

## Data and downloads

These paired-end 16S amplicon data come from Causevic et al. (2025), *Habitat filtering more than microbiota origin controls microbiome transplant outcomes in soil*. The first two samples are day-0 unmixed parental controls. The third sample is their day-60 mixture grown in soil. [Study](https://doi.org/10.1093/ismejo/wraf162) · [BioProject PRJNA1192999](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1192999)

The trio was sampled from two eligible day-60 records (NumPy seed 20261208).
Each sample had an archived run and fit, with at most 20 genera at 1% abundance or higher.

| Role | Alias | Run | BioSample | Raw FASTQ |
|---|---|---|---|---|
| Parent 1 | MC_T0_NA2 | SRR31565984 | SAMN45125650 | [R1](https://ftp.sra.ebi.ac.uk/vol1/fastq/SRR315/084/SRR31565984/SRR31565984_1.fastq.gz) · [R2](https://ftp.sra.ebi.ac.uk/vol1/fastq/SRR315/084/SRR31565984/SRR31565984_2.fastq.gz) |
| Parent 2 | MC_T0_SA2 | SRR31565947 | SAMN45125654 | [R1](https://ftp.sra.ebi.ac.uk/vol1/fastq/SRR315/047/SRR31565947/SRR31565947_1.fastq.gz) · [R2](https://ftp.sra.ebi.ac.uk/vol1/fastq/SRR315/047/SRR31565947/SRR31565947_2.fastq.gz) |
| Day-60 coalescence | MC_2m_SN2 | SRR31565955 | SAMN45125762 | [R1](https://ftp.sra.ebi.ac.uk/vol1/fastq/SRR315/055/SRR31565955/SRR31565955_1.fastq.gz) · [R2](https://ftp.sra.ebi.ac.uk/vol1/fastq/SRR315/055/SRR31565955/SRR31565955_2.fastq.gz) |

## Within-sample fits

Each plot shows the 16 most abundant observed genera.

![Parent 1 observed abundances and MiCRM fit](_static/soil-coalescence/parent-1.svg)

![Parent 2 observed abundances and MiCRM fit](_static/soil-coalescence/parent-2.svg)

![Day-60 observed abundances and MiCRM fit](_static/soil-coalescence/day-60.svg)
