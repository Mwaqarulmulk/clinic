/**
 * GLB optimizer for the hero 3D model.
 * - Draco-compresses geometry (~10x smaller)
 * - Resizes/compresses embedded textures (WebP)
 * - Welds + simplifies redundant vertices
 *
 * Run: node scripts/optimize-glb.mjs
 */
import { NodeIO } from "@gltf-transform/core";
import {
  dedup,
  weld,
  simplify,
  prune,
  textureCompress,
  draco,
} from "@gltf-transform/functions";
import { EXTTextureWebP, KHRDracoMeshCompression } from "@gltf-transform/extensions";
import { createDecoderModule, createEncoderModule } from "draco3dgltf";
import { MeshoptSimplifier } from "meshoptimizer";
import sharp from "sharp";
import { promises as fs } from "node:fs";

const IN = "3d/Copilot3D-efde25f5-0b19-4978-a53b-48fae4c05a9c.glb";
const OUT = "public/models/tooth.glb";

const before = (await fs.stat(IN)).size;

// WebP encoder provider for textureCompress codecs map
const webpProvider = async () => async (u8, opts) =>
  sharp(Buffer.from(u8))
    .resize({
      width: opts.resize[0],
      height: opts.resize[1],
      fit: "inside",
      withoutEnlargement: true,
    })
    .toFormat("webp", { quality: 75 })
    .toBuffer()
    .then((b) => new Uint8Array(b));

// gltf-transform expects { decodeGeometry, encodeGeometry }-style deps
const decoder = await createDecoderModule();
const encoder = await createEncoderModule();

const io = new NodeIO().registerDependencies({
  "draco3d.decoder": decoder,
  "draco3d.encoder": encoder,
});

const doc = await io.read(IN);

await doc.transform(
  prune(),
  dedup(),
  weld({ tolerance: 0.0001 }),
  // Mesh decimation — keep quality high, cut triangles ~65%
  simplify({ simplifier: MeshoptSimplifier, ratio: 0.35, error: 0.001 }),
  // Compress textures to WebP, cap longest edge at 512px
  textureCompress({
    targetFormat: "webp",
    resize: [512, 512],
    codecs: { webp: webpProvider() },
  }),
  // Draco geometry compression (registers the extension on the document)
  draco({
    encoder,
    method: "EDGEBREAKER",
    encodeSpeed: 3,
    decodeSpeed: 3,
    quantizationVolume: "mesh",
    quantizePosition: 14,
    quantizeNormal: 10,
    quantizeTexcoord: 12,
    quantizeColor: 8,
    quantizeGeneric: 12,
  })
);

// Register the extension CLASSES (v4 API: registerExtensions takes classes,
// which expose a static .register() and .EXTENSION_NAME) so the IO can
// serialize Draco + WebP data.
io.registerExtensions([KHRDracoMeshCompression, EXTTextureWebP]);

await fs.mkdir("public/models", { recursive: true });
await io.write(OUT, doc);

const after = (await fs.stat(OUT)).size;
console.log(`Before: ${(before / 1e6).toFixed(2)} MB`);
console.log(`After:  ${(after / 1e6).toFixed(2)} MB`);
console.log(`Saved:  ${((1 - after / before) * 100).toFixed(1)}%`);
console.log(`Written: ${OUT}`);
