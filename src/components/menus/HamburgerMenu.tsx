import HamburgerMenuButtons from "./HamburgerMenuButtons.tsx";
import {DiagonalStep} from "./DiagonalStep.tsx";
import {CvButton} from "../buttons/CvButton.tsx";
import {motion} from "framer-motion";
import HamburgerStore from "../../stores/HamburgerStore.ts";
import useIsScrolledPastHero from "../scroll/useIsScrolledPastHero.ts";
import {MENU_ITEMS} from "../../config/menu.ts";

const HamburgerMenu = () => {
    const isScrolled = useIsScrolledPastHero();

    const overlayVariants = {
        hidden: {opacity: 0},
        visible: {opacity: 1},
        exit: {opacity: 0}
    };

    const stepCount = MENU_ITEMS.length + 1;

    return (
        <motion.div
            initial={"hidden"}
            animate={HamburgerStore.isOpen && "visible"}
            exit={"exit"}
            variants={overlayVariants}
            transition={{duration: 0.1}}
            className={`flex fixed top-20 text-left items-center w-full z-40 px-6 pb-3 rounded-b-lg transition-colors duration-300 ${
                isScrolled
                    ? "bg-creamColor text-textWarm dark:bg-bgDarkColor dark:text-white shadow-md"
                    : "bg-white/10 text-white border-b border-white/20"
            }`}>
            <motion.div
                initial={{height: 0, opacity: 0}}
                animate={{height: 'auto', opacity: 1}}
                exit={{height: 0, opacity: 0}}
                transition={{duration: 0.2, ease: 'easeInOut'}}
                className="flex w-full flex-col text-sm font-poppinsFont">
                {MENU_ITEMS.map((item, index) => (
                    <DiagonalStep key={item.link} step={index} total={stepCount}>
                        <HamburgerMenuButtons text={item.text} sectionLink={item.link}/>
                    </DiagonalStep>
                ))}
                <DiagonalStep step={MENU_ITEMS.length} total={stepCount}>
                    <CvButton/>
                </DiagonalStep>
            </motion.div>
        </motion.div>
    );
};

export default HamburgerMenu;
