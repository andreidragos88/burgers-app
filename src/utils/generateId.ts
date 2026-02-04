let idCounter = 0;

export const generateId = (prefix: string = "id"): string => {
  idCounter += 1;
  return `${prefix}-${idCounter}-${Date.now().toString(36)}`;
};
