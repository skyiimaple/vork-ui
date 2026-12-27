export const MOTION_ICONS = {
  'brand-vork': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkBrandDraw {
      0% { stroke-dashoffset: 48; }
      55%, 100% { stroke-dashoffset: 0; }
    }
    .vk-b-path {
      stroke-dasharray: 48;
      animation: vkBrandDraw 2.6s ease-in-out infinite;
    }
  </style>
  <rect x="2" y="2" width="20" height="20" rx="6" fill="var(--vk-accent-soft, rgba(249,115,22,0.12))" stroke="var(--vk-accent, #f97316)" stroke-width="1.6" />
  <path class="vk-b-path" d="M6.5 7.5L12 17l5.5-9.5" stroke="var(--vk-accent, #f97316)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
</svg>`,

  'brand-vork-space': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <style>
    @keyframes vkSpaceSyncFlow {
      to { stroke-dashoffset: -8.8; }
    }
    @keyframes vkSpaceNodePulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
    .vk-bs-sync {
      stroke-dasharray: 2.2 2.2;
      animation: vkSpaceSyncFlow 2.2s linear infinite;
    }
    .vk-bs-left {
      transform-origin: 9.6px 12.2px;
      animation: vkSpaceNodePulse 2.6s ease-in-out infinite;
    }
    .vk-bs-right {
      transform-origin: 22.4px 12.2px;
      animation: vkSpaceNodePulse 2.6s ease-in-out 0.6s infinite;
    }
  </style>
  <path d="M16 2.8L27.4 9.4V22.6L16 29.2L4.6 22.6V9.4L16 2.8Z" fill="var(--vk-accent-soft, rgba(249,115,22,0.12))" stroke="var(--vk-accent, #f97316)" stroke-opacity="0.48" stroke-width="1.5" stroke-linejoin="round" />
  <path d="M16 2.8V10.2M4.6 9.4L11 13.1M27.4 9.4L21 13.1" stroke="var(--vk-accent, #f97316)" stroke-opacity="0.22" stroke-width="1.2" stroke-linecap="round" />
  <path class="vk-bs-sync" d="M11.6 12.2H20.4" stroke="var(--vk-info, #0284c7)" stroke-opacity="0.5" stroke-width="1.35" stroke-linecap="round" />
  <path d="M9.6 12.2L16 23" stroke="var(--vk-accent, #f97316)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M22.4 12.2L16 23" stroke="var(--vk-info, #0284c7)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  <circle class="vk-bs-left" cx="9.6" cy="12.2" r="2.6" fill="var(--vk-accent, #f97316)" stroke="var(--vk-bg-surface, #ffffff)" stroke-width="1.2" />
  <circle class="vk-bs-right" cx="22.4" cy="12.2" r="2.6" fill="var(--vk-info, #0284c7)" stroke="var(--vk-bg-surface, #ffffff)" stroke-width="1.2" />
  <circle cx="16" cy="23" r="2.5" fill="var(--vk-bg-surface, #ffffff)" stroke="var(--vk-accent, #f97316)" stroke-width="1.8" />
</svg>`,

  'loading-orbit': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkOrbitCw { to { transform: rotate(360deg); } }
    @keyframes vkOrbitCcw { to { transform: rotate(-360deg); } }
    .vk-o-cw { transform-origin: 12px 12px; animation: vkOrbitCw 1.2s linear infinite; }
    .vk-o-ccw { transform-origin: 12px 12px; animation: vkOrbitCcw 1.9s linear infinite; }
  </style>
  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.2" stroke-width="2" />
  <path class="vk-o-cw" d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
  <path class="vk-o-ccw" d="M12 17a5 5 0 0 1-5-5" stroke="var(--vk-accent, currentColor)" stroke-width="1.8" stroke-linecap="round" />
</svg>`,

  'ai-spark': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkSparkBreath {
      0%, 100% { transform: scale(0.92) rotate(0deg); opacity: 0.85; }
      50% { transform: scale(1.08) rotate(10deg); opacity: 1; }
    }
    @keyframes vkSparkDot {
      0%, 100% { transform: scale(0.8); opacity: 0.55; }
      50% { transform: scale(1.25); opacity: 1; }
    }
    .vk-sp-main { transform-origin: 11px 12px; animation: vkSparkBreath 2.1s ease-in-out infinite; }
    .vk-sp-dot { transform-origin: 18.5px 5.5px; animation: vkSparkDot 2.1s ease-in-out infinite; }
  </style>
  <path class="vk-sp-main" d="M11 3l2.1 5.6 5.6 2.1-5.6 2.1L11 18.4l-2.1-5.6-5.6-2.1 5.6-2.1Z" stroke="var(--vk-violet, currentColor)" stroke-width="1.8" stroke-linejoin="round" fill="var(--vk-violet-soft, rgba(124,58,237,0.12))" />
  <circle class="vk-sp-dot" cx="18.5" cy="5.5" r="1.5" fill="var(--vk-accent, currentColor)" />
</svg>`,

  'status-pulse': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkStatusRipple {
      0% { transform: scale(0.5); opacity: 0.85; }
      100% { transform: scale(1.9); opacity: 0; }
    }
    .vk-st-ring { transform-origin: 12px 12px; animation: vkStatusRipple 1.7s cubic-bezier(0.2, 0.8, 0.4, 1) infinite; }
  </style>
  <circle cx="12" cy="12" r="4" fill="var(--vk-success, currentColor)" />
  <circle class="vk-st-ring" cx="12" cy="12" r="5" stroke="var(--vk-success, currentColor)" stroke-width="1.8" />
</svg>`,

  'sync-flow': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
  <style>
    @keyframes vkSyncSpin { to { transform: rotate(360deg); } }
    .vk-sy-spin { transform-origin: 12px 12px; animation: vkSyncSpin 1.8s linear infinite; }
  </style>
  <g class="vk-sy-spin">
    <path d="M21 12a9 9 0 0 0-15.5-6.3L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 15.5 6.3L21 16" />
    <path d="M16 16h5v5" />
  </g>
</svg>`,

  'check-draw': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkCheckDraw {
      0% { stroke-dashoffset: 28; }
      55%, 100% { stroke-dashoffset: 0; }
    }
    .vk-ck-line { stroke-dasharray: 28; animation: vkCheckDraw 2.1s ease-out infinite; }
  </style>
  <circle cx="12" cy="12" r="9" stroke="var(--vk-success, currentColor)" stroke-width="1.8" fill="var(--vk-success-soft, rgba(5,150,105,0.12))" />
  <path class="vk-ck-line" d="M8 12.5l3 3 5.5-6.5" stroke="var(--vk-success, currentColor)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`,

  'alert-beacon': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkBeaconPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(1.06); }
    }
    .vk-al-body { transform-origin: 12px 13px; animation: vkBeaconPulse 1.5s ease-in-out infinite; }
  </style>
  <path class="vk-al-body" d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" stroke="var(--vk-warning, currentColor)" stroke-width="1.8" fill="var(--vk-warning-soft, rgba(217,119,6,0.14))" />
  <line x1="12" y1="9" x2="12" y2="13.5" stroke="var(--vk-warning, currentColor)" stroke-width="2" stroke-linecap="round" />
  <circle cx="12" cy="17" r="1" fill="var(--vk-warning, currentColor)" />
</svg>`,

  'upload-beam': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
  <style>
    @keyframes vkUploadBeam {
      0%, 100% { transform: translateY(2px); opacity: 0.5; }
      50% { transform: translateY(-2px); opacity: 1; }
    }
    .vk-up-arrow { animation: vkUploadBeam 1.6s ease-in-out infinite; }
  </style>
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <g class="vk-up-arrow">
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </g>
</svg>`,

  'ai-thinking': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkThinkPulse {
      0%, 100% { transform: scale(0.88); opacity: 0.65; }
      50% { transform: scale(1.16); opacity: 1; }
    }
    @keyframes vkThinkFlow {
      to { stroke-dashoffset: -16; }
    }
    .vk-th-link { stroke-dasharray: 4 4; animation: vkThinkFlow 1.4s linear infinite; }
    .vk-th-n1 { transform-origin: 12px 5px; animation: vkThinkPulse 1.8s ease-in-out infinite; }
    .vk-th-n2 { transform-origin: 6px 17px; animation: vkThinkPulse 1.8s ease-in-out 0.35s infinite; }
    .vk-th-n3 { transform-origin: 18px 17px; animation: vkThinkPulse 1.8s ease-in-out 0.7s infinite; }
  </style>
  <path class="vk-th-link" d="M12 7L6.8 15.4M12 7l5.2 8.4M8 17h8" stroke="var(--vk-violet, currentColor)" stroke-width="1.6" stroke-linecap="round" />
  <circle class="vk-th-n1" cx="12" cy="5" r="2.3" fill="var(--vk-accent-soft, rgba(249,115,22,0.16))" stroke="var(--vk-accent, currentColor)" stroke-width="1.7" />
  <circle class="vk-th-n2" cx="6" cy="17" r="2.3" fill="var(--vk-violet-soft, rgba(124,58,237,0.16))" stroke="var(--vk-violet, currentColor)" stroke-width="1.7" />
  <circle class="vk-th-n3" cx="18" cy="17" r="2.3" fill="var(--vk-violet-soft, rgba(124,58,237,0.16))" stroke="var(--vk-violet, currentColor)" stroke-width="1.7" />
</svg>`,

  'ai-typing': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkTypingBounce {
      0%, 60%, 100% { transform: translateY(0); opacity: 0.45; }
      30% { transform: translateY(-3.5px); opacity: 1; }
    }
    .vk-tp-1 { animation: vkTypingBounce 1.2s ease-in-out infinite; }
    .vk-tp-2 { animation: vkTypingBounce 1.2s ease-in-out 0.18s infinite; }
    .vk-tp-3 { animation: vkTypingBounce 1.2s ease-in-out 0.36s infinite; }
  </style>
  <rect x="2" y="5" width="20" height="14" rx="7" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.6" />
  <circle class="vk-tp-1" cx="8" cy="12" r="1.7" fill="var(--vk-accent, currentColor)" />
  <circle class="vk-tp-2" cx="12" cy="12" r="1.7" fill="var(--vk-accent, currentColor)" />
  <circle class="vk-tp-3" cx="16" cy="12" r="1.7" fill="var(--vk-accent, currentColor)" />
</svg>`,

  'ai-voice-wave': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="var(--vk-accent, currentColor)" stroke-width="2" stroke-linecap="round">
  <style>
    @keyframes vkVoiceBar {
      0%, 100% { transform: scaleY(0.45); opacity: 0.65; }
      50% { transform: scaleY(1.1); opacity: 1; }
    }
    .vk-vw-1 { transform-origin: 4px 12px; animation: vkVoiceBar 1.1s ease-in-out infinite; }
    .vk-vw-2 { transform-origin: 8px 12px; animation: vkVoiceBar 1.1s ease-in-out 0.15s infinite; }
    .vk-vw-3 { transform-origin: 12px 12px; animation: vkVoiceBar 1.1s ease-in-out 0.3s infinite; }
    .vk-vw-4 { transform-origin: 16px 12px; animation: vkVoiceBar 1.1s ease-in-out 0.45s infinite; }
    .vk-vw-5 { transform-origin: 20px 12px; animation: vkVoiceBar 1.1s ease-in-out 0.6s infinite; }
  </style>
  <line class="vk-vw-1" x1="4" y1="8" x2="4" y2="16" />
  <line class="vk-vw-2" x1="8" y1="5" x2="8" y2="19" />
  <line class="vk-vw-3" x1="12" y1="3" x2="12" y2="21" />
  <line class="vk-vw-4" x1="16" y1="6" x2="16" y2="18" />
  <line class="vk-vw-5" x1="20" y1="9" x2="20" y2="15" />
</svg>`,

  'ai-tool-run': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkToolSpin { to { transform: rotate(360deg); } }
    @keyframes vkToolCore {
      0%, 100% { transform: scale(0.85); opacity: 0.75; }
      50% { transform: scale(1.15); opacity: 1; }
    }
    .vk-tr-ring { transform-origin: 12px 12px; animation: vkToolSpin 1.6s linear infinite; }
    .vk-tr-core { transform-origin: 12px 12px; animation: vkToolCore 1.6s ease-in-out infinite; }
  </style>
  <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-opacity="0.2" stroke-width="1.8" stroke-dasharray="3 3" />
  <path class="vk-tr-ring" d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5M12 20.5A8.5 8.5 0 0 1 3.5 12" stroke="var(--vk-info, currentColor)" stroke-width="2" stroke-linecap="round" />
  <circle class="vk-tr-core" cx="12" cy="12" r="3" fill="var(--vk-info-soft, rgba(2,132,199,0.16))" stroke="var(--vk-info, currentColor)" stroke-width="1.6" />
</svg>`,

  'ai-search-scan': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkRadarSweep { to { transform: rotate(360deg); } }
    @keyframes vkRadarDot {
      0%, 100% { opacity: 0.35; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1.3); }
    }
    .vk-sc-sweep { transform-origin: 12px 12px; animation: vkRadarSweep 2.2s linear infinite; }
    .vk-sc-ping { transform-origin: 16px 8px; animation: vkRadarDot 1.6s ease-in-out infinite; }
  </style>
  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.6" />
  <circle cx="12" cy="12" r="4.8" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.4" />
  <g class="vk-sc-sweep">
    <line x1="12" y1="12" x2="12" y2="3" stroke="var(--vk-accent, currentColor)" stroke-width="2" stroke-linecap="round" />
  </g>
  <circle cx="12" cy="12" r="1.6" fill="var(--vk-accent, currentColor)" />
  <circle class="vk-sc-ping" cx="16" cy="8" r="1.5" fill="var(--vk-info, currentColor)" />
</svg>`,

  'ai-stream-flow': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-linecap="round">
  <style>
    @keyframes vkStreamDash { to { stroke-dashoffset: -20; } }
    .vk-sf-1 { stroke-dasharray: 6 14; animation: vkStreamDash 1.3s linear infinite; }
    .vk-sf-2 { stroke-dasharray: 8 12; animation: vkStreamDash 1.6s linear 0.3s infinite; }
    .vk-sf-3 { stroke-dasharray: 5 15; animation: vkStreamDash 1.1s linear 0.6s infinite; }
  </style>
  <line x1="3" y1="7" x2="21" y2="7" stroke="currentColor" stroke-opacity="0.2" stroke-width="2" />
  <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-opacity="0.2" stroke-width="2" />
  <line x1="3" y1="17" x2="21" y2="17" stroke="currentColor" stroke-opacity="0.2" stroke-width="2" />
  <line class="vk-sf-1" x1="3" y1="7" x2="21" y2="7" stroke="var(--vk-accent, currentColor)" stroke-width="2.2" />
  <line class="vk-sf-2" x1="3" y1="12" x2="21" y2="12" stroke="var(--vk-violet, currentColor)" stroke-width="2.2" />
  <line class="vk-sf-3" x1="3" y1="17" x2="21" y2="17" stroke="var(--vk-info, currentColor)" stroke-width="2.2" />
</svg>`,

  'like-burst': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <style>
    @keyframes vkLikeBeat {
      0%, 100% { transform: scale(1); }
      30% { transform: scale(1.18); }
      55% { transform: scale(0.95); }
      75% { transform: scale(1.06); }
    }
    @keyframes vkLikeRay {
      0% { opacity: 0; transform: scale(0.6); }
      35% { opacity: 1; transform: scale(1.05); }
      100% { opacity: 0; transform: scale(1.25); }
    }
    .vk-lb-heart { transform-origin: 12px 13px; animation: vkLikeBeat 1.8s ease-in-out infinite; }
    .vk-lb-rays { transform-origin: 12px 13px; animation: vkLikeRay 1.8s ease-out infinite; }
  </style>
  <g class="vk-lb-rays" stroke="var(--vk-accent, #f97316)" stroke-width="1.7" stroke-linecap="round">
    <line x1="12" y1="2.5" x2="12" y2="4.5" />
    <line x1="5" y1="5.5" x2="6.4" y2="6.9" />
    <line x1="19" y1="5.5" x2="17.6" y2="6.9" />
    <line x1="3" y1="12" x2="5" y2="12" />
    <line x1="19" y1="12" x2="21" y2="12" />
  </g>
  <path class="vk-lb-heart" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" stroke="var(--vk-danger, #dc2626)" stroke-width="1.8" stroke-linejoin="round" fill="var(--vk-danger-soft, rgba(220,38,38,0.16))" />
</svg>`,
} as const satisfies Record<string, string>

export type MotionIconName = keyof typeof MOTION_ICONS
