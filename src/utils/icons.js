export function getIcon(title) {
  if (!title) return 'fa-box';

  const t = title.toLowerCase();

  if (t.includes('ssd') || t.includes('drive') || t.includes('hdd')) {
    return 'fa-hdd';
  }

  if (t.includes('monitor')) {
    return 'fa-tv';
  }

  if (t.includes('keyboard') || t.includes('teclado')) {
    return 'fa-keyboard';
  }

  if (t.includes('mouse') || t.includes('rato')) {
    return 'fa-mouse';
  }

  if (t.includes('headset')) {
    return 'fa-headphones';
  }

  if (
    t.includes('rtx') ||
    t.includes('geforce') ||
    t.includes('processador') ||
    t.includes('amd') ||
    t.includes('intel') ||
    t.includes('placa')
  ) {
    return 'fa-microchip';
  }

  if (t.includes('ram')) {
    return 'fa-memory';
  }

  if (t.includes('laptop') || t.includes('portátil')) {
    return 'fa-laptop';
  }

  if (t.includes('computador') || t.includes('pc')) {
    return 'fa-desktop';
  }

  return 'fa-box';
}