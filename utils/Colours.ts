export const colours = {
  '0': '#f5e0dc',
  '1': '#f2cdcd',
  '2': '#f5c2e7',
  '3': '#cba6f7',
  '4': '#f38ba8',
  '5': '#eba0ac',
  '6': '#fab387',
  '7': '#f9e2af',
  '8': '#a6e3a1',
  '9': '#94e2d5',
  'a': '#89dceb',
  'b': '#74c7ec',
  'c': '#89b4fa',
  'd': '#b4befe',
  'e': '#cdd6f4',
  'f': '#6c7086'
}

export function makeColourSchemeFromIndex(address: string, startIndex: number) {
  // Remove last 2 characters (0x prefix appears at end when reversed)
  const cleanAddress = address.slice(0, -2);
  const reversed = cleanAddress.split('').reverse();
  const base = reversed[startIndex % reversed.length];

  // Find a unique contrast color by incrementing until we find one different from base
  let contrastIndex = (startIndex + 1) % reversed.length;
  let contrast = reversed[contrastIndex];
  while (contrast === base) {
    contrastIndex = (contrastIndex + 1) % reversed.length;
    contrast = reversed[contrastIndex];
  }

  // Find a unique highlight color by incrementing until we find one different from both base and contrast
  let highlightIndex = (startIndex + 3) % reversed.length;
  let highlight = reversed[highlightIndex];
  while (highlight === base || highlight === contrast) {
    highlightIndex = (highlightIndex + 1) % reversed.length;
    highlight = reversed[highlightIndex];
  }

  return {
    base: colours[base as keyof typeof colours],
    contrast: colours[contrast as keyof typeof colours],
    highlight: colours[highlight as keyof typeof colours],
  };
}

export function makeColourScheme(address: string) {
  return makeColourSchemeFromIndex(address, 0);
}

// c773fcb3d818ba471c92827169b1a8b32ce3a5d6f3c7d3ed290bcf42d5cb0d6c