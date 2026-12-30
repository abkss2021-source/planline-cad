# PlanLine CAD

A small, dependency-free, open-source 2D drafting tool for drawing and measuring simple building-plan geometry in a browser. Intended as a starting point for CAD users who do not have desktop drafting software.

## Run locally

Download or clone the repository, then open `index.html` in a modern desktop or mobile browser. Keep `cad.js` in the same directory. No installation, server, signup, or paid subscription is required.

## Features

- Draw lines, rectangles and circles using clicks/taps or exact coordinates.
- Millimetre-based drawing coordinates with configurable grid snapping.
- Select objects to see length, perimeter and circle area.
- Pan, zoom, fit, delete, undo and redo.
- Import and export basic ASCII DXF geometry. Export uses the R12 (AC1009) format with LINE and CIRCLE entities, on layer 0.
- All drawing operations run locally; nothing is uploaded.

## Limitations

This is a starter project, not a full CAD or BIM system. Import supports only 2D LINE and CIRCLE entities in the DXF ENTITIES section. Other entities, blocks, layer metadata, line styles, Z coordinates, dimensions and text are not retained. Import reports skipped unsupported entities. Imported numeric coordinates are treated as millimetres; verify your source units and exported scale in your target CAD program. No DWG, RVT, IFC or Revit conversion is implemented. DXF export has not been independently tested in commercial CAD software. Do not rely on this tool alone for construction or engineering decisions.

## Tests

Node.js 20 or newer:
```sh
node --test tests/cad.test.js
```
The tests cover geometry, DXF round-trips and unsupported input.

## Planned IFC exchange (not implemented)

The next milestone is interoperable building-plan exchange using IFC, not direct
RVT conversion. Planned stages:

1. Add layers, semantic walls, openings, and storeys to the drawing model.
2. Define explicit millimetre/metre conversion and stable entity identifiers.
3. Prototype IFC4 export of supported building elements and validate with an IFC
   schema validator and independent BIM viewer.
4. Prototype IFC import for a documented subset of plan geometry.
5. Test round-trip geometry and units with IFC-capable applications, including
   Revit when available.

DXF drawings are only geometry: walls and other BIM elements will require
explicit classification. Lossless Revit round-trip editing is not promised.

## Contributing

Issues and pull requests are welcome. Suggested next features: layer support, polyline parsing, dimension annotations, endpoint snapping and automated browser interaction tests.

## License

MIT. See LICENSE.
