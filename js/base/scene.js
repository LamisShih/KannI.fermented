"use strict";

// =========================================================================
// 二、 Three.js 場景、美術館燈光與建築結構初始化
// =========================================================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2d3131);
scene.fog = new THREE.FogExp2(0x2d3131, 0.0045);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 400);
camera.position.set(-4, 38, 36);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;   // 不套電影色調，色票才不會偏掉
renderer.toneMappingExposure = 1.08;
container.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.maxPolarAngle = Math.PI / 2 - 0.015;
controls.target.set(0, 1.2, 0);

// 美術館柔和環境光＋暖白主投射光
const hemiLight = new THREE.HemisphereLight(0xfef6f1, 0x414647, 0.66);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfeefe6, 0.38);
dirLight.position.set(18, 42, 26);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
dirLight.shadow.camera.near = 5;
dirLight.shadow.camera.far = 110;
const shadowBound = 34;
dirLight.shadow.camera.left = -shadowBound;
dirLight.shadow.camera.right = shadowBound;
dirLight.shadow.camera.top = shadowBound;
dirLight.shadow.camera.bottom = -shadowBound;
dirLight.shadow.bias = -0.0005;
scene.add(dirLight);

// 各展區重點暖光點光源，營造美術館展牆明暗層次
const zoneSpotCenters = [
    [8.5, 29.5], [4.5, 25.0], [19.5, 22.0],
    [32.0, 11.5], [33.5, 20.5], [45.0, 9.0]
];
zoneSpotCenters.forEach(([rx, rz]) => {
    const [wx, wz] = toWorld([rx, rz]);
    const ptLight = new THREE.PointLight(0xfde5d7, 0.14, 22);
    ptLight.position.set(wx, 3.65, wz);
    scene.add(ptLight);
});

// 地面尺寸網格（預設隱藏，可從左側面板開啟）
const gridHelper = new THREE.GridHelper(80, 80, 0x535b5d, 0x2a2e2f);
gridHelper.position.y = -0.02;
gridHelper.visible = false;
scene.add(gridHelper);
