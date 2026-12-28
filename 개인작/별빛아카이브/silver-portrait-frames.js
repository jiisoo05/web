// Face-centred viewports, measured on the original Silver Palace artwork.
// Dimensions: source width, height, crop left, top, square side (pixels).
// Keep original images; new artwork defaults to a non-cropped view until reviewed.
const silverPortraitCrops = {
  "detective-alt": [
    484,
    1016,
    54,
    70,
    377
  ],
  "p0": [
    542,
    973,
    116,
    -10,
    341
  ],
  "p10": [
    542,
    1175,
    58,
    145,
    422
  ],
  "p11": [
    542,
    1175,
    104,
    131,
    405
  ],
  "p12": [
    542,
    1175,
    54,
    135,
    414
  ],
  "p13": [
    542,
    1204,
    72,
    220,
    432
  ],
  "p14": [
    542,
    1175,
    97,
    173,
    352
  ],
  "p15": [
    542,
    973,
    99,
    -1,
    361
  ],
  "p16": [
    542,
    973,
    45,
    -18,
    370
  ],
  "p17": [
    542,
    973,
    102,
    -24,
    341
  ],
  "p18": [
    542,
    973,
    106,
    0,
    341
  ],
  "p19": [
    542,
    973,
    87,
    -16,
    372
  ],
  "p2": [
    542,
    998,
    159,
    83,
    318
  ],
  "p20": [
    542,
    973,
    106,
    3,
    334
  ],
  "p3": [
    542,
    1074,
    73,
    51,
    380
  ],
  "p4": [
    542,
    1103,
    137,
    82,
    337
  ],
  "p5": [
    542,
    911,
    72,
    19,
    335
  ],
  "p6": [
    542,
    988,
    92,
    -21,
    372
  ],
  "p7": [
    542,
    994,
    115,
    -47,
    378
  ],
  "p9": [
    542,
    1175,
    109,
    178,
    345
  ],
  "red-rose-portrait": [
    542,
    1175,
    57,
    176,
    432
  ],
  "bunsen-portrait": [
    542,
    973,
    108,
    89,
    343
  ]
};
function silverFramePortrait(img,path){
  const match=String(path||'').match(/(?:portraits|upcoming)\/([^/]+)\.webp(?:[?#].*)?$/);
  if(!match)return img;
  const frame=document.createElement('span');
  frame.className='sp-portrait-frame';
  frame.hidden=img.hidden;
  const rarity=img.dataset.portraitRarity;
  if(rarity){frame.dataset.portraitRarity=rarity;delete img.dataset.portraitRarity;}
  const crop=silverPortraitCrops[match[1]];
  if(crop){
    const [w,h,x,y,side]=crop;
    frame.style.setProperty('--sp-img-width',(w/side*100)+'%');
    frame.style.setProperty('--sp-img-height',(h/side*100)+'%');
    frame.style.setProperty('--sp-img-left',(-x/side*100)+'%');
    frame.style.setProperty('--sp-img-top',(-y/side*100)+'%');
  }else frame.classList.add('sp-portrait-uncropped');
  // If used for an existing profile, preserve its position in the document.
  if(img.parentNode)img.replaceWith(frame);
  frame.append(img);
  return frame;
}
function silverUnframePortrait(img){
  const parent=img.parentElement;
  if(parent?.classList.contains('sp-portrait-frame'))parent.replaceWith(img);
}
