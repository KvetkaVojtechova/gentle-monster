export type Finish = "acetate" | "metal" | "leather";

export type Colorway = {
  id: string;
  name: string;
  frame: string;
  lens: string;
  finish: Finish;
  /** Temples can be wrapped in leather independently of the front. */
  templeFinish?: Finish;
  templeColor?: string;
};

export type FrameShape = {
  /** Half width / half height of one lens opening, in scene units. */
  a: number;
  b: number;
  /** Superellipse exponent: 2 = oval, higher = squarer. */
  n: number;
  /** How much the outer side is crushed downward (0–1). */
  crush: number;
  /** Upswept outer corner (cat-eye), 0–1. */
  lift: number;
  /** Rim thickness. */
  rim: number;
  /** Front frame depth. */
  depth: number;
  /** Half of the gap between the two lenses. */
  bridge: number;
};

export type Piece = {
  slug: string;
  code: string;
  name: string;
  kind: "Sunglasses" | "Optical";
  tagline: string;
  description: string;
  shape: FrameShape;
  colorways: Colorway[];
  specs: { label: string; value: string }[];
};

export const collection: Piece[] = [
  {
    slug: "crushed-square",
    code: "DCN-01",
    name: "Crushed Square",
    kind: "Sunglasses",
    tagline: "A square frame, pressed until it gives.",
    description:
      "A classic square silhouette compressed on its outer edge, as if folded under weight and set again. Thick polished acetate keeps the crush legible from every angle.",
    shape: { a: 0.3, b: 0.22, n: 6, crush: 0.38, lift: 0, rim: 0.055, depth: 0.075, bridge: 0.07 },
    colorways: [
      { id: "01", name: "Black", frame: "#0c0c0d", lens: "#1a1a1a", finish: "acetate" },
      { id: "W2", name: "Bone", frame: "#e4ddd0", lens: "#2b2a26", finish: "acetate" },
      { id: "R4", name: "Oxide", frame: "#5a1a14", lens: "#2a1410", finish: "acetate" },
    ],
    specs: [
      { label: "Front", value: "Polished acetate, 7.5 mm" },
      { label: "Lens", value: "Smoke, UV400" },
      { label: "Lens width", value: "54 mm" },
      { label: "Bridge", value: "18 mm" },
    ],
  },
  {
    slug: "volume",
    code: "DCN-02",
    name: "Volume",
    kind: "Sunglasses",
    tagline: "Oversized, to widen the edge of sight.",
    description:
      "An exaggerated, high-volume front that pushes past the face and opens the peripheral view. The rim is cut thick and left heavy on purpose.",
    shape: { a: 0.38, b: 0.3, n: 3.6, crush: 0.12, lift: 0.08, rim: 0.085, depth: 0.1, bridge: 0.06 },
    colorways: [
      { id: "01", name: "Black", frame: "#0b0b0b", lens: "#121212", finish: "acetate" },
      { id: "C1", name: "Clear", frame: "#d9dcd8", lens: "#3a3a36", finish: "acetate" },
      { id: "BR", name: "Umber", frame: "#3b2414", lens: "#2b1a0d", finish: "acetate" },
    ],
    specs: [
      { label: "Front", value: "Acetate, 10 mm" },
      { label: "Lens", value: "Black, UV400" },
      { label: "Lens width", value: "62 mm" },
      { label: "Bridge", value: "16 mm" },
    ],
  },
  {
    slug: "second-skin",
    code: "DCN-03",
    name: "Second Skin",
    kind: "Sunglasses",
    tagline: "Narrow, upswept, wrapped tight in leather.",
    description:
      "A slim, sharply lifted profile sheathed in leather so the frame reads as a second skin. White stitching sits on each temple.",
    shape: { a: 0.32, b: 0.11, n: 4, crush: 0.2, lift: 0.55, rim: 0.04, depth: 0.06, bridge: 0.05 },
    colorways: [
      { id: "01", name: "Black leather", frame: "#121110", lens: "#0d0d0d", finish: "leather" },
      { id: "BR", name: "Cognac leather", frame: "#5b3017", lens: "#1c120b", finish: "leather" },
      { id: "W1", name: "Chalk leather", frame: "#dcd6cb", lens: "#222222", finish: "leather" },
    ],
    specs: [
      { label: "Front", value: "Leather-wrapped acetate" },
      { label: "Temples", value: "Leather, hand-stitched" },
      { label: "Lens width", value: "58 mm" },
      { label: "Bridge", value: "15 mm" },
    ],
  },
  {
    slug: "floating-stitch",
    code: "DCN-04",
    name: "Floating Stitch",
    kind: "Optical",
    tagline: "A fine metal line with stitching that drifts.",
    description:
      "A slim round metal frame. The four stitches leave the temple and travel along the rim, woven loosely around the edge.",
    shape: { a: 0.27, b: 0.23, n: 2.4, crush: 0.06, lift: 0.04, rim: 0.018, depth: 0.028, bridge: 0.085 },
    colorways: [
      { id: "S", name: "Silver", frame: "#d6d6d6", lens: "#e8f0f0", finish: "metal", templeFinish: "leather", templeColor: "#151413" },
      { id: "G", name: "Gold", frame: "#c9a25a", lens: "#f2ede0", finish: "metal", templeFinish: "leather", templeColor: "#2d1a0f" },
      { id: "GM", name: "Gunmetal", frame: "#4a4c50", lens: "#e5ebee", finish: "metal", templeFinish: "leather", templeColor: "#0e0e0e" },
    ],
    specs: [
      { label: "Front", value: "Titanium, 1.8 mm" },
      { label: "Lens", value: "Clear demo lens" },
      { label: "Lens width", value: "49 mm" },
      { label: "Bridge", value: "21 mm" },
    ],
  },
  {
    slug: "shield",
    code: "DCN-05",
    name: "Shield",
    kind: "Sunglasses",
    tagline: "Reconstructed from a mask.",
    description:
      "A broad, rising shape with a chrome front. It sits between a visor and a pair of glasses: familiar, then slightly wrong.",
    shape: { a: 0.35, b: 0.19, n: 3, crush: 0.1, lift: 0.3, rim: 0.03, depth: 0.05, bridge: 0.03 },
    colorways: [
      { id: "CR", name: "Chrome", frame: "#e6e6e6", lens: "#0f1418", finish: "metal" },
      { id: "BK", name: "Black chrome", frame: "#232426", lens: "#090909", finish: "metal" },
      { id: "BL", name: "Ice", frame: "#d4dde4", lens: "#1d3746", finish: "metal" },
    ],
    specs: [
      { label: "Front", value: "Mirror-polished metal" },
      { label: "Lens", value: "Tinted, UV400" },
      { label: "Lens width", value: "64 mm" },
      { label: "Bridge", value: "12 mm" },
    ],
  },
  {
    slug: "collapsed-oval",
    code: "DCN-06",
    name: "Collapsed Oval",
    kind: "Optical",
    tagline: "An oval that sank on one side.",
    description:
      "A soft oval that has lost its balance and slumped outward. Translucent acetate shows the collapse in the light.",
    shape: { a: 0.29, b: 0.2, n: 2.1, crush: 0.45, lift: -0.1, rim: 0.05, depth: 0.07, bridge: 0.075 },
    colorways: [
      { id: "T", name: "Smoke", frame: "#3c3836", lens: "#e9e9e4", finish: "acetate" },
      { id: "G2", name: "Moss", frame: "#3d4433", lens: "#ecece4", finish: "acetate" },
      { id: "W", name: "Milk", frame: "#efeae1", lens: "#f2f2ee", finish: "acetate" },
    ],
    specs: [
      { label: "Front", value: "Translucent acetate" },
      { label: "Lens", value: "Clear demo lens" },
      { label: "Lens width", value: "52 mm" },
      { label: "Bridge", value: "19 mm" },
    ],
  },
];

export function getPiece(slug: string) {
  return collection.find((p) => p.slug === slug);
}
