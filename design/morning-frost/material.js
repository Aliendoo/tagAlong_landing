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
  air: ['#F5F5F5', '#DDEDF9', '#E7E5F2', '#FFFFFF', '#FFF5D5'],
  water: ['#DDEDF9', '#BDD7E6', '#F5F5F5', '#DCDDF1', '#FFFFFF'],
  morning: ['#F5F5F5', '#FFF0B3', '#DDEDF9', '#FFFFFF', '#DCDDF1'],
};
const sizing = Object.fromEntries(Object.entries(defaultObjectSizing).map(([key, value]) => [
  `u_${key}`, key === 'fit' ? ShaderFitOptions.cover : value,
]));

document.querySelectorAll('[data-paper-flow]').forEach((host, index) => {
  const colors = palettes[host.dataset.paperFlow] || palettes.air;
  try {
    const mount = new ShaderMount(host, meshGradientFragmentShader, {
      ...sizing,
      u_colors: colors.map(color => getShaderColorFromString(color)),
      u_colorsCount: colors.length,
      u_distortion: .32,
      u_swirl: .18,
      u_grainMixer: .025,
      u_grainOverlay: .035,
      u_scale: .9,
    }, { alpha: true, premultipliedAlpha: true }, 0, 6500 + index * 3700, 1, 900000);
    mounts.push(mount);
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
  mounts.forEach(mount => mount.setSpeed(moving ? .075 : 0));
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

window.addEventListener('pagehide', () => mounts.forEach(mount => mount.setSpeed(0)));
window.addEventListener('pageshow', updateMotion);
