# Applied Interactives

A collection of self-contained browser experiments. Each project pairs a working example with its input data, assumptions and acceptance checks. The examples use original graphics and synthetic data.

## Experiments

| Project | Run offline | Review |
| --- | --- | --- |
| 01 · Spur gear mesh | [mesh.html](mesh.html) | [Brief, fixtures and acceptance checks](mesh-case.md) · [Test](mesh-check.cjs) |
| 02 · Shift energy monitor | [kiln.html](kiln.html) | [Brief and checks](kiln-case.md) · [Readings](kiln-input.csv) · [Test](kiln-check.cjs) |

## Run locally

Download a snapshot of the repository, extract it, then run this command from the root directory with Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [the local directory](http://127.0.0.1:8080/) and choose an experiment. Each standalone page also works offline by opening its HTML file. Press Ctrl+C to stop the server.

## Verify a result

Use the sample inputs in the project notes, check the reported values and exercise the stated edge cases. For a reproducible review, keep the commit ID with your observations. All calculations are demonstrations with stated assumptions.
