export function inferManufacturer(title = '') {
  const t = title.toLowerCase();
  const knownManufacturers = [
    { aliases: ['western digital', 'wd'], name: 'Western Digital' },
    { aliases: ['sandisk'], name: 'SanDisk' },
    { aliases: ['silicon power'], name: 'Silicon Power' },
    { aliases: ['seagate'], name: 'Seagate' },
    { aliases: ['kingston'], name: 'Kingston' },
    { aliases: ['corsair'], name: 'Corsair' },
    { aliases: ['hyperx'], name: 'HyperX' },
    { aliases: ['razer'], name: 'Razer' },
    { aliases: ['logitech'], name: 'Logitech' },
    { aliases: ['dell'], name: 'Dell' },
    { aliases: ['asus'], name: 'ASUS' },
    { aliases: ['msi'], name: 'MSI' },
    { aliases: ['sony'], name: 'Sony' },
    { aliases: ['apple'], name: 'Apple' },
    { aliases: ['intel'], name: 'Intel' },
    { aliases: ['amd'], name: 'AMD' },
    { aliases: ['samsung'], name: 'Samsung' },
    { aliases: ['xiaomi'], name: 'Xiaomi' },
    { aliases: ['pcdiga'], name: 'PCDIGA' },
    { aliases: ['lenovo'], name: 'Lenovo' },
    { aliases: ['nvidia'], name: 'NVIDIA' }
  ];

  const brand = knownManufacturers.find((item) =>
    item.aliases.some((alias) => t.includes(alias))
  );

  if (brand) return brand.name;

  const firstWord = title.trim().split(/\s+/)[0] || '';
  const genericNames = new Set([
    'usb', 'portable', 'external', 'internal', 'ssd', 'hdd', 'sata', 'gaming', 'monitor', 'keyboard', 'headset', 'webcam', 'laptop', 'processor', 'hard', 'drive', 'pc', 'desktop'
  ]);

  const normalizedFirst = firstWord.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  if (normalizedFirst && !genericNames.has(normalizedFirst) && normalizedFirst.length > 1) {
    return normalizedFirst.charAt(0).toUpperCase() + normalizedFirst.slice(1);
  }

  return 'GameHardware';
}

export function inferType(title = '', category = '') {
  const t = (title + ' ' + (category || '')).toLowerCase();
  const isMonitorPattern =
    (t.includes('monitor') || t.includes('ultrawide') || t.includes('curved') || t.includes('screen') || t.includes('display')) ||
    (t.includes('ips') && (
      t.includes('inches') ||
      t.includes('full hd') ||
      t.includes('wqhd') ||
      t.includes('qhd') ||
      t.includes('1920') ||
      t.includes('1080') ||
      t.includes('1440') ||
      t.includes('ultra-thin')
    ));

  if (isMonitorPattern) return 'monitor';
  if (
    t.includes('desktop') ||
    t.includes('pc ') ||
    t.includes('computer') ||
    t.includes('tower')
  ) return 'desktop';
  if (t.includes('laptop') || t.includes('notebook') || t.includes('macbook') || t.includes('ultrabook')) return 'laptop';
  if (t.includes('ssd') || t.includes('hdd') || t.includes('nvme') || t.includes('drive')) return 'storage';
  if (t.includes('keyboard') || t.includes('mouse') || t.includes('headset') || t.includes('webcam')) return 'peripheral';
  if (t.includes('rtx') || t.includes('geforce') || t.includes('cpu') || t.includes('processor') || t.includes('motherboard') || t.includes('ram')) return 'component';
  return 'other';
}

export function inferAttributes(title = '') {
  const t = title.toLowerCase();
  const attrs = {};
  if (t.includes('atx')) attrs.formFactor = 'ATX';
  if (t.includes('micro-atx') || t.includes('micro atx')) attrs.formFactor = 'Micro-ATX';
  if (t.includes('mini-itx') || t.includes('mini itx')) attrs.formFactor = 'Mini-ITX';
  if (t.includes('144hz')) attrs.refreshRate = 144;
  if (t.includes('270hz')) attrs.refreshRate = 270;
  if (t.includes('4k') || t.includes('4 k')) attrs.resolution = '4K';
  if (t.includes('ultrawide')) attrs.aspectRatio = '21:9';
  return attrs;
}

export function tagProduct(product) {
  const title = product.title || '';
  const manufacturer = product.manufacturer || inferManufacturer(title);
  const type = product.type || inferType(title, product.category);
  const attributes = { ...(product.attributes || {}), ...inferAttributes(title) };
  return { ...product, manufacturer, type, attributes };
}
