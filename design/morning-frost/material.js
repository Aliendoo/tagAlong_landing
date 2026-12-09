import {
  ShaderMount,
  meshGradientFragmentShader,
  metaballsFragmentShader,
  getShaderNoiseTexture,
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
  mist: ['#EAF7FFBA', '#BBDFF3A8', '#FFFFFFB8', '#92BEE2B8'],
  sky: ['#A6DDFF', '#65B8F4', '#EAF7FF', '#83B5F1', '#B2ECFF'],
  air: ['#F5FBFF', '#B4DCFA', '#8FCBF5', '#E5F5FF', '#C5E4FF'],
  water: ['#E5F5FF', '#92C9F3', '#F5FBFF', '#B6D5FA', '#DDEDF9'],
  morning: ['#F2FAFF', '#B8E0FB', '#94C8F2', '#FFFFFF', '#D4E6FD'],
};
const sizing = Object.fromEntries(Object.entries(defaultObjectSizing).map(([key, value]) => [
  `u_${key}`, key === 'fit' ? ShaderFitOptions.cover : value,
]));

async function mountMaterials() {
  let noiseTexture;
  try {
    noiseTexture = getShaderNoiseTexture();
    await noiseTexture?.decode();
  } catch {
    noiseTexture = undefined;
  }
  document.querySelectorAll('[data-paper-flow]').forEach((host, index) => {
    const isCard = Boolean(host.closest('.paper-popup'));
    const colors = isCard ? palettes.mist : (palettes[host.dataset.paperFlow] || palettes.air);
    try {
      if (isCard && !noiseTexture) throw new Error('Texture unavailable');
      const uniforms = {
        ...sizing,
        u_colors: colors.map(color => getShaderColorFromString(color)),
        u_colorsCount: colors.length,
        ...(isCard ? {
          u_colorBack: [0, 0, 0, 0],
          u_count: 4,
          u_size: 1.12,
          u_scale: 1.25,
          u_noiseTexture: noiseTexture,
        } : {
          u_distortion: .48,
          u_swirl: .24,
          u_grainMixer: .004,
          u_grainOverlay: .008,
          u_scale: .9,
        }),
      };
      const mount = new ShaderMount(host, isCard ? metaballsFragmentShader : meshGradientFragmentShader,
        uniforms, { alpha: true, premultipliedAlpha: true }, 0, 6500 + index * 3700, 1, 900000);
      mounts.push({ mount, speed: isCard ? .14 : .04 });
      host.dataset.paperState = 'ready';
      host.dataset.paperEffect = isCard ? 'liquid-blobs' : 'mesh';
      host.querySelector('canvas')?.setAttribute('aria-hidden', 'true');
    } catch {
      host.querySelector('canvas')?.remove();
      host.dataset.paperState = 'fallback';
    }
  });
  updateMotion();
}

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
mountMaterials();

window.addEventListener('pagehide', () => mounts.forEach(({ mount }) => mount.setSpeed(0)));
window.addEventListener('pageshow', updateMotion);

const packFrame=document.getElementById('welcome-pack');
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==packFrame?.contentWindow||event.data?.type!=='tagalong-pack-height')return;
  const height=Number(event.data.height);
  if(Number.isFinite(height)&&height>=500&&height<=1600)packFrame.style.height=`${height}px`;
});
