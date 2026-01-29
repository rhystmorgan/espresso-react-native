export const humanAddress = (
  _address: string,
  lengthBefore = 6,
  lengthAfter = 4
) => {
  const before = _address.substring(0, lengthBefore);
  const after = _address.substring(_address.length - lengthAfter);
  return `${before}…${after}`;
};
