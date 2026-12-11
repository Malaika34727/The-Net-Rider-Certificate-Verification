
import { useEffect, useRef } from "react";
import "./MagneticCursor.css";

function MagneticCursor() {
    const cursorRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;

        if (!cursor) return;

        const isDesktop = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

        if (!isDesktop) return;

        const handlePointerMove = (event) => {
            if (event.pointerType !== "mouse") return;

            const target = event.target instanceof Element
                ? event.target.closest(
                    'a, button, [role="button"], [data-magnetic="true"]'
                )
                : null;

            let x = event.clientX;
            let y = event.clientY;

            if (target) {
                const rect = target.getBoundingClientRect();

                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                // Magnetic attraction
                x += (centerX - x) * 0.22;
                y += (centerY - y) * 0.22;
            }

            cursor.style.setProperty("--cursor-x", `${x}px`);
            cursor.style.setProperty("--cursor-y", `${y}px`);

            cursor.classList.add("cursor-visible");
            cursor.classList.toggle("cursor-hover", Boolean(target));
        };

        const handlePointerLeave = () => {
            cursor.classList.remove("cursor-visible", "cursor-hover");
        };

        window.addEventListener("pointermove", handlePointerMove);
        document.documentElement.addEventListener(
            "pointerleave",
            handlePointerLeave
        );

        return () => {
            window.removeEventListener("pointermove", handlePointerMove);
            document.documentElement.removeEventListener(
                "pointerleave",
                handlePointerLeave
            );
        };
    }, []);

    return (
        <div className="magnetic-cursor" ref={cursorRef}>
            <div className="magnetic-cursor-ring">
                <div className="magnetic-cursor-dot"></div>
            </div>
        </div>
    );
}

export default MagneticCursor;
