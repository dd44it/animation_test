import { motion } from "framer-motion";

const WAVE_GRADIENT = `
    linear-gradient(
      160deg,
      rgba(188, 232, 255, 1) 0%,
      rgba(218, 244, 255, 0.94) 49%,
      rgba(191, 216, 255, 0.89) 78%,
      rgba(164, 188, 255, 0.85) 100%
    )
`;

export const Animation = () => {
    const items = [
        { type: "dot", size: 15 },
        { type: "bar", height: 49 },
        { type: "bar", height: 89 },
        { type: "bar", height: 33 },
        { type: "bar", height: 49 },
        { type: "bar", height: 85 },
        { type: "bar", height: 81 },
        { type: "bar", height: 29 },
        { type: "dot", size: 15 },
    ];

    const step = 0.12;
    const showDur = 0.45;
    const hold = 0.35;
    const hideDur = 0.30;

    const lastAppear = (items.length - 1) * step;
    const hideStart = lastAppear + showDur + hold;
    const total = hideStart + (items.length - 1) * step + hideDur;

    return (
        <div
            style={{
                flex: 1,
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-start",
                paddingTop: 200,
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {items.map((item, index) => {
                    const appear = index * step;
                    const disappear = hideStart + index * step;

                    return (
                        <motion.div
                            key={index}
                            style={{
                                width: item.type === "dot" ? item.size : 16,
                                height: item.type === "dot" ? item.size : item.height,
                                borderRadius: 999,
                                backgroundImage: WAVE_GRADIENT,
                                transformOrigin: "center center",
                                scaleY: 0,
                                opacity: 0,
                            }}
                            animate={{
                                scaleY: [0, 1, 1, 0],
                                opacity: [0, 1, 1, 0],
                            }}
                            transition={{
                                duration: total,
                                ease: "easeInOut",
                                times: [
                                    appear / total,
                                    (appear + showDur) / total,
                                    disappear / total,
                                    (disappear + hideDur) / total,
                                ],
                                repeat: Infinity,
                            }}
                        />
                    );
                })}
            </div>
        </div>
    );
};
