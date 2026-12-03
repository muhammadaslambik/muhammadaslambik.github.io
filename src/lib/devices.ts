// Ukuran viewport CSS perangkat populer (perkiraan; bisa diubah manual di editor).
export type DeviceKind = "fill" | "desktop" | "tablet" | "phone";

export type Device = {
  id: string;
  label: string;
  group: "Desktop" | "Tablet" | "Ponsel";
  kind: DeviceKind;
  w: number;
  h: number;
};

export const DEVICES: Device[] = [
  { id: "fill", label: "Responsif (penuh)", group: "Desktop", kind: "fill", w: 0, h: 0 },
  { id: "desktop-1920", label: "Desktop 1920×1080", group: "Desktop", kind: "desktop", w: 1920, h: 1080 },
  { id: "desktop-1440", label: "Desktop 1440×900", group: "Desktop", kind: "desktop", w: 1440, h: 900 },
  { id: "laptop-1280", label: "Laptop 1280×800", group: "Desktop", kind: "desktop", w: 1280, h: 800 },
  { id: "laptop-1024", label: "Laptop kecil 1024×768", group: "Desktop", kind: "desktop", w: 1024, h: 768 },

  { id: "ipad-pro-13", label: "iPad Pro 13\" (1032×1376)", group: "Tablet", kind: "tablet", w: 1032, h: 1376 },
  { id: "ipad-air", label: "iPad Air (820×1180)", group: "Tablet", kind: "tablet", w: 820, h: 1180 },
  { id: "ipad-mini", label: "iPad Mini (768×1024)", group: "Tablet", kind: "tablet", w: 768, h: 1024 },
  { id: "surface-pro", label: "Surface Pro (912×1368)", group: "Tablet", kind: "tablet", w: 912, h: 1368 },

  { id: "iphone-16-pro-max", label: "iPhone 16 Pro Max (440×956)", group: "Ponsel", kind: "phone", w: 440, h: 956 },
  { id: "iphone-16", label: "iPhone 16 (393×852)", group: "Ponsel", kind: "phone", w: 393, h: 852 },
  { id: "iphone-se", label: "iPhone SE (375×667)", group: "Ponsel", kind: "phone", w: 375, h: 667 },
  { id: "pixel-9", label: "Google Pixel 9 (412×915)", group: "Ponsel", kind: "phone", w: 412, h: 915 },
  { id: "galaxy-s24", label: "Samsung Galaxy S24 (360×780)", group: "Ponsel", kind: "phone", w: 360, h: 780 },
  { id: "galaxy-a55", label: "Samsung Galaxy A55 (480×1040)", group: "Ponsel", kind: "phone", w: 480, h: 1040 },
  { id: "galaxy-fold", label: "Galaxy Z Fold, terlipat (344×882)", group: "Ponsel", kind: "phone", w: 344, h: 882 },
  { id: "small-android", label: "Android kecil (320×568)", group: "Ponsel", kind: "phone", w: 320, h: 568 },
];

export const CUSTOM_ID = "custom";

export function deviceById(id: string): Device {
  if (id === CUSTOM_ID) {
    return { id: CUSTOM_ID, label: "Ukuran kustom", group: "Ponsel", kind: "phone", w: 390, h: 844 };
  }
  return DEVICES.find((d) => d.id === id) ?? DEVICES[0];
}
