import {motion} from "framer-motion";
import {ReactNode} from "react";
import {DIAGONAL_STEP_VARIANTS} from "../../config/animations.ts";

type DiagonalStepProps = {
    step: number;
    total: number;
    children: ReactNode;
};

export const DiagonalStep = ({step, total, children}: DiagonalStepProps) => (
    <motion.div
        initial="hidden"
        animate="visible"
        custom={step}
        variants={DIAGONAL_STEP_VARIANTS}
        className="flex w-full items-center"
    >
        <span style={{flexGrow: step}}/>
        {children}
        <span style={{flexGrow: total - 1 - step}}/>
    </motion.div>
);
