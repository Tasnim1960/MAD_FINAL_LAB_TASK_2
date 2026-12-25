let scannedId: string | null = null;

export function setScannedId(id: string) {
  scannedId = id;
}

export function takeScannedId() {
  const id = scannedId;
  scannedId = null;
  return id;
}