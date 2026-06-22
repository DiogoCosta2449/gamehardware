import { isCatalogProductAllowed, getProductStock } from './productService';

describe('isCatalogProductAllowed', () => {
  it('filters out console and TV products that are not part of the store catalog', () => {
    expect(isCatalogProductAllowed({ title: 'Sony PlayStation 5 Console' })).toBe(false);
    expect(isCatalogProductAllowed({ title: 'Samsung QLED TV 55"' })).toBe(false);
    expect(isCatalogProductAllowed({ title: 'Xbox Series X' })).toBe(false);
  });

  it('keeps hardware products that should remain available', () => {
    expect(isCatalogProductAllowed({ title: 'MSI Stealth 15 Laptop RTX 4070' })).toBe(true);
    expect(isCatalogProductAllowed({ title: 'ASUS ROG Strix RTX 4090 Gaming Graphics Card' })).toBe(true);
    expect(isCatalogProductAllowed({ title: 'Computador Desktop PCDIGA Gaming GML-MR55GE6' })).toBe(true);
  });

  it('allows the specific API products requested by the user', () => {
    expect(isCatalogProductAllowed({
      title: 'Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED'
    })).toBe(true);
    expect(isCatalogProductAllowed({
      title: 'WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive'
    })).toBe(true);
  });
});

describe('getProductStock', () => {
  it('defaults missing stock to a safe catalog value and clamps negative values', () => {
    expect(getProductStock({})).toBe(10);
    expect(getProductStock({ stock: 4 })).toBe(4);
    expect(getProductStock({ stock: '7' })).toBe(7);
    expect(getProductStock({ stock: -3 })).toBe(0);
  });
});
