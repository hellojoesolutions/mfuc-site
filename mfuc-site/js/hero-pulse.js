// McAllen Family Urgent Care — hero pulse scene
// A glowing 3D EKG-style ribbon that gently rotates toward the cursor and
// beats on a calm heartbeat rhythm. Skipped entirely on small screens, when
// the visitor prefers reduced motion, or when WebGL isn't available — the
// static SVG trace already in the markup is the fallback in all those cases.

(function () {
  'use strict';

  var canvas = document.getElementById('hero-canvas');
  var fallback = document.querySelector('.hero-pulse-fallback');
  if (!canvas) return;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isSmallScreen = window.innerWidth < 760;

  function supportsWebGL() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  if (prefersReducedMotion || isSmallScreen || !supportsWebGL() || typeof THREE === 'undefined') {
    canvas.style.display = 'none';
    return;
  }
  if (fallback) fallback.style.display = 'none';

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 11);

  var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  function size() {
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  size();

  /* ---- Build an EKG-style trace as a 3D curve ---- */
  function ekgY(u) {
    if (u < 0.32) return Math.sin(u / 0.32 * Math.PI) * 0.05;           // baseline flutter
    if (u < 0.38) return (u - 0.32) / 0.06 * 0.9;                       // sharp rise
    if (u < 0.44) return 0.9 - (u - 0.38) / 0.06 * 1.5;                 // sharp fall through baseline
    if (u < 0.52) return -0.6 + (u - 0.44) / 0.08 * 0.6;                // recover to baseline
    if (u < 0.68) return Math.sin((u - 0.52) / 0.16 * Math.PI) * 0.18;  // T wave bump
    return 0;                                                           // flat rest
  }

  function buildTracePoints() {
    var pts = [];
    var width = 16, steps = 240, cycles = 3;
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var x = (t - 0.5) * width;
      var local = (t * cycles) % 1;
      var y = ekgY(local) * 1.3;
      var z = Math.sin(t * Math.PI * 2) * 0.6;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return pts;
  }

  var curve = new THREE.CatmullRomCurve3(buildTracePoints());
  var group = new THREE.Group();
  scene.add(group);

  var glowSpecs = [
    { radius: 0.045, opacity: 1.00, color: 0xfff1ef },
    { radius: 0.10,  opacity: 0.55, color: 0xff8a7c },
    { radius: 0.22,  opacity: 0.30, color: 0xe8483a },
    { radius: 0.42,  opacity: 0.14, color: 0xc8202f }
  ];

  var tubes = glowSpecs.map(function (spec) {
    var geo = new THREE.TubeGeometry(curve, 220, spec.radius, 8, false);
    var mat = new THREE.MeshBasicMaterial({
      color: spec.color,
      transparent: true,
      opacity: spec.opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);
    return mesh;
  });

  /* ---- Mouse-reactive tilt ---- */
  var targetRotX = 0, targetRotY = 0;
  window.addEventListener('mousemove', function (e) {
    var nx = (e.clientX / window.innerWidth) * 2 - 1;
    var ny = (e.clientY / window.innerHeight) * 2 - 1;
    targetRotY = nx * 0.28;
    targetRotX = -ny * 0.14;
  });

  window.addEventListener('resize', size);

  /* ---- Calm heartbeat rhythm (lub-dub) driving glow + scale ---- */
  function heartbeatPulse(t) {
    var cycle = 1.15;
    var u = (t % cycle) / cycle;
    var lub = Math.exp(-Math.pow((u - 0.06) * 22, 2));
    var dub = Math.exp(-Math.pow((u - 0.22) * 18, 2)) * 0.6;
    return lub + dub;
  }

  var clock = new THREE.Clock();
  var running = true;

  document.addEventListener('visibilitychange', function () {
    var wasRunning = running;
    running = document.visibilityState === 'visible';
    if (running && !wasRunning) animate();
  });

  function animate() {
    if (!running) return;
    requestAnimationFrame(animate);

    var t = clock.getElapsedTime();
    var pulse = heartbeatPulse(t);

    group.rotation.y += (targetRotY - group.rotation.y) * 0.04;
    group.rotation.x += (targetRotX - group.rotation.x) * 0.04;

    var s = 1 + pulse * 0.05;
    group.scale.set(s, s, s);

    tubes.forEach(function (mesh, i) {
      mesh.material.opacity = glowSpecs[i].opacity * (0.75 + pulse * 0.45);
    });

    renderer.render(scene, camera);
  }
  animate();
})();
