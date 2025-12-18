/**
 * DesktopControls Component
 * WASD + mouse controls for desktop navigation
 */

import { useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";

const MOVE_SPEED = 5;
const SPRINT_MULTIPLIER = 2;

export function DesktopControls() {
  const { camera } = useThree();

  const moveState = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
  });

  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.code) {
        case "KeyW":
        case "ArrowUp":
          moveState.current.forward = true;
          break;
        case "KeyS":
        case "ArrowDown":
          moveState.current.backward = true;
          break;
        case "KeyA":
        case "ArrowLeft":
          moveState.current.left = true;
          break;
        case "KeyD":
        case "ArrowRight":
          moveState.current.right = true;
          break;
        case "ShiftLeft":
        case "ShiftRight":
          moveState.current.sprint = true;
          break;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case "KeyW":
        case "ArrowUp":
          moveState.current.forward = false;
          break;
        case "KeyS":
        case "ArrowDown":
          moveState.current.backward = false;
          break;
        case "KeyA":
        case "ArrowLeft":
          moveState.current.left = false;
          break;
        case "KeyD":
        case "ArrowRight":
          moveState.current.right = false;
          break;
        case "ShiftLeft":
        case "ShiftRight":
          moveState.current.sprint = false;
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    const move = moveState.current;
    const speed = MOVE_SPEED * (move.sprint ? SPRINT_MULTIPLIER : 1);

    // Calculate direction
    direction.current.z = Number(move.forward) - Number(move.backward);
    direction.current.x = Number(move.right) - Number(move.left);
    direction.current.normalize();

    // Apply movement
    if (move.forward || move.backward) {
      velocity.current.z = -direction.current.z * speed * delta;
    }
    if (move.left || move.right) {
      velocity.current.x = -direction.current.x * speed * delta;
    }

    // Move camera in its local space
    camera.translateX(-velocity.current.x);
    camera.translateZ(velocity.current.z);

    // Keep camera at eye level
    camera.position.y = 1.6;

    // Clamp to warehouse bounds
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -13, 13);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -13, 13);

    // Decay velocity
    velocity.current.multiplyScalar(0.9);
  });

  return <PointerLockControls makeDefault />;
}
