"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function CursorBlob({ isHovering }: { isHovering: boolean }) {
    const meshRef = useRef<THREE.Mesh>(null);

    // Create a raindrop/teardrop shape from a standard sphere
    const dropGeometry = useMemo(() => {
        const geo = new THREE.SphereGeometry(1, 32, 32);
        const posAttribute = geo.attributes.position;
        for (let i = 0; i < posAttribute.count; i++) {
            let x = posAttribute.getX(i);
            let y = posAttribute.getY(i);
            let z = posAttribute.getZ(i);

            if (y > 0) {
                // Taper the top
                const taper = Math.pow(1 - y, 0.5);
                x *= taper;
                z *= taper;
                y *= 1.5; // Elongate the top point
            } else {
                // Slightly flatten the bottom
                y *= 0.9;
            }
            posAttribute.setXYZ(i, x, y, z);
        }
        geo.computeVertexNormals();
        return geo;
    }, []);

    useFrame((state, delta) => {
        if (meshRef.current) {
            // Rotate around its vertical axis and add subtle wobble
            meshRef.current.rotation.y += delta * 1.5;
            meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.1;
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.5) * 0.05;

            // Target scale (Smaller size)
            const targetScale = isHovering ? 0.6 : 0.3;
            meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
        }
    });

    return (
        <mesh ref={meshRef}>
            <primitive object={dropGeometry} attach="geometry" />
            <ambientLight intensity={1} />
            <directionalLight position={[2, 2, 2]} intensity={2} />
            <directionalLight position={[-2, -2, -2]} intensity={0.5} color="#7c3aed" />
            <MeshDistortMaterial
                color={isHovering ? "#7c3aed" : "#06b6d4"}
                envMapIntensity={1}
                clearcoat={1}
                clearcoatRoughness={0.1}
                metalness={0.8}
                roughness={0.2}
                distort={isHovering ? 0.3 : 0.15}
                speed={isHovering ? 5 : 2}
            />
        </mesh>
    );
}

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Smooth out the movement
    const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        // Hide native cursor completely
        document.body.style.cursor = "none";

        // Also apply to all links and buttons to override their default pointers
        const addGlobalCursorNone = () => {
            const style = document.createElement('style');
            style.innerHTML = `
            * { cursor: none !important; }
        `;
            document.head.appendChild(style);
            return style;
        };

        const styleEl = addGlobalCursorNone();

        const updateMousePosition = (e: MouseEvent) => {
            if (!isVisible) setIsVisible(true);
            // Center the 64x64 canvas on the cursor tip
            cursorX.set(e.clientX - 32);
            cursorY.set(e.clientY - 32);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Identify clickable elements
            if (
                target.tagName.toLowerCase() === "a" ||
                target.tagName.toLowerCase() === "button" ||
                target.closest("a") ||
                target.closest("button") ||
                window.getComputedStyle(target).cursor === "pointer"
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", updateMousePosition);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", updateMousePosition);
            window.removeEventListener("mouseover", handleMouseOver);
            document.body.style.cursor = "auto";
            if (styleEl && document.head.contains(styleEl)) {
                document.head.removeChild(styleEl);
            }
        };
    }, [cursorX, cursorY, isVisible]);

    // Disable completely on mobile devices
    if (typeof window !== "undefined" && window.innerWidth < 768) {
        return null;
    }

    return (
        <motion.div
            className="fixed top-0 left-0 w-16 h-16 pointer-events-none z-[9999] mix-blend-screen"
            style={{
                x: cursorXSpring,
                y: cursorYSpring,
                opacity: isVisible ? 1 : 0
            }}
        >
            <Canvas camera={{ position: [0, 0, 3], fov: 50 }} shadows={false}>
                <CursorBlob isHovering={isHovering} />
            </Canvas>
        </motion.div>
    );
}
