






 import React from 'react';
import { shimmerStyle } from '../assets/dummystyle';
import { Check } from 'react-feather';

function StepProgress({ progress }) {
  return (
    <>
      <style>{shimmerStyle}</style>
      <div className='relative w-full h-4 bg-white/5 backdrop:blur-2xl overflow-hidden rounded-full border border-white/10'>
        
        {/* Main Progress Fill */}
        <div
          className='relative h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-600 animate-flow bg-[length-200%_100%] transition-all duration-700 ease-out rounded-full overflow-hidden animate-pulse-glow'
          style={{ width: `${progress}%` }}
        ></div>

        {/* Shimmer Overlay */}
        <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer'></div>

        {/* Animated Bubbles on Progress Bar */}
        <div className='absolute inset-0 opacity-80'>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className='absolute top-1/2 w-2 h-2 bg-white rounded-full animate-bubble shadow-lg'
              style={{
                left: `${(i + 1) * 12}%`,
                animationDelay: `${i * 0.25}s`,
                transform: "translateY(-50%)",
              }}
            ></div>
          ))}
        </div>

        {/* Particle Effects */}
        <div className='absolute inset-0'>
          {[...Array(12)].map((_, outerIndex) => (
            <div className='absolute inset-0' key={`outer-${outerIndex}`}>
              {[...Array(12)].map((_, innerIndex) => (
                <div
                  key={`bubble-${outerIndex}-${innerIndex}`}
                  className='absolute w-1 h-1 bg-white/60 rounded-full'
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                  }}
                ></div>
              ))}
            </div>
          ))}
        </div>

        {/* Light Sweep on Completion */}
        {progress > 0 && (
          <div
            className='absolute top-0 h-full w-8 bg-gradient-to-r from-transparent via-white/60 to-white/30 blur-sm'
            style={{ left: `${Math.max(0, progress - 1)}%` }}
          ></div>
        )}
      </div>

      {/* Progress Text & Icon */}
      <div className='flex justify-between items-center mt-3'>
        <div className='text-xs font-bold text-white/60'>
          {progress < 25
            ? 'Getting started'
            : progress < 50
            ? 'Making Progress'
            : progress < 75
            ? 'Almost There'
            : 'Nearly Completed'}
        </div>
        <div className='flex items-center gap-2'>
          {progress === 100 && (
            <div className='w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center'>
              <Check size={12} className='text-white' />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default StepProgress;



