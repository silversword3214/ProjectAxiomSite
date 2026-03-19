---
layout: default
title: Aimbot
---

# Aimbot

Combat

---

## Description

The Aimbot module automatically aims at nearby entities. You can choose which body part to target, adjust smoothness, and set a manual override threshold. It supports targeting players, mobs, or both.

<div class="module-media">
    <video id="aimbotVideo" controls preload="none">
        <source src="{{ '/media/vids/modules/aimbot/aimbot-demo.mp4' | relative_url }}?v={{ site.time | date: '%s' }}" type="video/mp4">
        Your browser does not support the video tag.
    </video>
</div>

## Settings

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| Target | Mode | Both | Which entities to target: Players, Mobs, or Both |
| Range | Number (1–100) | 64 | Maximum distance to target |
| Body Part | Mode | Body | Aim at Head, Body, or Feet |
| Smooth | Number (1–100) | 25 | How smoothly to transition to target (higher = smoother) |
| Hold | Boolean | true | If true, module aims only when enabled |
| Manual Override | Number (0–10) | 2.0 | Mouse movement threshold (degrees) to temporarily disable aim |
| Toggle Key | Keybind | (none) | Key to enable/disable the module |
| Hold Key | Keybind | (none) | Key to hold while aiming (used when Hold is false) |

<div class="warning"> <strong>⚠️ Warning:</strong> Aimbot can be detected by anti‑cheat plugins. Use at your own risk. </div>

## Changelog

| Version | Description |
|---------|-------------|
| 1.0.0   | Added Aimbot |

<script>
// Pakotetaan video lataamaan aina uudestaan joka kerta, kun sivu avataan
document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('aimbotVideo');
    const source = video.querySelector('source');
    if (source) {
        // Poistetaan vanha timestamp (jos on) ja lisätään uusi
        const baseSrc = source.src.split('?')[0];
        source.src = baseSrc + '?t=' + Date.now();
        video.load(); // Pakotetaan video lataamaan uusi lähde
    }
});
</script>