import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const ScrollVideo = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const { scrollY } = useScrollAnimation();

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const section = sectionRef.current;
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;
      
      // Calculate progress based on scroll position within the section
      const scrollProgress = Math.max(0, Math.min(1, 
        (scrollY - sectionTop + windowHeight) / (sectionHeight + windowHeight)
      ));
      
      setVideoProgress(scrollProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);

  return (
    <section 
      ref={sectionRef}
      className="relative h-[200vh] bg-black"
      data-testid="scroll-video-section"
    >
      <div className="scroll-video sticky top-1/2 transform -translate-y-1/2">
        <div className="w-full h-screen flex items-center justify-center">
          <div className="relative w-full max-w-4xl">
            {/* Video placeholder with poster */}
            <video
              ref={videoRef}
              className="w-full h-auto rounded-3xl shadow-2xl"
              poster="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
              muted
              playsInline
              style={{
                filter: `brightness(${0.7 + videoProgress * 0.3})`,
                transform: `scale(${0.8 + videoProgress * 0.2})`
              }}
              data-testid="scroll-video-player"
            >
              {/* In a real implementation, this would be connected to a video source */}
              <source src="#" type="video/mp4" />
            </video>
            
            {/* Progress indicator */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full h-1 mb-4">
                <div 
                  className="bg-blue-500 h-1 rounded-full transition-all duration-100"
                  style={{ width: `${videoProgress * 100}%` }}
                  data-testid="video-progress-bar"
                />
              </div>
              
              <div className="text-center text-white">
                <p className="text-3xl font-bold mb-6" data-testid="text-experience-title">
                  Experience like never before
                </p>
                <div className="glass-morphism rounded-full px-6 py-3 border border-white/20 inline-block">
                  <p className="text-white text-sm font-medium" data-testid="text-scroll-instruction">
                    Scroll to explore
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollVideo;
