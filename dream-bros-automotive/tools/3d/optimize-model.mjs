import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, quantize, textureCompress, simplifyPrimitive, resample } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
const [,, src, dst] = process.argv;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(src);
await MeshoptSimplifier.ready;
await doc.transform(dedup(), weld());
// Body panels and glass keep every vertex so reflections stay smooth; hidden and small parts are thinned.
for (const mesh of doc.getRoot().listMeshes()) {
  const n = mesh.getName();
  if (/^Body/.test(n) && !/Wipers|Underside|HoodInterior|HoodUnder/.test(n)) continue;
  const heavy = /Interior|Engine|Wipers|Underside|Axles|Pedal/.test(n);
  for (const prim of mesh.listPrimitives()) simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio: heavy ? 0.3 : 0.6, error: heavy ? 0.004 : 0.0008 });
}
await doc.transform(prune(), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 82 }));
await io.write(dst, doc);
