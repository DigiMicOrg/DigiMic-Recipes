"""Build the recipe book from the repository notebooks."""

import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import nbformat


def main():
    docs = Path(__file__).resolve().parent
    repo = docs.parent
    notebook_path = repo / "abundance_prediction.ipynb"
    notebook = nbformat.read(notebook_path, as_version=4)
    split = next(
        i for i, cell in enumerate(notebook.cells)
        if cell.cell_type == "markdown" and cell.source.startswith("## 2. ")
    )

    with tempfile.TemporaryDirectory() as tmp:
        source = Path(tmp)
        for name in ("_config.yml", "_toc.yml", "intro.md", "soil-coalescence.md", "logo.svg"):
            shutil.copy2(docs / name, source / name)
        for notebook_file in docs.glob("*.ipynb"):
            shutil.copy2(notebook_file, source / notebook_file.name)
        shutil.copytree(docs / "_static", source / "_static")
        shutil.copytree(repo / "examples", source / "examples")
        shutil.copy2(notebook_path, source / notebook_path.name)

        chapters = {
            "simulation": notebook.cells[1:split],
            "real-data": notebook.cells[split:],
        }
        for name, cells in chapters.items():
            cells[0].source = "# " + cells[0].source.split(". ", 1)[1]
            for cell in cells:
                if cell.cell_type == "markdown":
                    cell.source = re.sub(r"^### ", "## ", cell.source, flags=re.MULTILINE)
            chapter = nbformat.v4.new_notebook(cells=cells, metadata=notebook.metadata)
            nbformat.write(chapter, source / f"{name}.ipynb")

        subprocess.run(
            ["jupyter-book", "build", str(source), "--path-output", str(repo / "_site"),
             "--warningiserror"],
            check=True,
        )
    html = repo / "_site" / "_build" / "html"
    shutil.copy2(notebook_path, html / notebook_path.name)
    shutil.copytree(repo / "examples", html / "examples", dirs_exist_ok=True)
    (html / ".nojekyll").touch()


if __name__ == "__main__":
    main()
