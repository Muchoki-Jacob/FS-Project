# TASK FOR CLAUDE CODE: build the Film Sunset walk-in

DISCARD EVERYTHING YOU PREVIOUSLY BUILT FOR THE TOUR AND START FRESH.

Read CLAUDE.md first and follow it: wording and data only in src/content, scroll and animation logic only in src/animations, 3D only in src/scene. Do not ask me any questions. Make sensible choices and list them at the end.

The pictures are already in public/tour/ (do not move, edit, redraw or recolor them). Only these files are used:
- 01-gate-cutout.webp (open gate with the doorway cut out as TRANSPARENT pixels)
- 02-tents-dusk.jpg (tents garden at sunset with a glowing arch on the right)
- public/tour/prototype-reference.html is the approved, working prototype. Read it first and reproduce its logic exactly in React and TypeScript.
Ignore 01-gate.jpg and 03-tunnel.jpg (not used yet). Delete any other old tour picture in public/ (ring toss, jenga, games, tents, tunnel_entrance, n_*.jpg, gate.jpg, etc).

## STEP 1: DELETE THE OLD TOUR COMPLETELY
Delete everything built earlier for the tour after the "Walk In" button: 3D garden walk, cartoon or code-built scenes, sliding or multi-picture tours, dolly/turn camera code, sway or shake code, cross-fade code, and every state, scroll code, component, content entry, asset and import that only served them. Search src/scene, src/animations, src/content, src/components and public/. KEEP exactly as they are: the landing page, the closed moon-gate, the headline "The magic is already inside.", the "Karibu ndani" door-opening, the garden-open picture, and the "Walk In" button. After deleting, the site must still build and work up to the "Walk In" click.

## STEP 2: BUILD THE ONE-TAKE WALK-IN
It is ONE continuous take, like one video, not a transition between pictures. After the "Walk In" click, the visitor walks THROUGH the open doorway of the gate into the garden. The sun starts to set the moment the movement starts. The gate wall and doors slide out of the frame as the visitor walks through. They keep walking toward the glowing arch while the sun finishes setting. At the arch it is dusk. No cross-fade, no picture switching.

PLAYBACK
- Plays by itself in 6 seconds after "Walk In". One named constant in src/content: WALK_IN_SECONDS = 6.
- One progress value p (0 to 1) drives everything. Smooth p toward its target (lerp 0.12 when scrolling, 1.0 when auto-playing). Auto-play by elapsed time with requestAnimationFrame. Scrolling or dragging backward plays it in reverse.

SMOOTHNESS (no bouncing)
No sway, shake, rotation, springs, overshoot, jitter, bounce or blur. Move pictures only with transform (translate3d and scale), will-change: transform. Everything monotonic and driven by p.

LAYERS (full screen, overflow hidden, object-fit cover, transform-origin center)
- Bottom: 02-tents-dusk.jpg. Top: 01-gate-cutout.webp. Over both: warm overlay, dusk overlay, vignette (pointer-events none).

FORMULAS (W,H = stage px). seg(x,a,b)=clamp((x-a)/(b-a),0,1). smooth(x)=x*x*(3-2x). q=smooth(p).
1. GATE: gq=seg(q,0,0.5). G=exp(ln(5.4)*gq). transform: scale(G). display none when gq>=1.
2. GARDEN: St=0.85+1.05*q^0.8. open=smooth(gq). tx=0.2*W*(1-open). after=max(St-1,0)*smooth(seg(q,0.3,0.7)). tx=tx-0.36*W*after. ty=-0.08*H*after. transform: translate3d(tx,ty,0) scale(St).
3. LIGHT: k=smooth(p).
   - Garden filter: brightness(1.3-0.5*k) saturate(1.15-0.1*k).
   - Gate filter: brightness(1-0.12*gq) saturate(1+0.1*gq).
   - Warm overlay (soft-light, linear-gradient(rgba(255,190,100,.45), rgba(255,140,70,.3))): opacity (1-k)*0.9.
   - Dusk overlay (soft-light, linear-gradient(rgba(150,70,130,.55), rgba(255,140,90,.35))): opacity k*0.9.
   - Vignette: radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.5) 100%).
4. When p>0.96 fade up "Karibu ndani" and a "Continue" button. Continue calls an exported empty function onWalkInComplete in src/animations. Do not build the next step.

If these numbers differ from prototype-reference.html, the prototype wins.

## CHECK BEFORE FINISHING
1. npm run dev, click "Walk In": 6 seconds, no pause or bounce, walks into the doorway, wall and doors slide past, continues to the arch, golden light turns to dusk, stops, "Karibu ndani" and "Continue" appear.
2. Scrub backward: smooth reverse.
3. npm run build: fix all TypeScript and lint errors.
4. Final message: files deleted and changed, 8 lines or fewer.
