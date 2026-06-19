// Simple Three.js waving flag using a texture from Unsplash (or any image URL).
// No build step required; Three.js loaded from CDN in HTML.

(function(){
  const canvas = document.getElementById('flagCanvas');
  if(!canvas) return;

  // Renderer
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio || 1);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  // Scene & Camera
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.set(0, 0, 6);

  // Light
  const ambient = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambient);
  const directional = new THREE.DirectionalLight(0xffffff, 0.6);
  directional.position.set(5, 5, 5);
  scene.add(directional);

  // Plane geometry (flag)
  const width = 4.5;
  const height = 3;
  const segX = 60;
  const segY = 40;
  const geometry = new THREE.PlaneGeometry(width, height, segX, segY);

  // Load texture (Jordan flag) — using Unsplash query or replace with a local path
  const flagURL = 'https://source.unsplash.com/1200x800/?jordan-flag,flag';
  const loader = new THREE.TextureLoader();
  loader.crossOrigin = '';
  loader.load(flagURL, function(texture){
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const material = new THREE.MeshPhongMaterial({ map: texture, side: THREE.DoubleSide, shininess: 10 });
    const flag = new THREE.Mesh(geometry, material);
    flag.rotation.y = -0.15;
    flag.position.x = 0;
    scene.add(flag);

    // Add a subtle pole (simple cylinder)
    const poleGeo = new THREE.CylinderGeometry(0.03,0.03,4);
    const poleMat = new THREE.MeshStandardMaterial({color:0x333333});
    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.set(-width/2 - 0.05, 0, 0);
    scene.add(pole);

    // Animate vertices to create a waving effect
    const clock = new THREE.Clock();
    function animate(){
      const t = clock.getElapsedTime();
      const pos = geometry.attributes.position;
      for(let i=0;i<pos.count;i++){
        const x = pos.getX(i);
        const y = pos.getY(i);
        // distance from pole to make waving diminish near pole
        const d = x + width/2;
        const wave = Math.sin((x*2.5) + (t*3) + (y*0.5)) * 0.12 * (0.6 + 0.4 * Math.exp(-d*2));
        pos.setZ(i, wave);
      }
      pos.needsUpdate = true;

      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    animate();
  });

  // Resize handling
  function resizeCanvas(){
    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    renderer.setSize(cssWidth, cssHeight, false);
    camera.aspect = cssWidth / cssHeight;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
})();