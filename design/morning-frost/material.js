import {
  ShaderMount,
  meshGradientFragmentShader,
  getShaderColorFromString,
  defaultObjectSizing,
  ShaderFitOptions,
} from '@paper-design/shaders';

// One shared material per scene, not a WebGL context for every button.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const reduceTransparency = matchMedia('(prefers-reduced-transparency: reduce)');
const toggle = document.getElementById('frost-drift');
const status = document.getElementById('frost-drift-status');
const mounts = [];
const palettes = {
  mist: ['#F4FBFFFF', '#FFFFFF00', '#FFFFFF00', '#DDEDF9D9', '#FFFFFF00', '#B4DCFA38', '#FFFFFF00', '#FFFFFF00'],
  sky: ['#A6DDFF', '#65B8F4', '#EAF7FF', '#83B5F1', '#B2ECFF'],
  air: ['#F5FBFF', '#B4DCFA', '#8FCBF5', '#E5F5FF', '#C5E4FF'],
  water: ['#E5F5FF', '#92C9F3', '#F5FBFF', '#B6D5FA', '#DDEDF9'],
  morning: ['#F2FAFF', '#B8E0FB', '#94C8F2', '#FFFFFF', '#D4E6FD'],
};
const sizing = Object.fromEntries(Object.entries(defaultObjectSizing).map(([key, value]) => [
  `u_${key}`, key === 'fit' ? ShaderFitOptions.cover : value,
]));

document.querySelectorAll('[data-paper-flow]').forEach((host, index) => {
  const isCard = Boolean(host.closest('.paper-popup'));
  const colors = isCard ? palettes.mist : (palettes[host.dataset.paperFlow] || palettes.air);
  try {
    const mount = new ShaderMount(host, meshGradientFragmentShader, {
      ...sizing,
      u_colors: colors.map(color => getShaderColorFromString(color)),
      u_colorsCount: colors.length,
      u_distortion: isCard ? .65 : .48,
      u_swirl: isCard ? .16 : .24,
      u_grainMixer: isCard ? .001 : .004,
      u_grainOverlay: isCard ? .002 : .008,
      u_scale: .9,
    }, { alpha: true, premultipliedAlpha: true }, 0, 6500 + index * 3700, 1, 900000);
    mounts.push({ mount, speed: isCard ? .12 : .075 });
    host.dataset.paperState = 'ready';
    host.querySelector('canvas')?.setAttribute('aria-hidden', 'true');
  } catch {
    // The same quiet colors remain available as a static CSS material.
    host.querySelector('canvas')?.remove();
    host.dataset.paperState = 'fallback';
  }
});

function updateMotion() {
  const restricted = reduceMotion.matches || reduceTransparency.matches;
  const moving = toggle.checked && !restricted && mounts.length > 0;
  toggle.disabled = restricted || mounts.length === 0;
  mounts.forEach(({ mount, speed }) => mount.setSpeed(moving ? speed : 0));
  document.body.dataset.frostMotion = moving ? 'drifting' : 'still';
  status.textContent = restricted ? 'Still, following your display preferences.'
    : mounts.length === 0 ? 'Static paper gradient.'
    : moving ? 'Slow color currents beneath the frost.' : 'Ambient motion paused.';
}
toggle.checked = !reduceMotion.matches;
toggle.addEventListener('change', updateMotion);
reduceMotion.addEventListener('change', updateMotion);
reduceTransparency.addEventListener('change', updateMotion);
updateMotion();

window.addEventListener('pagehide', () => mounts.forEach(({ mount }) => mount.setSpeed(0)));
window.addEventListener('pageshow', updateMotion);
