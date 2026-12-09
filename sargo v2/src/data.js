// All copy and data in one place so it is easy to edit.

// `to` is a router path; '/#id' links scroll to a section on the home page
export const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/#parts', label: 'Products' },
  { to: '/infrastructure', label: 'Infrastructure' },
  { to: '/#certifications', label: 'Quality' },
  { to: '/customers', label: 'Customers' },
];

export const credentials = [
  'IATF 16949:2016 certified',
  'ISO 9001:2015',
  'ISO 14001:2015',
  'ISO 45001:2018',
  'Approved Tier-2 supplier to Maruti Suzuki',
  'MACE programme completed',
  '3 manufacturing units in Haryana',
  'Exporting to Brazil · Thailand · Argentina',
];

// `headline: true` stats appear in the counter band and the 3D story; all appear on the About datasheet
export const stats = [
  { value: 450, suffix: '+', label: 'Parts variety', headline: true },
  { value: 250, suffix: '+', label: 'Team members', headline: true },
  { value: 80, suffix: '+', label: 'Machines', headline: true },
  { value: 25, suffix: ' Lakh+', label: 'Pieces made every month', headline: true },
  { value: 20, suffix: '+', label: 'OEM & Tier-1 customers' },
  { value: 'products', suffix: '', label: 'Product families' }, // filled in below from the product list
  { value: 3, suffix: '', label: 'Manufacturing units' },
  { value: 30, suffix: '+', label: 'Years in production' },
];
// vehicle makers we are an approved Tier-2 supplier to (shown above the customer list)
export const oems = [
  { name: 'Mahindra', img: '/logos/oem/mahindra.svg' },
  { name: 'Maruti Suzuki', img: '/logos/oem/suzuki.svg' },
  { name: 'Toyota', img: '/logos/oem/toyota.svg' },
  { name: 'Nissan', img: '/logos/oem/nissan.svg' },
  { name: 'Tata Motors', img: '/logos/oem/tata.svg' },
];
export const headlineStats = stats.filter(s => s.headline);

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'tubular', label: 'Tubular' },
  { id: 'turned', label: 'Turned & machined' },
  { id: 'sheet', label: 'Sheet metal' },
];

export const products = [
  { name: 'Loops', cat: 'tubular', img: '/loops.jpeg', desc: 'Standard precision loop components manufactured to exact tolerances for automotive suspension and chassis systems.' },
  { name: 'Taper I/D loop', cat: 'tubular', img: '/taper-id-loop.jpeg', desc: 'Loops with a tapered inner diameter, engineered for a precise fit in multi-component assemblies.' },
  { name: 'Turned rolled loops', cat: 'tubular', img: '/turned-rolled-loop.jpeg', desc: 'Turned and rolled loops combining tight dimensional accuracy with a clean surface finish.' },
  { name: 'Swaged loops', cat: 'tubular', img: '/swagged loops.jpeg', desc: 'Swage-formed loops with strong structural integrity and repeatable dimensions at volume.' },
  { name: 'Sheet rolled loop', cat: 'tubular', img: '/sheet-rolled-loops.jpeg', desc: 'Loops rolled from sheet for consistent wall thickness and form.' },
  { name: 'Mounting sleeves', cat: 'tubular', img: '/mointing-sleeve.jpeg', desc: 'Tubular mounting sleeves built for long-life performance in critical automotive applications.' },
  { name: 'Attachment rings', cat: 'tubular', img: '/attachment rings.jpeg', desc: 'Ring components engineered for secure, reliable attachment across assembly configurations.' },
  { name: 'Turned components', cat: 'turned', img: '/turned-components.jpeg', desc: 'Parts produced on CNC turning centres to customer-specific tolerances.' },
  { name: 'Arm shaft', cat: 'turned', img: '/arm-shaft.jpeg', desc: 'Shaft components machined for consistent geometry and reliable performance in service.' },
  { name: 'Piston rod / super finished shaft', cat: 'turned', img: '/piston-rod.jpeg', desc: 'Super-finished shafts with surface roughness to OEM standards, made for shock absorbers.' },
  { name: 'Suspension bushes', cat: 'turned', img: '/suspension-bushes.jpeg', desc: 'Suspension components for vibration damping, noise reduction and long service life.' },
  { name: 'Retainer', cat: 'turned', img: '/retainer.jpeg', desc: 'Retention components machined for reliable retention across automotive assemblies.' },
  { name: 'Retainer / cylinder ends', cat: 'turned', img: '/retainercylinder ends.jpeg', desc: 'Cylinder end components made to tight tolerances for hydraulic and pneumatic systems.' },
  { name: 'Machined sleeve', cat: 'tubular', img: '/parts/machined-sleeve.webp', desc: 'Short tubular sleeve with a machined bore and chamfered faces, cut and finished to size.' },
  { name: 'Dust cover', cat: 'tubular', img: '/parts/dust-cover.webp', desc: 'Thin-wall tubular dust cover with a clean satin finish, shielding the shock absorber’s piston rod from dirt and debris.' },
  { name: 'Precision bushes', cat: 'turned', img: '/parts/precision-bushes.webp', desc: 'Turned bushes with a machined bore and chamfered ends for a precise press fit.' },
  { name: 'Threaded outer cylinder tube', cat: 'turned', img: '/parts/threaded-cylinder-tube.webp', desc: 'Outer cylinder tube with an internal thread machined at the open end, ready for assembly.' },
  { name: 'Bored outer cylinder tube', cat: 'turned', img: '/parts/bored-cylinder-tube.webp', desc: 'Outer cylinder tube with a turned, stepped bore at the open end.' },
  { name: 'Sheet metal parts', cat: 'sheet', img: '/sheet-metal-parts.jpeg', desc: 'Sheet metal components produced by stamping, forming and welding.' },
  { name: 'Casing bottom sub-assemblies', cat: 'sheet', img: '/casing-bottom.jpeg', desc: 'Complete shock absorber casing bottom sub-assemblies, built to OEM quality and dimensional standards.' },
];

export const process = [
  { title: 'Drawing review', body: 'Your drawing, tolerances and volumes are reviewed with our engineers before any tooling is made.' },
  { title: 'Cut & form', body: 'Tube and sheet stock is cut, rolled, swaged and pressed into shape on dedicated lines.' },
  { title: 'Turn & machine', body: 'Bores, grooves, tapers and finished surfaces are turned and machined to size on CNC centres.' },
  { title: 'Inspect', body: 'Parts are measured against the drawing under an IATF 16949 quality system.' },
  { title: 'Dispatch', body: 'Packed and shipped to assembly lines across India, and exported to South America and Southeast Asia.' },
];

export const certifications = [
  { std: 'ZED Gold', scope: 'MSME Sustainable (ZED) certification — Zero Defect Zero Effect, Government of India', site: 'IMT Faridabad', issuer: 'Ministry of MSME', no: '30082025_513901', valid: 'Aug 2028', featured: true, img: '/certs/zed-gold.webp', issued: 'Aug 2025' },
  { std: 'IATF 16949:2016', scope: 'Automotive quality management — sheet metal & tubular components', site: 'Unit 3, IMT Faridabad', issuer: 'BSI', no: 'FS 9 1EV', valid: 'Jan 2027' },
  { std: 'ISO 14001:2015', scope: 'Environmental management — tubular & sheet metal components', site: 'Unit 2, Palwal', issuer: 'Magnitude Management Services', no: '24ME6SU58', valid: 'Jun 2027' },
  { std: 'ISO 45001:2018', scope: 'Occupational health & safety management', site: 'Unit 2, Palwal', issuer: 'Magnitude Management Services', no: '24ME6OSH19', valid: 'Jun 2027' },
  { std: 'ISO 9001:2015', scope: 'Quality management system', site: 'All units', issuer: '—', no: '—', valid: '—' },
  { std: 'Maruti Tier-2', scope: 'Approved supplier to Maruti Suzuki India', site: 'Supplier approval', issuer: 'Maruti Suzuki', no: '—', valid: '—' },
  { std: 'MACE', scope: "Maruti's programme for system implementation — completed", site: 'Programme', issuer: 'Maruti Suzuki', no: '—', valid: '—' },
];

// descriptions carried over from the original site's Clients section
export const clients = [
  { name: 'Tenneco', img: '/tenneco.jpeg', desc: 'Global Tier-1 in ride performance and clean air' },
  { name: 'Gabriel India', img: '/gabriel.jpeg', desc: 'Shock absorbers and ride control — an Anand Group company' }, // the original site's gabriel.jpeg shows the Anand Group logo
  { name: 'Prospira', img: '/prospira.jpeg', desc: 'Precision ride dynamics components' },
  { name: 'Motherson', img: '/logos/motherson.webp', tall: true, desc: 'Global automotive components group' },
  { name: 'Marelli', img: '/marelli.jpeg', desc: 'Global automotive systems supplier' },
  { name: 'Hutchinson', img: '/hutchinson.jpeg', desc: 'Vibration control and sealing solutions' },
  { name: 'Anand NVH Products', img: '/anand.jpeg', desc: 'Anti-vibration (NVH) automotive products' },
  { name: 'Talbros', img: '/talbros.jpeg', desc: 'Automotive components manufacturer' },
  { name: 'Global Automotive', img: '/global.jpeg', desc: 'Supply chain partner' },
  { name: 'Imperial', img: '/imperial.jpeg', desc: 'Automotive components manufacturer' },
  { name: 'GB Rubber Products', img: '/gbrubberprodcuts.jpeg', desc: 'Rubber and polymer automotive components' },
  { name: 'Citizen', img: '/citizen.jpeg', desc: 'Precision CNC machining' },
  { name: 'Bony Polymers', img: '/bony.jpeg', desc: 'Polymer solutions' },
  { name: 'Sabohema', img: '/sabohema.jpeg', desc: 'Shock absorber components specialist' },
  { name: 'Mansons', img: '/mansons.jpeg', desc: 'Automotive supply chain' },
  { name: 'ATOP', img: '/atop.jpeg', desc: 'Auto component manufacturer' },
  { name: 'Kobex', img: '/kobex.jpeg', desc: 'Automotive engineering' },
  { name: 'Rambal', img: '/logos/rambal.webp', desc: 'Automotive components manufacturer' },
  { name: 'NVK Autotech India', img: '/logos/nvk.webp', desc: 'Automotive components manufacturer' },
  { name: 'Gowell Rubber Industries', img: '/logos/gowell.webp', desc: 'Rubber automotive components' },
  { name: 'Krishna Industries', desc: 'Automotive components manufacturer' },
  { name: 'Mark Exhaust', desc: 'Automotive exhaust systems' },
  { name: 'Acrete', img: '/logos/acrete.webp', desc: 'Automotive components manufacturer' },
];

export const origin = { name: 'Faridabad', lat: 28.41, lon: 77.31 };

// lat/lon are the main commercial hubs, used to draw arcs on the globe
export const exportsTo = [
  { country: 'Thailand', region: 'Southeast Asia', km: '≈ 2,900 km', lat: 13.75, lon: 100.5 },
  { country: 'Brazil', region: 'South America', km: '≈ 14,200 km', lat: -23.55, lon: -46.63 },
  { country: 'Argentina', region: 'South America', km: '≈ 15,800 km', lat: -34.6, lon: -58.38 },
];

export const awards = [
  { title: 'Excellence in Quality Award', tag: 'Quality', img: '/award1.jpeg' },
  { title: 'Outstanding Supplier Award', tag: 'Supplier performance', img: '/awards2.jpeg' },
  { title: 'Maruti MACE Achievement', tag: 'Maruti', img: '/award3.jpeg' },
  { title: 'Manufacturing Innovation', tag: 'Innovation', img: '/award4.jpeg' },
  { title: 'Industry Leadership Award', tag: 'Legacy', img: '/awards5.jpeg' },
];

export const plants = [
  {
    tag: 'Unit 1', name: 'Mathura Road',
    address: '12/2, Mathura Road, Faridabad, Haryana 121003',
    embed: 'https://maps.google.com/maps?q=12%2F2+Mathura+Road+Faridabad+Haryana+121003&output=embed&z=15',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=12%2F2+Mathura+Road+Faridabad+Haryana+121003+India',
  },
  {
    tag: 'Unit 2', name: 'Palwal',
    address: 'Palwal Rd, Vill. Khajurka, Palwal, Haryana 121102',
    embed: 'https://maps.google.com/maps?q=Khajurka+Palwal+Haryana+121102+India&output=embed&z=14',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=Khajurka+Palwal+Haryana+121102+India',
  },
  {
    tag: 'Unit 3', name: 'IMT Faridabad',
    address: 'Plot 884, IMT Main Rd, Sector 69, Faridabad, Haryana 121004',
    embed: 'https://maps.google.com/maps?q=IMT+Sector+69+Faridabad+Haryana+121004&output=embed&z=15',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=IMT+Sector+69+Faridabad+Haryana+121004+India',
  },
];

export const contact = {
  emails: ['sargotools@yahoo.com', 'info@sargotools.com'],
  phones: [
    { label: '+91 98911 98363', href: 'tel:+919891198363' },
    { label: '+91 98103 54860', href: 'tel:+919810354860' },
  ],
};

// "Send a drawing" opens the visitor's own email app, addressed to us, so they can attach any file
const DRAWING_BODY = [
  'Hello Sargo Tools team,',
  '',
  'Please find our drawing attached for a quotation.',
  '',
  'Part name:',
  'Quantity (per month or per order):',
  'Material / finish:',
  'Required by:',
  '',
  'Name:',
  'Company:',
  'Phone:',
].join('\n');
export const drawingMailto = `mailto:sargotools@yahoo.com?subject=${encodeURIComponent('Drawing for quotation')}&body=${encodeURIComponent(DRAWING_BODY)}`;

export const productOptions = [
  'Loops (standard / taper / turned / sheet / swaged)',
  'Mounting sleeves',
  'Suspension bushes',
  'Turned components',
  'Arm shaft',
  'Piston rod / super finished shaft',
  'Sheet metal parts',
  'Casing bottom sub-assemblies',
  'Attachment rings',
  'Retainer / cylinder ends',
  'Sleeves & bushes',
  'Outer cylinder tubes (threaded / bored)',
  'Dust covers',
  'Something else (build to drawing)',
];

// keep the stat in sync with the product list
stats.find(s => s.value === 'products').value = products.length;

// ---------- About page (content from the original site) ----------
export const about = {
  intro: 'Sargo Tools Pvt. Ltd. was founded with a singular mission: to manufacture world-class precision components for the automotive industry. Three decades later, that commitment drives every component we produce.',
  story: [
    "Headquartered in Faridabad, Haryana — India's industrial heartland — Sargo Tools has grown from a single manufacturing unit into a multi-facility operation serving 20+ clients across the automotive Tier-1 and OEM segments.",
    'We manufacture tubular components and sheet metal components, along with turned and machined parts. We are an approved Tier-2 supplier to Maruti Suzuki and have successfully completed Maruti\'s MACE activity programme for system implementation.',
    'Our quality systems are certified to IATF 16949, ISO 9001, ISO 14001 and ISO 45001.',
  ],
  highlights: [
    { value: '100%', label: 'On-time delivery' },
    { value: 'Zero', label: 'Compromise on quality' },
    { value: '3', label: 'Continents served' },
  ],
  values: [
    { title: 'Zero-defect quality', desc: 'Certified quality systems and a commitment to products with zero defects at every stage.' },
    { title: 'Continuous improvement', desc: 'Better processes, tooling and methods, year after year.' },
    { title: 'Customer first', desc: 'Long-standing partnerships built on accountability, ethical practice and trust.' },
    { title: 'Global standards', desc: 'Meeting the demands of international OEMs and Tier-1 suppliers.' },
  ],
  pillars: [
    { title: 'Quality policy', desc: 'We are committed to supplying products with zero defects.' },
    { title: 'Our team', desc: 'Our people are what drive us to the top of this industry.' },
    { title: 'Client satisfaction', desc: 'A client-centric approach with ethical practices and top-quality products.' },
  ],
};

// ---------- Infrastructure (machines in our plants) ----------
export const machineGroups = [
  { id: 'turning', label: 'Turning' },
  { id: 'cutting', label: 'Cutting' },
  { id: 'forming', label: 'Finishing & forming' },
  { id: 'quality', label: 'Quality & marking' },
  { id: 'utilities', label: 'Utilities' },
];

// cover: photo fills the frame (shop-floor shots); otherwise the machine sits on white
export const machines = [
  {
    name: 'Twin-spindle CNC lathe', type: 'Dual-spindle CNC turning centre', group: 'turning',
    img: '/machines/jaewoo-twin-g-165.webp',
    desc: 'Gantry-loaded twin-spindle CNC lathe that machines both sides of a part in a single setup — for consistent turned diameters, bores and faces at volume.',
    tags: ['CNC turning', 'Dual spindle', 'Gantry loading'],
  },
  {
    name: 'CNC lathe', type: 'CNC turning centre', group: 'turning',
    img: '/machines/lmw-s-turn-1.webp',
    desc: 'Compact CNC lathe for precise bores, grooves, tapers and threads on turned and machined parts.',
    tags: ['CNC turning', 'CNC control', 'Tight tolerances'],
  },
  {
    name: 'Cam automatic lathe', type: 'Cam-operated automatic lathe', group: 'turning',
    img: '/machines/sikka-automat-a42.webp',
    desc: 'Cam-driven bar automatic that turns, forms and parts off small components continuously, with very short cycle times.',
    tags: ['Bar fed', 'Cam operated', 'High volume'],
  },
  {
    name: 'Automatic lathe', type: 'Multi-slide bar automatic', group: 'turning',
    img: '/machines/yash-automatic-lathe.webp',
    desc: 'Multi-slide automatic with multiple cross slides, built for repeatable small turned parts straight from bar stock.',
    tags: ['Automatic turning', 'Bar fed', 'Repeatable'],
  },
  {
    name: 'Automatic lathe line', type: 'Bar-fed automatic lathes', group: 'turning',
    img: '/machines/traub-type-automatic.webp',
    desc: 'A bank of bar-fed automatics with coolant-fed tooling, running high-volume turned components around the clock.',
    tags: ['Automatic turning', 'Coolant fed', 'Multi-machine'],
  },
  {
    name: 'MH-430 × 1000 lathe', type: 'Heavy-duty centre lathe', group: 'turning',
    img: '/machines/mh430-lathe.webp',
    desc: 'All-geared centre lathe with a 1,000 mm bed for longer and larger-diameter work, tooling trials and first-off samples.',
    tags: ['All geared', '1,000 mm bed', 'Samples & trials'],
  },
  {
    name: 'Centre lathes', type: 'Conventional turning', group: 'turning',
    img: '/machines/centre-lathe.webp',
    desc: 'Conventional lathes for secondary operations — facing, chamfering, grooving and short batch work.',
    tags: ['Secondary operations', 'Facing & grooving', 'Short batches'],
  },
  {
    name: 'Laser tube cutting machine', type: 'Fiber laser tube cutting', group: 'cutting',
    img: '/machines/laser-tube-cutting.webp',
    desc: 'Fiber laser cutter with a rotary chuck and bar loader that cuts tube to length — plus holes, slots and profiles — cleanly and without burrs.',
    tags: ['Fiber laser', 'Auto bar loading', 'Profiles & holes'],
  },
  {
    name: 'Automatic cold saw', type: 'Automatic circular cold saw', group: 'cutting',
    img: '/machines/soco-fa111dr-saw.webp',
    desc: 'Fully automatic cold saw with hydraulic feed and clamping for clean, square, burr-minimal cuts on tube and bar.',
    tags: ['Automatic feed', 'Cold sawing', 'Square cuts'],
  },
  {
    name: 'Circular cold saw', type: 'Semi-automatic circular saw', group: 'cutting',
    img: '/machines/soco-cold-saw.webp',
    desc: 'Semi-automatic cold saw for smaller batches, odd lengths and quick changeovers.',
    tags: ['Semi-automatic', 'Quick changeover', 'Short runs'],
  },
  {
    name: 'Centreless grinder', type: 'Centreless grinding', group: 'forming',
    img: '/machines/satnam-lathe.webp', cover: true,
    desc: 'Grinds the outside diameter of shafts, pins and sleeves without centres, for a fine finish, close size control and true roundness. A dial indicator checks every setting.',
    tags: ['OD grinding', 'Fine finish', 'Roundness control'],
  },
  {
    name: 'Dual-head chamfering machine', type: 'Automatic pipe & bar chamfering', group: 'forming',
    img: '/machines/jet-dual-head-chamfering.webp',
    desc: 'Automatic dual-head machine that faces and chamfers both ends of cut tube and bar in one pass, giving clean, burr-free ends ready for forming and machining.',
    tags: ['Tube end finishing', 'Dual head', 'Automatic feed'],
  },
  {
    name: 'Single-head chamfering machine', type: 'Single-head chamfering', group: 'forming',
    img: '/machines/tube-end-chamfering.webp',
    desc: 'Single-head machine that chamfers and faces one tube end at a time, with hydraulic clamping and a foot pedal for fast loading.',
    tags: ['Hydraulic clamping', 'Chamfer & face', 'Foot-pedal operated'],
  },
  {
    name: 'Tube end forming machine', type: 'Hydraulic end forming', group: 'forming',
    img: '/machines/tube-end-forming.webp', cover: true,
    desc: 'Multi-station hydraulic machine that expands, reduces and shapes tube ends for loops, sleeves and fitting ends.',
    tags: ['Expanding & reducing', 'Multi-station', 'Hydraulic'],
  },
  {
    name: 'Power press', type: 'C-frame mechanical press', group: 'forming',
    img: '/machines/primapress-power-press.webp',
    desc: 'Mechanical power press for blanking, piercing and forming sheet metal parts and sub-assemblies.',
    tags: ['Blanking & piercing', 'Sheet metal', 'Press tools'],
  },
  {
    name: 'Spot welder', type: 'Resistance spot welding', group: 'forming',
    img: '/machines/welson-spot-welder.webp',
    desc: 'Pedal-operated spot welder with an electronic timer for strong, consistent welds on sheet metal assemblies.',
    tags: ['Spot welding', 'Electronic timer', 'Sub-assemblies'],
  },
  {
    name: 'Profile projector', type: 'Optical measuring instrument', group: 'quality',
    img: '/machines/profile-projector.webp',
    desc: 'Magnifies a part’s profile onto a screen with a digital readout, so we can check radii, angles, chamfers and dimensions against the drawing.',
    tags: ['Digital readout', 'Profile & angle checks', 'First-off approval'],
  },
  {
    name: 'Automatic sorting machine', type: 'Inspection with bowl feeder', group: 'quality',
    img: '/machines/sorting-machine.webp',
    desc: 'Vibratory bowl-fed machine that checks parts automatically and separates any that are out of size before packing.',
    tags: ['100% sorting', 'Bowl feeder', 'Before dispatch'],
  },
  {
    name: 'Fiber laser marking machine', type: 'Permanent part marking', group: 'quality',
    img: '/machines/laser-marking.webp',
    desc: 'Marks part numbers, batch codes and logos permanently on metal parts for traceability.',
    tags: ['Traceability', 'Batch codes', 'Permanent marking'],
  },
  {
    name: 'Screw air compressor', type: 'Air compressor', group: 'utilities',
    img: '/machines/air-compressor.webp', cover: true,
    desc: 'Screw compressor with a refrigerated dryer and receiver tanks, supplying clean, dry air to pneumatic fixtures and machines.',
    tags: ['Dry compressed air', 'Receiver tanks', 'Plant-wide supply'],
  },
  {
    name: 'Diesel genset', type: 'Diesel generator, power backup', group: 'utilities',
    img: '/machines/tata-genset.webp',
    desc: 'CPCB IV+ diesel generator that keeps production running through power cuts, so deliveries stay on schedule.',
    tags: ['Power backup', 'CPCB IV+', 'No downtime'],
  },
];

export const capabilities = [
  { title: 'Cutting', desc: 'Tube and bar cut to length.' },
  { title: 'Chamfering & facing', desc: 'Clean, burr-free tube and bar ends.' },
  { title: 'Rolling & swaging', desc: 'Tubular loops, sleeves and rings formed to shape.' },
  { title: 'Pressing & forming', desc: 'Sheet metal parts and sub-assemblies.' },
  { title: 'CNC turning', desc: 'Bores, grooves, tapers and threads machined to drawing.' },
  { title: 'Inspection', desc: 'Parts checked against the drawing before dispatch.' },
];

// ---------- Customer journey: from first call to delivery (shown in the "View our process" map) ----------
export const journey = [
  {
    id: 'order', label: 'Order & approval',
    steps: [
      { title: 'Meet or call', icon: 'Handshake', body: 'We meet you in person or talk over a call to understand the part, where it’s used and the volumes you need.' },
      { title: 'Receive the drawing', icon: 'FileText', body: 'You share the part drawing and specifications. Our engineers review the tolerances and confirm we can make it.' },
      { title: 'Confirm price & MOQ', icon: 'IndianRupee', body: 'We confirm the price, minimum order quantity and lead time, so everything is agreed before any work starts.' },
      { title: 'Make test pieces', icon: 'FlaskConical', body: 'Sample pieces are made for you to evaluate against your drawing and requirements.' },
      { title: 'Sample approval', icon: 'BadgeCheck', body: 'You inspect the samples and approve them. The approved samples become the reference for production.' },
      { title: 'Start production', icon: 'Factory', body: 'With approval in hand, the part is scheduled into regular production.' },
    ],
  },
  {
    id: 'production', label: 'Production',
    steps: [
      { title: 'Raw material', icon: 'Layers', body: 'Tube, bar and sheet stock for the order is gathered and checked before it goes to the line.' },
      { title: 'Cutting', icon: 'Scissors', body: 'Stock is cut to length — including on our laser tube cutting machine.' },
      { title: 'Chamfering', icon: 'Wrench', body: 'Both ends are faced and chamfered, leaving clean, burr-free edges ready for machining.' },
      { title: 'Plating', icon: 'Droplets', optional: true, body: 'Parts are plated when the drawing calls for it. Parts that don’t need plating go straight to machining.' },
      { title: 'CNC machining', icon: 'Cog', body: 'Bores, grooves, tapers and threads are turned and machined to the drawing on our CNC machines.' },
      { title: 'Size inspection', icon: 'Ruler', body: 'Critical dimensions are measured against the drawing before parts move on.' },
      { title: 'Final goods', icon: 'PackageCheck', body: 'Finished parts are cleaned, counted and packed for dispatch.' },
      { title: 'Delivery', icon: 'Truck', body: 'Delivered to your assembly line — across India, or exported to Brazil, Thailand and Argentina.' },
    ],
  },
];
