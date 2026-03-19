---
layout: default
title: Flight
---

# Flight

Movement

---

## Description

The Flight module overrides the player's movement to simulate flying. It offers three modes: **Vanilla** (uses Minecraft's built‑in flying), **Velocity** (direct velocity manipulation), and **Packet** (sends custom movement packets). The Packet mode includes advanced anti‑kick and spoofing features to bypass server checks.

<div class="module-media">
    <!-- Vain video, ei kuvia -->
    <video controls preload="metadata">
        <source src="{{ '/media/vids/modules/flight/flight-demo.mp4' | relative_url }}" type="video/mp4">
        Your browser does not support the video tag.
    </video>
</div>

## Settings

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| Mode | Mode | Packet | Flight mode: Vanilla, Velocity, or Packet |
| Speed | Slider | 1.0 | Horizontal speed multiplier (0.5–2.0) |
| Vertical Speed | Slider | 0.7 | Vertical speed multiplier (0.4–1.2) |
| Hover Offset | Slider | 5e-10 | Micro‑adjustment for packet‑mode hovering (1e-10–1e-9) |
| Anti‑Kick Mode | Mode | Packet | How to prevent anti‑cheat kicks: Normal, Packet, or None |
| Anti‑Kick Interval | Slider | 60 | Ticks between anti‑kick actions (20–120) |
| Anti‑Kick Amount | Slider | 0.05 | Vertical drop amount when anti‑kick triggers (0.03–0.08) |
| Toggle Key | Keybind | (none) | Key to toggle the module on/off |

<div class="warning"> <strong>⚠️ Warning:</strong> Flight is easily detected by server's anti-cheat. Remember, you will get BANNED </div>

## Changelog

| Version | Description |
|---------|-------------|
| 1.0.0   | Added Flight |