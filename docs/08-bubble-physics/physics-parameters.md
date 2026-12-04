# Physics parameters

Positions and radii use CSS pixels; velocities use CSS px/s. Spring and damping values are rate coefficients in the fixed-step integrator. Masses are relative.

| Setting | Value | Purpose |
| --- | --- | --- |
| Simulation step and frame budget | 1/120 s, at most 8 steps and 1/15 s accepted per frame | Stable integration and bounded catch-up after stalls |
| Category and Profile mass | 1 and 3 | The larger Profile is heavier and remains fully dynamic |
| Category and Profile anchor gain | 25 and 32 s⁻² | Smooth return with stronger central attraction |
| Free damping | 6.2 s⁻¹ | Dissipate inertia and reduce oscillation |
| Float target | 6 px category, 3.5 px Profile, 70% vertical scale | Subtle motion around the original composition |
| Float phase and angular frequency | Index × 2.39996 rad, 0.59 + index × 0.036 rad/s | Separate phases and slightly different trajectories |
| Pointer spring and damping | 180 s⁻² and 20 s⁻¹ | Close pointer following with a damped offset-preserving drag |
| Free and held speed limits | 520 and 820 CSS px/s | Constrain release and repeated input |
| Contacts | 5 px gap, 8 solver sweeps, restitution 0.59 above 35 CSS px/s approach | Preserve ink separation and suppress low-speed jitter |
| Wall restitution and margins | 0.24, 10 px sides and bottom, 58 px top | Keep bubbles inside the scene and reserve room for the motion control |
| Drag threshold and release blend | 7 CSS px, 60% body velocity and 40% recent pointer velocity | Distinguish clicks from drags and carry controlled inertia |

The implementation uses the owner's suggested relative tuning as a starting point. The float amplitudes and damping keep movement restrained while all bodies remain mobile.
