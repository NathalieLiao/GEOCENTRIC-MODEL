const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(
60,
window.innerWidth / window.innerHeight,
0.1,
2000
);

camera.position.set(0, 40, 120);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById("universe").appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

window.addEventListener("resize", () => {
camera.aspect = window.innerWidth / window.innerHeight;
camera.updateProjectionMatrix();
renderer.setSize(window.innerWidth, window.innerHeight);
});


// LIGHTING (IMPORTANT FIX)

const ambient = new THREE.AmbientLight(0xffffff, 1.2);
scene.add(ambient);

const light = new THREE.PointLight(0xffffff, 2);
light.position.set(0, 50, 50);
scene.add(light);


// ARRAYS

const planets = [];
const spheres = [];
const labels = [];


// PLANET CREATION

function createPlanet(name, size, color, distance, description) {

const geometry = new THREE.SphereGeometry(size, 64, 64);

const material = new THREE.MeshStandardMaterial({
color: color,
roughness: 0.6,
metalness: 0.1
});

const mesh = new THREE.Mesh(geometry, material);

mesh.position.x = distance;

mesh.userData = {
name: name,
description: description,
distance: distance,
angle: Math.random() * Math.PI * 2
};

scene.add(mesh);

planets.push(mesh);

createOrbitSphere(distance);

createLabel(mesh, name);

return mesh;
}


// CELESTIAL SPHERE

function createOrbitSphere(radius) {

if (radius === 0) return;

const geo = new THREE.SphereGeometry(radius, 64, 64);

const mat = new THREE.MeshBasicMaterial({
color: 0x4488ff,
transparent: true,
opacity: 0.08,
wireframe: true
});

const sphere = new THREE.Mesh(geo, mat);

scene.add(sphere);

spheres.push(sphere);

}


// LABELS

function createLabel(object, name) {

const canvas = document.createElement("canvas");
canvas.width = 256;
canvas.height = 64;

const ctx = canvas.getContext("2d");

ctx.fillStyle = "white";
ctx.font = "28px Arial";
ctx.fillText(name, 10, 40);

const texture = new THREE.CanvasTexture(canvas);

const material = new THREE.SpriteMaterial({ map: texture });

const sprite = new THREE.Sprite(material);

sprite.scale.set(10, 3, 1);

scene.add(sprite);

labels.push({ sprite, object });

}


// PLANETS

const earth = createPlanet("Earth", 3, 0x2266ff, 0, "Earth is the center of the universe.");

const moon = createPlanet("Moon", 1, 0xbbbbbb, 10, "Closest celestial body orbiting Earth.");

const mercury = createPlanet("Mercury", 0.8, 0x999999, 16, "Inferior planet tied to the Sun.");

const venus = createPlanet("Venus", 1.2, 0xffcc88, 24, "Venus moves in epicycles around Earth.");

const sun = createPlanet("Sun", 4, 0xffdd44, 34, "The Sun revolves around Earth.");

const mars = createPlanet("Mars", 1.3, 0xff5533, 44, "Mars retrograde motion explained with epicycles.");

const jupiter = createPlanet("Jupiter", 2.2, 0xd2b48c, 60, "One of the wandering stars.");

const saturn = createPlanet("Saturn", 2, 0xe6d8a8, 76, "The farthest wandering star.");


// SATURN RING

const ringGeo = new THREE.RingGeometry(3, 5, 64);

const ringMat = new THREE.MeshBasicMaterial({
color: 0xd8c58f,
side: THREE.DoubleSide
});

const ring = new THREE.Mesh(ringGeo, ringMat);
ring.rotation.x = Math.PI / 2;

saturn.add(ring);


// STAR DOME

function createStars() {

const starGeometry = new THREE.BufferGeometry();

const starCount = 3000;

const positions = [];

for (let i = 0; i < starCount; i++) {

const r = 400;

const theta = Math.random() * Math.PI * 2;
const phi = Math.random() * Math.PI;

positions.push(
r * Math.sin(phi) * Math.cos(theta),
r * Math.sin(phi) * Math.sin(theta),
r * Math.cos(phi)
);

}

starGeometry.setAttribute(
"position",
new THREE.Float32BufferAttribute(positions, 3)
);

const starMaterial = new THREE.PointsMaterial({
color: 0xffffff,
size: 1
});

const stars = new THREE.Points(starGeometry, starMaterial);

scene.add(stars);

}

createStars();


// ORBIT MOTION

function orbit(body, speed) {

body.userData.angle += speed;

body.position.x =
Math.cos(body.userData.angle) * body.userData.distance;

body.position.z =
Math.sin(body.userData.angle) * body.userData.distance;

}


// ANIMATION

function animate() {

requestAnimationFrame(animate);

orbit(moon, 0.02);
orbit(mercury, 0.015);
orbit(venus, 0.013);
orbit(sun, 0.01);
orbit(mars, 0.008);
orbit(jupiter, 0.005);
orbit(saturn, 0.003);

planets.forEach(p => {

p.rotation.y += 0.01;

});

labels.forEach(l => {

l.sprite.position.copy(l.object.position);
l.sprite.position.y += 4;

});

controls.update();

renderer.render(scene, camera);

}

animate();