import {useSectionNavigate} from "../scroll";
import {ROUTES} from "../../config/routes.ts";
import {FC} from "react";
import {motion} from "framer-motion";
import {useLocation, useNavigate} from "react-router";
import HamburgerStore from "../../stores/HamburgerStore.ts";
import {MENU_ANIMATION} from "../../config/menu.ts";
import {formatMenuIndex} from "../../utils";

interface HamburgerMenuButtonProps {
    text: string;
    sectionLink: string;
    index: number;
}

const HamburgerMenuButtons: FC<HamburgerMenuButtonProps> = ({sectionLink, text, index}) => {
    const navigateToSection = useSectionNavigate();
    const goTo = useNavigate();
    const {pathname} = useLocation();

    const itemVariants = {
        hidden: {opacity: 0, y: -20},
        visible: {opacity: 1, y: 0},
        exit: {opacity: 0, y: -20},
    };

    const isRoute = sectionLink.startsWith(ROUTES.HOME);

    const butClick = () => {
        HamburgerStore.setIsOpenFalse();

        if (!isRoute) {
            navigateToSection(sectionLink);
            return;
        }

        if (pathname === sectionLink) {
            window.scrollTo({top: 0, behavior: "smooth"});
            return;
        }

        goTo(sectionLink);
    }
    return (
        <motion.button
            whileHover={{scale: 1.1}}
            whileTap={{scale: 0.95}}
            initial={"hidden"}
            animate={"visible"}
            exit={"exit"}
            variants={itemVariants}
            transition={{duration: MENU_ANIMATION.DURATION, delay: index * MENU_ANIMATION.STAGGER}}
            className="group flex items-baseline gap-3 py-1 origin-left text-lg transition-colors hover:text-greenNew"
            onClick={butClick}>
            <span className="font-terminalFont text-xs opacity-50 transition-opacity group-hover:opacity-100">
                {formatMenuIndex(index)}
            </span>
            {text}
        </motion.button>
    );
};

export default HamburgerMenuButtons;