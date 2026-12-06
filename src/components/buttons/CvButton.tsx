import {motion} from "framer-motion";
import {HiArrowDownTray} from "react-icons/hi2";
import {CV} from "../../config/cv.ts";

type CvButtonVariant = "default" | "header" | "menu";

type CvButtonProps = {
    variant?: CvButtonVariant;
};

const VARIANTS: Record<CvButtonVariant, string> = {
    default: "border-current px-3 py-1 hover:border-greenNew hover:text-greenNew",
    header: "h-7 w-14 justify-center border-current text-sm hover:border-greenNew hover:text-greenNew",
    menu: "border-greenNew/50 bg-greenNew/10 px-3 py-1.5 font-terminalFont text-xs hover:bg-greenNew/25",
};

export const CvButton = ({variant = "default"}: CvButtonProps) => {
    const isMenu = variant === "menu";

    return (
        <motion.a
            href={CV.PATH}
            download
            whileHover={{scale: 1.1}}
            whileTap={{scale: 0.9}}
            className={`group inline-flex items-center gap-1.5 rounded-full border transition-colors ${VARIANTS[variant]}`}
        >
            {isMenu ? CV.FILE_LABEL : CV.LABEL}
            <HiArrowDownTray
                className={`text-sm transition-transform duration-300 group-hover:translate-y-0.5 ${
                    isMenu ? "text-greenNew" : ""
                }`}
            />
        </motion.a>
    );
};
