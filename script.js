const products = [
  {x:48,y:398,w:193,h:194,label:'Personalized father and son keepsake'},
  {x:257,y:398,w:193,h:194,label:'Father and daughter travel tumbler'},
  {x:466,y:398,w:193,h:194,label:'Personalized garage sign'},
  {x:674,y:398,w:193,h:194,label:'Personalized embroidered cap'},
  {x:48,y:612,w:194,h:195,label:'Personalized grandfather cap'},
  {x:257,y:612,w:193,h:195,label:'Mother and daughter pregnancy mug'},
  {x:466,y:612,w:193,h:195,label:'Dog mom tumbler'},
  {x:674,y:612,w:193,h:195,label:'Anniversary travel tumbler set'},
  {x:48,y:825,w:194,h:195,label:'Funny dad mug'},
  {x:257,y:825,w:193,h:195,label:'Best dad fishing gift'},
  {x:466,y:825,w:193,h:195,label:'Mother and daughter keepsake'},
  {x:674,y:825,w:193,h:195,label:'Adopted dog mug'},
  {x:48,y:1041,w:194,h:194,label:'Mother and daughter tumbler'},
  {x:257,y:1041,w:193,h:194,label:'Sisters butterfly ornament'},
  {x:466,y:1041,w:193,h:194,label:'Family travel ornament'},
  {x:674,y:1041,w:193,h:194,label:'United States anniversary ornament'}
];
const pageWidth = 909;
const gallery = document.querySelector('#gallery');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox.querySelector('.lightbox-image');
const caption = document.querySelector('#lightbox-caption');

function cropMarkup(product){
  const scale = (pageWidth / product.w) * 100;
  const left = -(product.x / product.w) * 100;
  const top = -(product.y / product.w) * 100;
  return `<div class="product-image" style="--page-scale:${scale}%;--left:${left}%;--top:${top}%"><img src="assets/portfolio-page-2.png" alt="${product.label}" loading="lazy"></div>`;
}

products.forEach((product, index) => {
  const button = document.createElement('button');
  button.className = 'gallery-card reveal';
  button.setAttribute('aria-label', `View ${product.label}`);
  button.innerHTML = cropMarkup(product);
  button.addEventListener('click', () => {
    lightboxImage.innerHTML = cropMarkup(product);
    caption.textContent = product.label;
    lightbox.showModal();
  });
  gallery.appendChild(button);
});

document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if(event.target === lightbox) lightbox.close(); });
document.querySelector('#year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', event => {
  if(event.target.matches('a')) { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); }
});

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), {threshold:.12});
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
