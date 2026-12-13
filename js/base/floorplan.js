"use strict";

// =========================================================================
// 一、 1:1 建築空間座標與牆段定義 (總跨距 51.71m × 34.43m, 單位: 公尺)
// =========================================================================
const WALL_THICKNESS = 0.35;
const WALL_HEIGHT = 3.8;
const CENTER_X = 51.71 / 2;
const CENTER_Z = 34.43 / 2;

const rawNodes = {
    // A 區 (左下入口＆節氣)
    A_BL: [0, 34.43],
    A_TL: [0, 21.20],
    A_TR: [12.68, 21.20],
    A_BOT_DOOR_L: [8.74, 34.43],
    A_BOT_DOOR_R: [12.42, 34.43],
    A_BR_CORNER: [12.68, 34.43],
    A_VERT_4260_TOP: [12.68, 30.17],
    A_INNER_L: [5.27, 27.61],
    A_INNER_M: [10.12, 27.61],
    A_INNER_R: [12.68, 30.17],

    // A-B 之間 7,440mm 斜牆
    DIAG_7440_START: [12.68, 21.20],
    DIAG_7440_END: [17.94, 26.46],

    // B 區 (中左發酵食製作 13.15m × 15.38m)
    B_TL: [12.68, 14.75],
    B_TR: [25.83, 14.75],
    B_BL: [12.68, 30.17],
    B_BR: [28.06, 30.17],
    B_INNER_STEP: [28.06, 26.20],
    WALL_5470_BOT: [25.83, 26.20],
    WALL_5470_TOP: [25.83, 20.73],

    // C 區 (中右發酵生活雙廳與 6,000mm 翼牆)
    C_TOP_TL: [25.83, 8.16],
    C_TOP_TR: [38.71, 8.16],
    C_MID_L: [25.83, 15.05],
    C_MID_DOOR_L: [34.20, 15.05],
    C_MID_DOOR_R: [37.40, 15.05],
    C_MID_R: [38.71, 15.05],
    C_6000_TOP: [30.10, 15.05],
    C_6000_BOT: [30.10, 21.05],
    C_BOT_L: [28.06, 26.20],
    C_BOT_R: [38.45, 26.20],
    C_RIGHT_TOP: [38.71, 15.05],
    C_RIGHT_BOT: [38.71, 26.20],

    // D 區 (右上主廳＆酵憶 KannI 選物區, 下方 12,480mm 無牆開放)
    D_TL: [38.71, 2.27],
    D_TR: [51.71, 2.27],
    D_BR: [51.71, 15.71],
    D_BL_OPEN: [39.23, 15.71],
    D_LEFT_DOOR_TOP: [38.71, 9.80]
};

function toWorld(pt) {
    return [pt[0] - CENTER_X, pt[1] - CENTER_Z];
}

// 牆段定義：[起點, 終點, 尺寸標註, 牆編號, 內側法線方向(+1或-1), 是否雙面]
// 法線基向量定義：nx = -dz / len, nz = dx / len
const wallSegments = [
    // A 區
    [rawNodes.A_BL, rawNodes.A_TL, "13,230", "A1", 1, false],
    [rawNodes.A_TL, rawNodes.A_TR, "12,680", "A2", 1, false],
    [rawNodes.A_BL, rawNodes.A_BOT_DOOR_L, "8,740", "A3", -1, false],
    [rawNodes.A_BOT_DOOR_R, rawNodes.A_BR_CORNER, "", "A4", -1, false],
    [rawNodes.A_BR_CORNER, rawNodes.A_VERT_4260_TOP, "4,260", "A5", -1, false],
    [rawNodes.A_INNER_L, rawNodes.A_INNER_M, "5,270", "A6", 1, true],
    [rawNodes.A_INNER_M, rawNodes.A_INNER_R, "3,620", "A7", 1, true],
    [rawNodes.DIAG_7440_START, rawNodes.DIAG_7440_END, "7,440", "AB1", 1, true],

    // B 區
    [rawNodes.A_TR, rawNodes.B_TL, "6,450", "B1", 1, false],
    [rawNodes.B_TL, rawNodes.B_TR, "13,150", "B2", 1, false],
    [rawNodes.B_BL, rawNodes.B_BR, "15,380", "B3", -1, false],
    [rawNodes.B_BR, rawNodes.B_INNER_STEP, "3,970", "B4", -1, false],
    [rawNodes.B_INNER_STEP, rawNodes.WALL_5470_BOT, "", "B5", 1, true],
    [rawNodes.WALL_5470_BOT, rawNodes.WALL_5470_TOP, "5,470", "B6", 1, true],

    // C 區
    [rawNodes.B_TR, rawNodes.C_TOP_TL, "6,590", "C1", 1, false],
    [rawNodes.C_TOP_TL, rawNodes.C_TOP_TR, "12,880", "C2", 1, false],
    [rawNodes.C_MID_L, rawNodes.C_MID_DOOR_L, "", "C3-L", 1, true],
    [rawNodes.C_MID_DOOR_R, rawNodes.C_MID_R, "", "C3-R", 1, true],
    [rawNodes.C_6000_TOP, rawNodes.C_6000_BOT, "6,000", "C4", 1, true],
    [rawNodes.C_BOT_L, rawNodes.C_RIGHT_BOT, "10,390", "C5", -1, false],
    [rawNodes.C_RIGHT_BOT, rawNodes.C_RIGHT_TOP, "11,150", "C6", -1, false],

    // D 區
    [rawNodes.C_TOP_TR, rawNodes.D_TL, "5,890", "D1", 1, false],
    [rawNodes.D_TL, rawNodes.D_TR, "13,000", "D2", 1, false],
    [rawNodes.D_TR, rawNodes.D_BR, "13,440", "D3", 1, false],
    [rawNodes.C_TOP_TR, rawNodes.D_LEFT_DOOR_TOP, "", "D4", 1, true]
];

const floorPolygonPoints = [
    rawNodes.A_BL, rawNodes.A_TL, rawNodes.A_TR,
    rawNodes.B_TL, rawNodes.B_TR,
    rawNodes.C_TOP_TL, rawNodes.C_TOP_TR,
    rawNodes.D_TL, rawNodes.D_TR, rawNodes.D_BR, rawNodes.D_BL_OPEN,
    rawNodes.C_RIGHT_TOP, rawNodes.C_RIGHT_BOT,
    rawNodes.B_INNER_STEP, rawNodes.B_BR, rawNodes.B_BL, rawNodes.A_BR_CORNER
];
