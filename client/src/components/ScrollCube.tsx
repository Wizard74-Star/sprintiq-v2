import { useRef, useEffect, useState } from 'react';
import cubeImage1 from '@assets/generated_images/Sprint_planning_dashboard_fd8eadeb.png';
import cubeImage2 from '@assets/generated_images/User_story_generation_e414ec4f.png';
import cubeImage3 from '@assets/generated_images/Team_collaboration_view_0e80bb64.png';
import cubeImage4 from '@assets/generated_images/Analytics_dashboard_74e8e0f9.png';
import cubeImage5 from '@assets/generated_images/Kanban_board_view_96f6a157.png';
import cubeImage6 from '@assets/generated_images/Retrospective_interface_213bfe50.png';

interface ScrollCubeProps {
  scrollProgress: number;
}

const cubeImages = [
  cubeImage1,
  cubeImage2,
  cubeImage3,
  cubeImage4,
  cubeImage5,
  cubeImage6,
];

export default function ScrollCube({ scrollProgress }: ScrollCubeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const index = Math.floor(scrollProgress * 6);
    const clampedIndex = Math.min(index, 5);
    setCurrentImageIndex(clampedIndex);
  }, [scrollProgress]);

  const rotationY = scrollProgress * 360;
  const rotationX = scrollProgress * 90;

  return (
    <div 
      ref={containerRef}
      className="w-full h-full min-h-[400px] md:min-h-[500px] flex items-center justify-center perspective-1000"
      data-testid="scroll-cube"
    >
      <div 
        className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] preserve-3d"
        style={{
          transform: `rotateY(${rotationY}deg) rotateX(${rotationX}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {cubeImages.map((image, index) => {
          const faceTransforms = [
            'rotateY(0deg) translateZ(150px)',
            'rotateY(90deg) translateZ(150px)',
            'rotateY(180deg) translateZ(150px)',
            'rotateY(-90deg) translateZ(150px)',
            'rotateX(90deg) translateZ(150px)',
            'rotateX(-90deg) translateZ(150px)',
          ];

          const mdFaceTransforms = [
            'rotateY(0deg) translateZ(200px)',
            'rotateY(90deg) translateZ(200px)',
            'rotateY(180deg) translateZ(200px)',
            'rotateY(-90deg) translateZ(200px)',
            'rotateX(90deg) translateZ(200px)',
            'rotateX(-90deg) translateZ(200px)',
          ];

          return (
            <div
              key={index}
              className="absolute w-full h-full backface-hidden"
              style={{
                transform: window.innerWidth >= 768 ? mdFaceTransforms[index] : faceTransforms[index],
                transformStyle: 'preserve-3d',
              }}
            >
              <img
                src={image}
                alt={`Dashboard view ${index + 1}`}
                className="w-full h-full object-cover rounded-lg shadow-lg border-2 border-primary/30"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
