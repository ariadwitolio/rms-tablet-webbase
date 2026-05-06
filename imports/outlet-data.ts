export type TableShape = "square" | "rectangle" | "round" | "oval";

export type TableStatus =
  | "Available"
  | "Occupied"
  | "Reserved"
  | "Blocked";

export interface Section {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  customShape?: { x: number; y: number }[];
}

export interface Label {
  id: string;
  name: string;
  type:
  | "entrance"
  | "exit"
  | "toilet"
  | "kitchen"
  | "bar"
  | "storage"
  | "cashier"
  | "stairs"
  | "elevator"
  | "custom";
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  color: string;
  fontSize?: number;
  displayMode?: "icon-text" | "text-only" | "icon-only";
}

export interface Table {
  id: string;
  name: string;
  shape: TableShape;
  capacity: number;
  width: number;
  height: number;
  x: number;
  y: number;
  rotation: number;
  status: TableStatus;
  sectionId?: string;
  minimumSpend?: number;
  maxDineInTime?: number;
  guestCount?: number;
  orderId?: string;
  orderTotal?: number;
  occupiedSince?: number;
  reservedFor?: string;
  reservedAt?: string;
}

export interface Floor {
  id: string;
  name: string;
  order: number;
  canvasWidth: number;
  canvasHeight: number;
  sections: Section[];
  tables: Table[];
  labels: Label[];
}

export interface Outlet {
  id: string;
  name: string;
  floors: Floor[];
}

export const MOCK_OUTLET: Outlet = {
  id: "outlet-1",
  name: "Labamu Downtown",
  floors: [
    {
      id: "floor-1",
      name: "Ground Floor",
      order: 1,
      canvasWidth: 1200,
      canvasHeight: 800,

      sections: [
        {
          id: "section-1",
          name: "Main Dining Area",
          color: "#006BFF",
          x: 80,
          y: 200,
          width: 450,
          height: 350,
          rotation: 0,
        },
        {
          id: "section-2",
          name: "VIP Lounge",
          color: "#8B5CF6",
          x: 600,
          y: 200,
          width: 350,
          height: 250,
          rotation: 0,
        },
        {
          id: "section-3",
          name: "Outdoor Terrace",
          color: "#10B981",
          x: 600,
          y: 500,
          width: 350,
          height: 220,
          rotation: 0,
        },
      ],

      tables: [
        {
          id: "t1",
          name: "T01",
          shape: "square",
          capacity: 4,
          width: 90,
          height: 90,
          x: 100,
          y: 220,
          rotation: 0,
          status: "Available",
          sectionId: "section-1",
        },

        {
          id: "t2",
          name: "T02",
          shape: "square",
          capacity: 4,
          width: 90,
          height: 90,
          x: 220,
          y: 220,
          rotation: 0,
          status: "Occupied",
          sectionId: "section-1",
          guestCount: 3,
          orderId: "ORD-0042",
          orderTotal: 187500,
          occupiedSince: Date.now() - 84 * 60 * 1000,
        },

        {
          id: "t3",
          name: "T03",
          shape: "square",
          capacity: 4,
          width: 90,
          height: 90,
          x: 340,
          y: 220,
          rotation: 0,
          status: "Available",
          sectionId: "section-1",
        },

        {
          id: "t4",
          name: "T04",
          shape: "round",
          capacity: 6,
          width: 110,
          height: 110,
          x: 100,
          y: 350,
          rotation: 0,
          status: "Reserved",
          sectionId: "section-1",
          reservedFor: "Andi Wijaya",
          reservedAt: "19:00",
        },

        {
          id: "t5",
          name: "T05",
          shape: "round",
          capacity: 6,
          width: 110,
          height: 110,
          x: 240,
          y: 350,
          rotation: 0,
          status: "Available",
          sectionId: "section-1",
        },

        {
          id: "t6",
          name: "T06",
          shape: "rectangle",
          capacity: 2,
          width: 70,
          height: 90,
          x: 380,
          y: 360,
          rotation: 0,
          status: "Blocked",
          sectionId: "section-1",
        },

        {
          id: "t7",
          name: "V01",
          shape: "oval",
          capacity: 8,
          width: 140,
          height: 100,
          x: 620,
          y: 230,
          rotation: 0,
          status: "Occupied",
          sectionId: "section-2",
          guestCount: 6,
          orderId: "ORD-0041",
          orderTotal: 950000,
          occupiedSince: Date.now() - 42 * 60 * 1000,
          minimumSpend: 500000,
        },

        {
          id: "t8",
          name: "V02",
          shape: "round",
          capacity: 6,
          width: 110,
          height: 110,
          x: 790,
          y: 230,
          rotation: 0,
          status: "Available",
          sectionId: "section-2",
          minimumSpend: 500000,
        },

        {
          id: "t9",
          name: "V03",
          shape: "rectangle",
          capacity: 4,
          width: 100,
          height: 80,
          x: 620,
          y: 360,
          rotation: 0,
          status: "Available",
          sectionId: "section-2",
          minimumSpend: 500000,
        },

        {
          id: "t10",
          name: "V04",
          shape: "rectangle",
          capacity: 4,
          width: 100,
          height: 80,
          x: 750,
          y: 360,
          rotation: 0,
          status: "Available",
          sectionId: "section-2",
          minimumSpend: 500000,
        },

        {
          id: "t11",
          name: "O01",
          shape: "square",
          capacity: 4,
          width: 85,
          height: 85,
          x: 620,
          y: 520,
          rotation: 0,
          status: "Available",
          sectionId: "section-3",
        },

        {
          id: "t12",
          name: "O02",
          shape: "square",
          capacity: 4,
          width: 85,
          height: 85,
          x: 730,
          y: 520,
          rotation: 0,
          status: "Available",
          sectionId: "section-3",
        },

        {
          id: "t13",
          name: "O03",
          shape: "round",
          capacity: 5,
          width: 100,
          height: 100,
          x: 840,
          y: 520,
          rotation: 0,
          status: "Available",
          sectionId: "section-3",
        },

        {
          id: "t14",
          name: "O04",
          shape: "rectangle",
          capacity: 6,
          width: 120,
          height: 80,
          x: 620,
          y: 630,
          rotation: 0,
          status: "Available",
          sectionId: "section-3",
        },

        {
          id: "t15",
          name: "O05",
          shape: "rectangle",
          capacity: 6,
          width: 120,
          height: 80,
          x: 770,
          y: 630,
          rotation: 0,
          status: "Available",
          sectionId: "section-3",
        },
      ],

      labels: [
        {
          id: "lbl-1",
          name: "Main Entrance",
          type: "entrance",
          color: "#006BFF",
          x: 40,
          y: 80,
          width: 140,
          height: 40,
          rotation: 0,
          fontSize: 14,
          displayMode: "icon-text",
        },

        {
          id: "lbl-2",
          name: "Restroom",
          type: "toilet",
          color: "#8B5CF6",
          x: 1020,
          y: 80,
          width: 120,
          height: 40,
          rotation: 0,
          fontSize: 14,
          displayMode: "icon-text",
        },

        {
          id: "lbl-3",
          name: "Kitchen",
          type: "kitchen",
          color: "#F59E0B",
          x: 100,
          y: 620,
          width: 100,
          height: 40,
          rotation: 0,
          fontSize: 14,
          displayMode: "icon-text",
        },

        {
          id: "lbl-4",
          name: "Bar Counter",
          type: "bar",
          color: "#EC4899",
          x: 240,
          y: 620,
          width: 120,
          height: 40,
          rotation: 0,
          fontSize: 14,
          displayMode: "icon-text",
        },

        {
          id: "lbl-5",
          name: "Cashier",
          type: "cashier",
          color: "#10B981",
          x: 40,
          y: 140,
          width: 100,
          height: 40,
          rotation: 0,
          fontSize: 14,
          displayMode: "icon-text",
        },

        {
          id: "lbl-6",
          name: "Emergency Exit",
          type: "exit",
          color: "#EF4444",
          x: 1000,
          y: 730,
          width: 140,
          height: 40,
          rotation: 0,
          fontSize: 14,
          displayMode: "icon-text",
        },
      ],
    },
  ],
};