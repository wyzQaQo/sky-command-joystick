/**
 * 工业摇杆与 HMI 核心产品目录（语言无关的工程主数据）
 * 包含 3 款 0/23 蓝海扩品 SKU（CANopen/SAE J1939 IP67 起重机多轴摇杆与水下 ROV 工业操控杆）
 * 以及 5 款常规工业摇杆/HMI 主力型号。
 */
export type ProductCategoryId =
  | "crane-multi-axis"
  | "subsea-rov"
  | "hall-effect"
  | "industrial"
  | "can-bus"
  | "hmi-panel"
  | "armrest";

export type ProductSlug =
  | "sc-j70-can-crane"
  | "sc-rov90-subsea"
  | "sc-j55-j1939-armrest"
  | "sc-h20-hall-fingertip"
  | "sc-m60-industrial-heavy"
  | "sc-c40-canbus-module"
  | "sc-hmi70-sunlight"
  | "sc-a80-operator-armrest";

export interface ProductBase {
  slug: ProductSlug;
  modelCode: string;
  category: ProductCategoryId;
  isBlueOcean: boolean;
  image: string;
  axes: string;
  ipRating: string;
  protocols: string[];
  supplyVoltage: string;
  operatingTemp: string;
  cycleLife: string;
  connector: string;
  compliance: string[];
}

export const PRODUCT_CATEGORIES: ProductCategoryId[] = [
  "crane-multi-axis",
  "subsea-rov",
  "hall-effect",
  "industrial",
  "can-bus",
  "hmi-panel",
  "armrest",
];

export const PRODUCTS: ProductBase[] = [
  {
    slug: "sc-j70-can-crane",
    modelCode: "SC-J70-CAN",
    category: "crane-multi-axis",
    isBlueOcean: true,
    image: "/images/sc-j70-can-crane.webp",
    axes: "3-Axis (X/Y + Z Twist/Thumbwheel)",
    ipRating: "IP67 (Above Panel, IEC 60529)",
    protocols: ["CANopen (CiA 301/401)", "SAE J1939", "Dual 0.5–4.5V Redundant"],
    supplyVoltage: "9–36 VDC",
    operatingTemp: "-40°C to +85°C",
    cycleLife: "> 10,000,000 Cycles",
    connector: "Deutsch DT06-6S Sealed",
    compliance: ["CE", "RoHS", "IEC 60529 IP67", "EN 61000-6-2 / 6-4"],
  },
  {
    slug: "sc-rov90-subsea",
    modelCode: "SC-ROV90-3D",
    category: "subsea-rov",
    isBlueOcean: true,
    image: "/images/sc-rov90-subsea.webp",
    axes: "3-Axis (Surge/Sway/Yaw) + Z Depth Roller",
    ipRating: "IP68 Front Console Bezel (316L Shaft)",
    protocols: ["CANopen", "RS-485 Modbus RTU", "USB HID + Redundant 0–5V"],
    supplyVoltage: "12–28 VDC / 5 VDC USB",
    operatingTemp: "-30°C to +75°C",
    cycleLife: "> 10,000,000 Cycles",
    connector: "MIL-style Circular / M12 8-Pin Sealed",
    compliance: ["CE", "RoHS", "IEC 60529 IP68 Front", "ISO 9227 Salt-Mist Tested"],
  },
  {
    slug: "sc-j55-j1939-armrest",
    modelCode: "SC-J55-J1939",
    category: "crane-multi-axis",
    isBlueOcean: true,
    image: "/images/sc-j55-j1939-armrest.webp",
    axes: "2-Axis Base + 2 Proportional Thumbwheels",
    ipRating: "IP67 Potted Electronics",
    protocols: ["SAE J1939 (250/500 kbps)", "CANopen", "PWM Valve Driver Ready"],
    supplyVoltage: "9–32 VDC (ISO 16750-2 Protected)",
    operatingTemp: "-40°C to +85°C",
    cycleLife: "> 8,000,000 Cycles",
    connector: "AMP Superseal 1.5 / Deutsch DT04",
    compliance: ["CE", "RoHS", "IEC 60529 IP67", "ISO 13766 EMC"],
  },
  {
    slug: "sc-h20-hall-fingertip",
    modelCode: "SC-H20-FT",
    category: "hall-effect",
    isBlueOcean: false,
    image: "/images/sc-h20-hall-fingertip.webp",
    axes: "1 / 2 / 3-Axis Fingertip",
    ipRating: "IP65 / IP67 Optional",
    protocols: ["0.5–4.5V Analog", "USB HID", "CANopen"],
    supplyVoltage: "5 VDC / 9–28 VDC",
    operatingTemp: "-40°C to +85°C",
    cycleLife: "> 10,000,000 Cycles",
    connector: "JST / M12 Panel Harness",
    compliance: ["CE", "RoHS", "IEC 60529"],
  },
  {
    slug: "sc-m60-industrial-heavy",
    modelCode: "SC-M60-HD",
    category: "industrial",
    isBlueOcean: false,
    image: "/images/sc-m60-industrial-heavy.webp",
    axes: "1 / 2-Axis Metal Gimbal",
    ipRating: "IP67 Above Panel",
    protocols: ["0–5V Dual Analog", "PWM", "SAE J1939"],
    supplyVoltage: "9–36 VDC",
    operatingTemp: "-40°C to +85°C",
    cycleLife: "> 10,000,000 Cycles",
    connector: "Deutsch DT04-6P",
    compliance: ["CE", "RoHS", "IEC 60529 IP67"],
  },
  {
    slug: "sc-c40-canbus-module",
    modelCode: "SC-C40-NODE",
    category: "can-bus",
    isBlueOcean: false,
    image: "/images/sc-c40-canbus-module.webp",
    axes: "Dual 2-Axis + 8 Sealed Switches",
    ipRating: "IP67 Sealed Enclosure",
    protocols: ["CANopen CiA 401", "SAE J1939", "ISOBUS ISO 11783"],
    supplyVoltage: "9–32 VDC",
    operatingTemp: "-40°C to +85°C",
    cycleLife: "> 10,000,000 Cycles",
    connector: "2x Deutsch DT04-12P",
    compliance: ["CE", "RoHS", "IEC 60529 IP67"],
  },
  {
    slug: "sc-hmi70-sunlight",
    modelCode: "SC-HMI70-CAN",
    category: "hmi-panel",
    isBlueOcean: false,
    image: "/images/sc-hmi70-sunlight.webp",
    axes: "7-Inch Capacitive + 8 Tactile Keys",
    ipRating: "IP65 / IP67 Front Bezel",
    protocols: ["Dual CAN 2.0B (J1939/CANopen)", "RS-485", "Ethernet"],
    supplyVoltage: "9–36 VDC",
    operatingTemp: "-30°C to +70°C",
    cycleLife: "50,000h LED Backlight (1000 nits)",
    connector: "2x AMPSEAL 23-Pin",
    compliance: ["CE", "RoHS", "IEC 60529 IP65/IP67"],
  },
  {
    slug: "sc-a80-operator-armrest",
    modelCode: "SC-A80-POD",
    category: "armrest",
    isBlueOcean: false,
    image: "/images/sc-a80-operator-armrest.webp",
    axes: "Dual Multi-Axis Pod + E-Stop + Keypad",
    ipRating: "IP65 Cab Console / IP67 Joysticks",
    protocols: ["SAE J1939", "CANopen", "Discrete Relay Outputs"],
    supplyVoltage: "12 / 24 VDC Nominal",
    operatingTemp: "-30°C to +75°C",
    cycleLife: "> 8,000,000 Cycles",
    connector: "Deutsch HD30 / DT Harness",
    compliance: ["CE", "RoHS", "EN 61000 EMC"],
  },
];

export function getProductBySlug(slug: string): ProductBase | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getBlueOceanProducts(): ProductBase[] {
  return PRODUCTS.filter((p) => p.isBlueOcean);
}
