import React, { useRef, useEffect, useState } from 'react';
import { PanelProps } from '@grafana/data';
import { useTheme2 } from '@grafana/ui';
import * as THREE from 'three';
import { GLTFLoader } from 'three-stdlib';
import { TwinMakerPanelOptions } from './types';

interface Props extends PanelProps<TwinMakerPanelOptions> {}

export const TwinMakerPanel: React.FC<Props> = ({ options, data, width, height }) => {
  const theme = useTheme2();
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const cameraRef = useRef<THREE.PerspectiveCamera>();
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const roomHighlights = useRef<Map<string, THREE.Mesh>>(new Map());

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.set(0, 10, 20);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Load existing 3D model (reuse from React app)
    const loader = new GLTFLoader();
    if (options.modelUrl) {
      loader.load(options.modelUrl, (gltf) => {
        scene.add(gltf.scene);
        
        // Add room highlighting system (from existing code)
        createRoomHighlights(scene);
      });
    }

    // Mouse controls (from existing TwinMakerDigitalTwin)
    let isMouseDown = false;
    let mouseButton = 0;
    const mouseStart = new THREE.Vector2();
    
    const onMouseDown = (event: MouseEvent) => {
      isMouseDown = true;
      mouseButton = event.button;
      mouseStart.set(event.clientX, event.clientY);
    };
    
    const onMouseMove = (event: MouseEvent) => {
      if (!isMouseDown) return;
      
      const deltaX = event.clientX - mouseStart.x;
      const deltaY = event.clientY - mouseStart.y;
      
      if (mouseButton === 0) { // Left click - rotate
        camera.position.x = Math.cos(deltaX * 0.01) * 20;
        camera.position.z = Math.sin(deltaX * 0.01) * 20;
        camera.lookAt(0, 0, 0);
      } else if (mouseButton === 2) { // Right click - pan
        camera.position.x += deltaX * 0.1;
        camera.position.y -= deltaY * 0.1;
      }
    };
    
    renderer.domElement.addEventListener('mousedown', onMouseDown);
    renderer.domElement.addEventListener('mousemove', onMouseMove);
    renderer.domElement.addEventListener('mouseup', () => { isMouseDown = false; });
    renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Pulse room highlights
      roomHighlights.current.forEach((highlight) => {
        const time = Date.now() * 0.002;
        highlight.material.opacity = 0.3 + Math.sin(time) * 0.2;
      });
      
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [width, height, options.modelUrl]);

  // Create room highlights (reuse existing logic)
  const createRoomHighlights = (scene: THREE.Scene) => {
    const rooms = ['101', '102', '201', '202']; // From existing data
    
    rooms.forEach((roomName) => {
      const floor = Math.floor(parseInt(roomName) / 100);
      const roomNum = parseInt(roomName) % 100;
      
      const geometry = new THREE.BoxGeometry(4, 2.5, 4);
      const material = new THREE.MeshBasicMaterial({
        color: 0x00ff00,
        transparent: true,
        opacity: 0.3,
      });
      
      const highlight = new THREE.Mesh(geometry, material);
      highlight.position.set(
        (roomNum - 1) * 5 - 10,
        (floor - 1) * 3 + 1.25,
        0
      );
      
      scene.add(highlight);
      roomHighlights.current.set(roomName, highlight);
    });
  };

  // Update visualization based on Grafana data (existing TwinMaker data)
  useEffect(() => {
    if (!data.series.length || !sceneRef.current) return;

    data.series.forEach((series) => {
      series.fields.forEach((field) => {
        if (field.name === 'temperature' || field.name === 'value') {
          // Update room highlights based on sensor data
          const roomId = field.labels?.room_id;
          if (roomId && roomHighlights.current.has(roomId)) {
            const highlight = roomHighlights.current.get(roomId)!;
            const value = field.values.get(field.values.length - 1);
            
            // Color coding based on temperature
            if (value > 25) {
              highlight.material.color.setHex(0xff0000); // Hot - Red
            } else if (value < 20) {
              highlight.material.color.setHex(0x0000ff); // Cold - Blue
            } else {
              highlight.material.color.setHex(0x00ff00); // Normal - Green
            }
          }
        }
      });
    });
  }, [data]);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: theme.colors.background.primary,
      }}
    />
  );
};