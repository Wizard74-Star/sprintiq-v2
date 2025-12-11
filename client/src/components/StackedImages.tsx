import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

interface StackedImagesProps {
  images: string[];
  activeIndex: number;
  scrollProgress: number;
}

function ImagePlane({ 
  texture, 
  index, 
  activeIndex, 
  scrollProgress 
}: { 
  texture: THREE.Texture; 
  index: number; 
  activeIndex: number; 
  scrollProgress: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const borderRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (!meshRef.current || !materialRef.current) return;

    const isActive = index === activeIndex;
    const isBehind = index > activeIndex; // Images behind the active one
    const distanceFromActive = Math.abs(index - activeIndex);

    // Clean stacking: images behind are pushed back in Z with consistent spacing
    const stackSpacing = 0.08; // Smaller spacing for tighter stack
    const zOffset = (index - activeIndex) * stackSpacing;
    
    // Minimal, consistent offset - like a neat deck of cards
    // Only images behind get a slight offset to show they're stacked
    const cardOffsetX = isBehind ? 0.04 : 0; // Small right offset for behind images
    const cardOffsetY = isBehind ? -0.03 : 0; // Small down offset for behind images
    
    // Minimal rotation - keep it clean and aligned
    const rotationZ = isBehind ? 0.01 : 0; // Very slight rotation
    const rotationY = 0; // No Y rotation to keep it clean

    // Smooth interpolation
    const lerpSpeed = 0.15;
    const targetX = cardOffsetX;
    const targetY = cardOffsetY;
    const targetZ = zOffset;

    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, lerpSpeed);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, lerpSpeed);
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, lerpSpeed);

    // Minimal rotation
    meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, rotationZ, lerpSpeed);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, rotationY, lerpSpeed);
    meshRef.current.rotation.x = 0; // Keep X rotation at 0

    // Opacity - active is fully visible, behind images are more visible
    const targetOpacity = isActive ? 1 : Math.max(0.7, 1 - distanceFromActive * 0.15);
    materialRef.current.opacity = THREE.MathUtils.lerp(materialRef.current.opacity, targetOpacity, lerpSpeed);

    // Scale - active image is slightly larger
    const targetScale = isActive ? 1.02 : 1;
    meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, lerpSpeed);
    meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScale, lerpSpeed);

    // Update shadow - stronger shadows for better depth
    if (shadowRef.current) {
      const shadowMaterial = shadowRef.current.material as THREE.MeshStandardMaterial;
      const shadowOpacity = isActive ? 0.4 : Math.max(0.2, 0.4 - distanceFromActive * 0.1);
      shadowMaterial.opacity = THREE.MathUtils.lerp(shadowMaterial.opacity, shadowOpacity, lerpSpeed);
      
      // Update shadow position to match image
      shadowRef.current.position.x = meshRef.current.position.x;
      shadowRef.current.position.y = meshRef.current.position.y;
      shadowRef.current.position.z = meshRef.current.position.z - 0.01;
    }

    // Update border position
    if (borderRef.current) {
      borderRef.current.position.x = meshRef.current.position.x;
      borderRef.current.position.y = meshRef.current.position.y;
      borderRef.current.position.z = meshRef.current.position.z + 0.001;
    }
  });

  // Calculate initial positions
  const isActive = index === activeIndex;
  const isBehind = index > activeIndex;
  const initialZ = (index - activeIndex) * 0.08;
  const initialX = isBehind ? 0.04 : 0;
  const initialY = isBehind ? -0.03 : 0;

  return (
    <group>
      {/* Shadow behind image for depth */}
      <mesh 
        ref={shadowRef}
        position={[initialX, initialY, initialZ - 0.01]}
      >
        <planeGeometry args={[4.15, 3.15]} />
        <meshStandardMaterial
          color="#000000"
          transparent
          opacity={isActive ? 0.4 : 0.2}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* White border/frame for photo effect */}
      <mesh 
        ref={borderRef}
        position={[initialX, initialY, initialZ + 0.001]}
      >
        <planeGeometry args={[4.08, 3.08]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Main image */}
      <mesh ref={meshRef} position={[initialX, initialY, initialZ]}>
        <planeGeometry args={[4, 3]} />
        <meshStandardMaterial
          ref={materialRef}
          map={texture}
          transparent
          opacity={isActive ? 1 : 0.7}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function ImageStack({ images, activeIndex, scrollProgress }: StackedImagesProps) {
  const textures = useTexture(images);

  // Render from back to front (highest index first) so active image appears on top
  const sortedIndices = textures.map((_, index) => index).sort((a, b) => b - a);

  return (
    <group>
      {sortedIndices.map((index) => (
        <ImagePlane
          key={index}
          texture={textures[index]}
          index={index}
          activeIndex={activeIndex}
          scrollProgress={scrollProgress}
        />
      ))}
    </group>
  );
}

export default function StackedImages({ images, activeIndex, scrollProgress }: StackedImagesProps) {
  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        {/* Clean lighting for depth */}
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-3, 2, 3]} intensity={0.5} />
        <ImageStack images={images} activeIndex={activeIndex} scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
