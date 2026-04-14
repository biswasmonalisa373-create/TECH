import * as THREE from 'three';

// Setup
const canvas = document.getElementById('bgCanvas');
const scene = new THREE.Scene();
scene.background = null;
scene.fog = new THREE.FogExp2(0x050b14, 0.008);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 2, 12);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Lights
const ambientLight = new THREE.AmbientLight(0x111122);
scene.add(ambientLight);

const mainLight = new THREE.PointLight(0x00e5ff, 0.8);
mainLight.position.set(3, 5, 5);
scene.add(mainLight);

const backLight = new THREE.PointLight(0xff44aa, 0.4);
backLight.position.set(-2, 1, -5);
scene.add(backLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 0.5);
fillLight.position.set(1, 2, 1);
scene.add(fillLight);

// Main 3D Object - Torus Knot
const knotGeo = new THREE.TorusKnotGeometry(1.2, 0.3, 200, 32, 3, 4);
const knotMat = new THREE.MeshStandardMaterial({ 
    color: 0x00e5ff, 
    emissive: 0x004466,
    metalness: 0.8,
    roughness: 0.2
});
const knot = new THREE.Mesh(knotGeo, knotMat);
scene.add(knot);

// Wireframe Sphere
const sphereGeo = new THREE.SphereGeometry(1.8, 32, 32);
const wireMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.15 });
const wireSphere = new THREE.Mesh(sphereGeo, wireMat);
scene.add(wireSphere);

// Particles System
const particleCount = 2000;
const particlesGeo = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
    positions[i*3] = (Math.random() - 0.5) * 60;
    positions[i*3+1] = (Math.random() - 0.5) * 40;
    positions[i*3+2] = (Math.random() - 0.5) * 30 - 15;
    
    colors[i*3] = Math.random() * 0.5 + 0.5;
    colors[i*3+1] = Math.random() * 0.8 + 0.2;
    colors[i*3+2] = Math.random() * 1;
}

particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const particleMat = new THREE.PointsMaterial({ size: 0.08, vertexColors: true, transparent: true, opacity: 0.6 });
const particles = new THREE.Points(particlesGeo, particleMat);
scene.add(particles);

// Floating Rings
const ringGeo = new THREE.TorusGeometry(2.2, 0.05, 64, 200);
const ringMat = new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x004466 });
const ring = new THREE.Mesh(ringGeo, ringMat);
ring.rotation.x = Math.PI / 2;
scene.add(ring);

const ring2 = new THREE.Mesh(ringGeo, ringMat);
ring2.rotation.z = Math.PI / 3;
ring2.scale.set(0.8, 0.8, 0.8);
scene.add(ring2);

// Animation
let time = 0;

function animate() {
    requestAnimationFrame(animate);
    time += 0.008;
    
    knot.rotation.x += 0.008;
    knot.rotation.y += 0.012;
    knot.rotation.z += 0.007;
    
    wireSphere.rotation.x += 0.003;
    wireSphere.rotation.y -= 0.005;
    
    ring.rotation.z += 0.005;
    ring2.rotation.x += 0.007;
    ring2.rotation.y += 0.003;
    
    particles.rotation.y += 0.0005;
    particles.rotation.x = Math.sin(time * 0.2) * 0.1;
    
    // Camera subtle movement
    camera.position.x += (Math.sin(time * 0.3) * 0.05 - camera.position.x) * 0.02;
    camera.position.y += (Math.sin(time * 0.5) * 0.08 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
    
    renderer.render(scene, camera);
}

animate();

// Resize handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Mouse interaction for knot rotation
document.addEventListener('mousemove', (event) => {
    const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    const mouseY = (event.clientY / window.innerHeight) * 2 - 1;
    knot.rotation.x += (mouseY * 0.3 - knot.rotation.x) * 0.05;
    knot.rotation.y += (mouseX * 0.3 - knot.rotation.y) * 0.05;
});