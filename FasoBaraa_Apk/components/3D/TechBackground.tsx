'use client';

import { Float, PointMaterial, Points } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import * as random from 'maath/random/dist/maath-random.esm';
import { useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Composant de particule étoilée pour l'effet de fond
 */
const StarField = (props: any) => {
    const ref = useRef<THREE.Points>(null!);
    const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#0ea5e9" // Bleu ciel
                    opacity={0.9}
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

/**
 * Formes géométriques flottantes
 */
const GeometricShapes = () => {
    const meshRef = useRef<THREE.Group>(null!);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.cos(t / 4) / 8;
            meshRef.current.rotation.y = Math.sin(t / 4) / 8;
            meshRef.current.position.y = (1 + Math.sin(t / 1.5)) / 10;
        }
    });

    return (
        <group ref={meshRef} position={[0, 0, 0]}>
            <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
                <mesh position={[1, 0.5, -1]} scale={0.5}>
                    <icosahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial color="#0ea5e9" wireframe transparent opacity={0.9} />
                </mesh>
            </Float>
            <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
                <mesh position={[-1, -0.5, -2]} scale={0.6}>
                    <octahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial color="#38bdf8" wireframe transparent opacity={0.9} />
                </mesh>
            </Float>
        </group>
    )
}


/**
 * Background 3D Tech Professionnel
 * Style: Bleu profond, Géométrique, Interactif
 */
export default function TechBackground() {
    return (
        <div className="fixed inset-0 z-0 w-full h-full pointer-events-none overflow-hidden bg-gray-400">
            <Canvas camera={{ position: [0, 0, 1] }}>
                <StarField />
                <GeometricShapes />
            </Canvas>

            {/* Overlay gradient pour lisibilité du texte par dessus */}
            {/* <div className="absolute inset-0 mix-blend-multiply pointer-events-none"></div> */}
        </div>
    );
}
