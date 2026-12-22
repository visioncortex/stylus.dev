/**
 * Everything the page says and links to, in one place. The copy follows the
 * README in visioncortex/stylus, so the two read alike.
 */

export const REPO = "https://github.com/visioncortex/stylus";
export const VTRACER = "https://vtracer.app";
export const CHANGELOG = `${REPO}/blob/main/CHANGELOG.md`;
export const GETTING_STARTED = "/kb/getting-started";
export const LATEST_RELEASE = `${REPO}/releases/latest`;

export const VERSION = "1.0.0";
const RELEASE = `${REPO}/releases/download/${VERSION}`;

export type OS = "macOS" | "Windows" | "Linux";
export type LinuxPackage = "deb" | "rpm";

export const DOWNLOADS = {
  macOS: `${RELEASE}/Stylus_${VERSION}_universal.dmg`,
  Windows: `${RELEASE}/Stylus_${VERSION}_x64-setup.exe`,
  deb: `${RELEASE}/Stylus_${VERSION}_amd64.deb`,
  rpm: `${RELEASE}/Stylus_${VERSION}_x86_64.rpm`,
} as const;

/** The platform cards in the download section, in order. */
export const PLATFORMS = [
  { os: "macOS", meta: "Universal · Apple silicon and Intel" },
  { os: "Windows", meta: "x64 · Installer" },
  { os: "Linux", meta: "x64 · .deb · .rpm" },
] as const satisfies readonly { os: OS; meta: string }[];

export const HERO = {
  title: "Stylus is the Cursor for graphic design.",
  sub: "Sketch it, describe it, and work on it together, on one canvas you share with Codex or Claude.",
};

/**
 * The hero film: Purrfect Cup goes from three logo directions to a café
 * poster, a shopfront and a takeaway cup in one Stylus project. Encoded by
 * scripts/encode-media.sh; `at` is where each chapter starts, in seconds.
 */
export const FILM = {
  src: "/video/brand-design.mp4",
  poster: "/video/brand-design-poster.jpg",
  width: 1442,
  height: 902,
  label:
    "A Stylus project for a café called Purrfect Cup: an agent explores logo directions, the chosen wordmark is traced to vectors and recoloured, then placed on a poster, a photographed shopfront and a takeaway cup.",
  chapters: [
    { at: 6, title: "Explore art direction with an agent" },
    { at: 18, title: "Communicate precisely with annotations" },
    { at: 25, title: "Vectorize generated artwork with VTracer" },
    { at: 28, title: "Recolour vector shapes with ease" },
    { at: 40, title: "Generate photorealistic artwork too" },
    { at: 55, title: "Work alongside your agent while it works" },
    { at: 60, title: "Use any Google Font" },
    { at: 69, title: "Take full artistic control" },
    { at: 75, title: "Raster effects and filters" },
    { at: 95, title: "Precise path editing" },
    { at: 110, title: "Live vector distortion" },
  ],
};

export const WHY = {
  title: "Why Stylus",
  note: "Most AI image tools give you a flat image and a “try again” button. Stylus gives you a full vector editor with shapes, gradients and layers.",
  cards: [
    {
      title: "One canvas, two pairs of hands.",
      body: "The agent edits real artwork in your project, so its changes can be selected, tweaked and undone like your own.",
    },
    {
      title: "Everything stays editable.",
      body: "Booleans, warps, effects, charts and traced artwork stay live, so you can still change them later.",
    },
    {
      title: "Every direction is kept.",
      body: "Branched history records each edit and who made it, so exploring never costs you a version you liked.",
    },
    {
      title: "Local models, local files.",
      body: "Vectorization and image generation can run on your machine, and projects are self-contained files on your device.",
    },
  ],
};

/** Backdrop palettes, painted behind each product shot. See .backdrop in index.css. */
export type Tone = "lilac" | "peach" | "sage" | "sky" | "rose";

type Credit = { name: string; href: string; photo: string };

export type Feature = {
  id: string;
  title: string;
  body: string;
  /** A five-second clip in public/demos/, with a poster beside it. */
  clip: string;
  alt: string;
  credit?: Credit;
  /** A link under the description, to read further. */
  more?: { label: string; href: string };
};

export type Area = {
  id: string;
  title: string;
  note: string;
  tone: Tone;
  features: Feature[];
  also?: { title: string; body: string }[];
};

const unsplash = (name: string, user: string, photo: string): Credit => ({
  name,
  href: `https://unsplash.com/@${user}?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText`,
  photo: `https://unsplash.com/photos/${photo}?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText`,
});

export const AREAS: Area[] = [
  {
    id: "agentic",
    title: "Agentic graphic design",
    note: "Work with Codex or Claude the way you’d work with a designer sitting next to you: point at things, ask for alternatives, and keep the ones you like.",
    tone: "lilac",
    features: [
      {
        id: "sketch-to-vector",
        title: "Sketch to vector",
        body: "Bring a rough sketch, direct the colours and poses in chat, and get back clean, editable vector paths.",
        clip: "sketch-to-vector",
        alt: "Three hand-drawn cats become colour illustrations in the same poses",
        more: { label: "Follow the tutorial", href: "/kb/sketch-to-vector" },
      },
      {
        id: "redraw-with-agent",
        title: "Redraw with an agent",
        body: "Ask for a new pose, such as “make this cat jump”, and the revised asset updates everywhere it is placed.",
        clip: "redraw-with-agent",
        alt: "An agent redraws a cat illustration into a jumping pose",
        more: { label: "Work with an agent", href: "/kb/work-with-an-agent#single-image" },
      },
    ],
    also: [
      {
        title: "Project and asset threads.",
        body: "Talk about the whole project, or open a focused thread on a single asset.",
      },
      {
        title: "Point instead of describing.",
        body: "Share a selection or mark a canvas region so the agent sees exactly what you mean.",
      },
      {
        title: "Cross-project reference.",
        body: "Give a thread read-only access to another project, such as an existing brand identity, to stay on brand.",
      },
    ],
  },
  {
    id: "generative",
    title: "Local generative models",
    note: "Raster images are first-class assets. You can trace them, cut them out, paint on them and restore earlier versions.",
    tone: "peach",
    features: [
      {
        id: "vectorize",
        title: "Vectorize with VTracer",
        body: "Turn any raster into curves or line art, and compare the trace with the original as you tune its settings.",
        clip: "vectorize-with-vtracer",
        alt: "A raster cat illustration being vectorized with VTracer",
        more: { label: "Learn more at vtracer.app", href: VTRACER },
      },
      {
        id: "generative-fill",
        title: "Generative fill",
        body: "Paint a rough shape, say what it should become, such as a handbag or a belt, and a local model paints it into the photo.",
        clip: "generative-fill",
        alt: "Brushed areas on a photo become a handbag, a belt and windswept hair",
        more: { label: "How to use Generative fill", href: "/kb/local-image-models#fill" },
        credit: unsplash("Dane Wetton", "danewett", "woman-holding-cup-walking-beside-wall-Tl80dkNQE5A"),
      },
      {
        id: "extract-subject",
        title: "Extract subject",
        body: "Describe what to keep and what to leave out, and a local model cuts the subject out onto a transparent background.",
        clip: "extract-subject",
        alt: "A person cut out of a photo onto a transparent background",
        more: { label: "Remove a car from a photo", href: "/kb/remove-from-photo" },
        credit: unsplash(
          "Farshad Sheikhzadeh",
          "farshadsheikhzadeh",
          "a-woman-sitting-on-the-ground-next-to-a-car-IUR8isHHmgI",
        ),
      },
    ],
    also: [
      {
        title: "Paint brush and luma masks.",
        body: "Retouch an image with the paint brush, or paint its luma mask to hide and reveal parts of it.",
      },
      { title: "Remove background.", body: "Remove a solid background in one click." },
      {
        title: "Asset versions.",
        body: "Each image keeps its own versions, and you can restore one without affecting the rest of the project.",
      },
    ],
  },
  {
    id: "drawing",
    title: "Drawing and effects",
    note: "The precision tools you’d expect from a professional illustration app, and everything you make with them remains editable.",
    tone: "sage",
    features: [
      {
        id: "live-geometry",
        title: "Live geometry",
        body: "Unite, subtract, intersect or offset shapes; the originals stay editable and the result follows every move.",
        clip: "live-geometry",
        alt: "Unite, subtract, intersect and offset shapes that stay editable",
        more: { label: "Combine shapes", href: "/kb/geometry#combine" },
      },
      {
        id: "variable-width-stroke",
        title: "Variable-width strokes",
        body: "Widen a line at one anchor and taper it at the next to give it the weight of a real brushstroke.",
        clip: "variable-width-stroke",
        alt: "A stroke widens and tapers between anchors on a bird illustration",
        more: { label: "Make a line thicker and thinner", href: "/kb/select-and-direct-select#stroke-width" },
      },
      {
        id: "gradients",
        title: "Gradients",
        body: "Drag colour stops, move a radial focus point, or bend a mesh, all directly on the canvas.",
        clip: "gradients",
        alt: "Linear, radial and mesh gradients edited on the canvas",
        more: { label: "How the Gradient tool works", href: "/kb/gradient-tool" },
      },
      {
        id: "linked-graphics",
        title: "Linked graphics and live effects",
        body: "Place one vector asset many times and edit it once to update every instance, while each placement keeps its own live effects.",
        clip: "linked-graphic-and-live-effect",
        alt: "Moving the sun in a landscape asset updates both placements, then one placement gets its colour back through a live effect",
      },
    ],
    also: [
      {
        title: "Pen and Pencil.",
        body: "Draw precise Bézier curves or sketch freehand, then refine anchors and handles with Direct Select.",
      },
      {
        title: "Infinite canvas and artboards.",
        body: "Explore freely, then arrange artboards for a presentation or a print layout.",
      },
      {
        title: "Effects panel.",
        body: "Brightness, contrast, blur, drop shadows and clipping masks are all in one place, and you can change them at any time.",
      },
    ],
  },
  {
    id: "typography",
    title: "Typography",
    note: "Set anything from a one-word logo to a multi-page brochure, and change the words whenever you need to.",
    tone: "sky",
    features: [
      {
        id: "text-that-fits",
        title: "Text that fits",
        body: "Justify a column, fit text to a box, or flow a paragraph inside any shape; it reflows as you resize.",
        clip: "typography",
        alt: "Justified, fitted and shape-flowed text examples",
        more: { label: "More about typography", href: "/kb/typography" },
      },
      {
        id: "shape-effects",
        title: "Shape effects",
        body: "Set lettering along a curve or warp a word into an arch, fisheye or twist, and the text stays editable.",
        clip: "shape-effects",
        alt: "Text on a path and an arch-warped STYLUS wordmark",
        more: { label: "Bend text and shapes", href: "/kb/distort" },
      },
    ],
    also: [
      {
        title: "Project themes.",
        body: "Share colours and type styles across artboards so a poster, a menu and a slide deck stay consistent.",
      },
      {
        title: "Full paragraph control.",
        body: "Letter and word spacing, case, indents, paragraph spacing and line height are all in the Typography panel.",
      },
    ],
  },
  {
    id: "diagrams",
    title: "Tables, diagrams and charts",
    note: "Put structured content, flowcharts and data on the same canvas as your illustrations.",
    tone: "rose",
    features: [
      {
        id: "bullets-and-tables",
        title: "Bullets and tables",
        body: "Organise content into bulleted lists and editable tables; double-click a cell to edit it, then press Tab to move to the next.",
        clip: "bullets-and-table",
        alt: "A bulleted launch plan beside an editable milestone table",
        more: { label: "Make a table", href: "/kb/charts-and-tables#tables" },
      },
      {
        id: "connectors",
        title: "Connectors",
        body: "Link shapes into diagrams, and the arrows stay attached and reroute as you rearrange them.",
        clip: "connectors",
        alt: "Idea, Draft and Review boxes linked by connectors that follow a dragged box",
        more: { label: "Connect shapes", href: "/kb/shapes-and-connectors#connect" },
      },
      {
        id: "charts",
        title: "Charts",
        body: "Bar, line and pie charts are driven by real data; edit a value or import a CSV and the artwork updates.",
        clip: "graph-and-chart",
        alt: "Bar, line and donut charts with an editable data table",
        more: { label: "Make a chart", href: "/kb/charts-and-tables#create" },
      },
    ],
  },
  {
    id: "history",
    title: "History and files",
    note: "Every edit is kept, so you can explore freely. Bring in the artwork you already have, and export exactly what you need.",
    tone: "lilac",
    features: [
      {
        id: "branched-history",
        title: "Branched history",
        body: "Jump back to any earlier edit, branch off in a new direction, and pin your favourites as named checkpoints.",
        clip: "branched-history",
        alt: "The History panel lists recent edits and checkpoints",
        more: { label: "How branches work", href: "/kb/branched-history" },
      },
    ],
    also: [
      {
        title: "Clear authorship.",
        body: "History shows which edits came from you and which came from the agent.",
      },
    ],
  },
];

export const FORMATS = [
  { label: "Import", body: "SVG, XSVG, PDF, AI, EPS" },
  {
    label: "Export",
    body: "Individual artboards as SVG or PNG, multipage PDF, or editable XSVG",
  },
  { label: "Save", body: "Stylus saves your edits to a self-contained file on your device" },
];

export const OPEN_SOURCE = {
  title: "Your artwork belongs to you",
  note: "Stylus saves your work in open formats, and the code that reads, renders and edits them is open source. You can keep your artwork forever without paying any company, and build your own automation workflows on top of it.",
  projects: [
    {
      name: "xsvg",
      role: "Format and renderer",
      href: "https://github.com/visioncortex/xsvg",
      body: "An XML graphics format that compiles to plain SVG, adding text layout, live diagrams, mesh gradients and variable-width strokes.",
    },
    {
      name: "xsvg-kit",
      role: "Editing engine and project format",
      href: "https://github.com/visioncortex/xsvg-kit",
      body: "The engine that powers Stylus: the document model, editing operations, rendering and the .xsvgproj project format, which carries every edit and branch of your history.",
    },
  ],
  points: [
    { title: "Keep it forever.", body: "Open-source tools can always read your files, with no subscription required." },
    { title: "Automate it.", body: "Script exports, batch edits or whole pipelines with the same libraries Stylus uses." },
  ],
};

export const STEPS = [
  {
    title: "Download Stylus",
    body: "For macOS, Windows or Linux. On first launch, the Welcome dialog walks you through setup.",
  },
  {
    title: "Go through Welcome",
    body: "Sign in to activate VTracer on your device, install FLUX.2 Klein to generate artwork locally, and connect Codex or Claude Code through its CLI. You can skip any step and finish it later in Settings.",
  },
  {
    title: "Take the tour",
    body: "Finishing Welcome opens the Stylus Tour, an editable sample project with a hands-on “Try it” on every page. Reopen it any time from Help → Open Stylus Tour.",
  },
];
