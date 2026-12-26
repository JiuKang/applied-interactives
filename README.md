# Applied Interactives

A collection of self-contained browser experiments. Each project pairs a working example with its input data, assumptions and acceptance checks. The examples use original graphics and synthetic data.

## Experiments

| Project | Run offline | Review |
| --- | --- | --- |
| 01 · Spur gear mesh | [mesh.html](mesh.html) | [Brief, fixtures and acceptance checks](mesh-case.md) · [Test](mesh-check.cjs) |
| 02 · Shift energy monitor | [kiln.html](kiln.html) | [Brief and checks](kiln-case.md) · [Readings](kiln-input.csv) · [Test](kiln-check.cjs) |
| 03 · Tide gauge identity | [beacon.html](beacon.html) | [Frame guide](beacon-case.md) · [Test](beacon-check.cjs) |
| 04 · Starlight Post | [courier.html](courier.html) | [Puzzle brief](courier-case.md) · [Maps](courier-levels.json) · [Test](courier-check.cjs) |

| Gear geometry and power | Metering and time-of-use costs |
| --- | --- |
| [![Two meshing gears](mesh-preview.png)](mesh-case.md) | [![Shift load curve](kiln-preview.png)](kiln-case.md) |
| **Vector motion** | **Puzzle design** |
| [![Tide gauge lockup](beacon-preview.png)](beacon-case.md) | [![A light routing puzzle](courier-preview.png)](courier-case.md) |

## Run locally

Download a snapshot of the repository, extract it, then run this command from the root directory with Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [the local directory](http://127.0.0.1:8080/) and choose an experiment. Each standalone page also works offline by opening its HTML file. Press Ctrl+C to stop the server.

## Verify a result

Use the sample inputs in the project notes, check the reported values and exercise the stated edge cases. For a reproducible review, keep the commit ID with your observations. All calculations are demonstrations with stated assumptions.


## Run the checks

Use Node.js 22 or newer from an extracted snapshot. The checks use only built-in modules.

```sh
node mesh-check.cjs
node kiln-check.cjs
node beacon-check.cjs
node courier-check.cjs
```

The motion study has no soundtrack. The puzzle stores only a nine-entry array of best move counts in browser storage. All four examples work without an internet connection.
