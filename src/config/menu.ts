import {ROUTES} from "./routes.ts";

export const MENU_ITEMS = [
    {text: "home", link: "home"},
    {text: "projects", link: "projects"},
    {text: "biography", link: "about"},
    {text: "gallery", link: ROUTES.BLOG},
    {text: "get in touch", link: "contact"},
];

export const MENU_INDEX = {
    START: 1,
    PAD_LENGTH: 2,
    PAD_CHAR: "0",
};

export const MENU_ANIMATION = {
    DURATION: 0.3,
    STAGGER: 0.05,
};
