import {ROUTES} from "./routes.ts";

export const MENU_ITEMS = [
    {text: "home", link: "home"},
    {text: "projects", link: "projects"},
    {text: "biography", link: "about"},
    {text: "gallery", link: ROUTES.BLOG},
    {text: "get in touch", link: "contact"},
];

export const MENU_DIAGONAL = {
    OFFSET: 16,
    STAGGER: 0.05,
    DURATION: 0.3,
};
