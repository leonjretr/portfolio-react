import {MENU_INDEX} from "../config/menu.ts";

export const formatMenuIndex = (index: number) =>
    String(index + MENU_INDEX.START).padStart(MENU_INDEX.PAD_LENGTH, MENU_INDEX.PAD_CHAR);
