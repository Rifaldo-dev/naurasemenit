/* naura-rig phase6 website-integration (phase5 interactive-gestures, phase4 expressions, phase3 idle-blink, phase2 character-rig, phase1 layered-assets)
   Naura Semenit — aset karakter berlapis untuk rig 2D.
   Setiap bagian tubuh adalah grup SVG terpisah dengan pivot sendiri:
   head, hair, pigtail kiri/kanan (+ikat kuning), torso/hoodie ikon jam,
   upper arm + forearm + hand kiri/kanan, leg kiri/kanan, facial features.
   Identitas dipertahankan: hoodie pink ikon jam, kuncir dua ikat kuning. */
(function () {
  'use strict';
  var NAVY = '#26215c', SKIN = '#ffd9a8', HAIR = '#6b4226',
      PINK = '#ff5d8f', PINK_SOFT = '#ff8fab', YELLOW = '#ffd23f',
      CREAM = '#fff7e6', BLUE = '#3a86ff', CHEEK = '#ffb3c8';

  function svgMarkup(label) {
    return '' +
    '<svg class="naura-svg" viewBox="0 0 240 300" role="img" aria-label="' + label + '">' +
      '<g data-part="root">' +

        /* kaki: pivot pinggul */
        '<g data-part="leg-left" data-pivot="97 252">' +
          '<rect x="82" y="246" width="30" height="40" rx="9" fill="' + BLUE + '" stroke="' + NAVY + '" stroke-width="6"/>' +
          '<rect x="73" y="280" width="46" height="15" rx="7.5" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="5"/>' +
        '</g>' +
        '<g data-part="leg-right" data-pivot="143 252">' +
          '<rect x="128" y="246" width="30" height="40" rx="9" fill="' + BLUE + '" stroke="' + NAVY + '" stroke-width="6"/>' +
          '<rect x="121" y="280" width="46" height="15" rx="7.5" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="5"/>' +
        '</g>' +

        /* torso: pivot pinggang; lengan & kepala anak torso agar ikut napas */
        '<g data-part="torso" data-pivot="120 254">' +

          /* hoodie pink ikon jam */
          '<g data-part="body">' +
            '<path d="M70 148h100l10 96q1 14-14 14H74q-15 0-14-14z" fill="' + PINK + '" stroke="' + NAVY + '" stroke-width="6"/>' +
            '<path d="M96 148q24 18 48 0l-6 22H102z" fill="' + PINK_SOFT + '"/>' +
            '<path d="M92 236h56l-4 18H96z" fill="' + PINK_SOFT + '" opacity=".55"/>' +
            '<circle cx="120" cy="204" r="27" fill="' + CREAM + '" stroke="' + NAVY + '" stroke-width="6"/>' +
            '<path d="M120 186v18l13 9" fill="none" stroke="' + NAVY + '" stroke-width="6" stroke-linecap="round"/>' +
          '</g>' +

          /* lengan kiri: bahu -> siku -> tangan */
          '<g data-part="arm-left" data-pivot="74 164" transform="rotate(17 74 164)">' +
            '<rect x="59" y="156" width="30" height="56" rx="15" fill="' + PINK + '" stroke="' + NAVY + '" stroke-width="6"/>' +
            '<g data-part="forearm-left" data-pivot="74 208" transform="rotate(6 74 208)">' +
              '<rect x="61" y="202" width="26" height="40" rx="13" fill="' + PINK + '" stroke="' + NAVY + '" stroke-width="6"/>' +
              '<rect x="61" y="228" width="26" height="12" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="5"/>' +
              '<g data-part="hand-left" data-pivot="74 244">' +
                '<circle cx="74" cy="252" r="13" fill="' + SKIN + '" stroke="' + NAVY + '" stroke-width="6"/>' +
              '</g>' +
            '</g>' +
          '</g>' +

          /* lengan kanan: bahu -> siku -> tangan */
          '<g data-part="arm-right" data-pivot="166 164" transform="rotate(-17 166 164)">' +
            '<rect x="151" y="156" width="30" height="56" rx="15" fill="' + PINK + '" stroke="' + NAVY + '" stroke-width="6"/>' +
            '<g data-part="forearm-right" data-pivot="166 208" transform="rotate(-6 166 208)">' +
              '<rect x="153" y="202" width="26" height="40" rx="13" fill="' + PINK + '" stroke="' + NAVY + '" stroke-width="6"/>' +
              '<rect x="153" y="228" width="26" height="12" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="5"/>' +
              '<g data-part="hand-right" data-pivot="166 244">' +
                '<circle cx="166" cy="252" r="13" fill="' + SKIN + '" stroke="' + NAVY + '" stroke-width="6"/>' +
              '</g>' +
            '</g>' +
          '</g>' +

          /* kepala: pivot leher; kuncir & wajah anak kepala */
          '<g data-part="head" data-pivot="120 148">' +
            '<g data-part="pigtail-left" data-pivot="70 54">' +
              '<circle cx="41" cy="76" r="33" fill="' + HAIR + '" stroke="' + NAVY + '" stroke-width="6"/>' +
              '<path d="M24 58q14-12 30-6M20 82q16 10 34 4" fill="none" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/>' +
            '</g>' +
            '<g data-part="pigtail-right" data-pivot="170 54">' +
              '<circle cx="199" cy="76" r="33" fill="' + HAIR + '" stroke="' + NAVY + '" stroke-width="6"/>' +
              '<path d="M186 52q16-6 30 6M186 86q18 6 34-4" fill="none" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/>' +
            '</g>' +
            '<rect x="62" y="34" width="116" height="110" rx="27" fill="' + SKIN + '" stroke="' + NAVY + '" stroke-width="6"/>' +
            '<g data-part="hair">' +
              '<path d="M62 80q4-46 58-46t58 46q-16-21-30-9-12-17-28-17t-28 17q-14-12-30 9z" fill="' + HAIR + '"/>' +
            '</g>' +
            '<circle cx="70" cy="54" r="11" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="5"/>' +
            '<circle cx="170" cy="54" r="11" fill="' + YELLOW + '" stroke="' + NAVY + '" stroke-width="5"/>' +

            /* fitur wajah terpisah untuk ekspresi */
            '<g data-part="face">' +
              '<path data-part="brow-left" d="M85 83q13-7 26-2" fill="none" stroke="' + NAVY + '" stroke-width="5.5" stroke-linecap="round"/>' +
              '<path data-part="brow-right" d="M129 81q13-5 26 2" fill="none" stroke="' + NAVY + '" stroke-width="5.5" stroke-linecap="round"/>' +
              '<g data-part="eye-left" data-pivot="98 98">' +
                '<ellipse cx="98" cy="98" rx="10.5" ry="12" fill="#fff" stroke="' + NAVY + '" stroke-width="4.5"/>' +
                '<g data-part="pupil-left"><circle cx="98" cy="99" r="5.6" fill="' + NAVY + '"/><circle cx="100.2" cy="96.4" r="2" fill="#fff"/></g>' +
              '</g>' +
              '<g data-part="eye-right" data-pivot="142 98">' +
                '<ellipse cx="142" cy="98" rx="10.5" ry="12" fill="#fff" stroke="' + NAVY + '" stroke-width="4.5"/>' +
                '<g data-part="pupil-right"><circle cx="142" cy="99" r="5.6" fill="' + NAVY + '"/><circle cx="144.2" cy="96.4" r="2" fill="#fff"/></g>' +
              '</g>' +
              '<path d="M120 104q4 5 0 9" fill="none" stroke="#d99a5b" stroke-width="4" stroke-linecap="round"/>' +
              '<ellipse data-part="cheek-left" cx="81" cy="116" rx="11" ry="7" fill="' + CHEEK + '"/>' +
              '<ellipse data-part="cheek-right" cx="159" cy="116" rx="11" ry="7" fill="' + CHEEK + '"/>' +
              '<path data-part="mouth" d="M104 116 Q120 130 136 116" fill="none" stroke="' + NAVY + '" stroke-width="6" stroke-linecap="round"/>' +
              '<ellipse data-part="mouth-o" cx="120" cy="121" rx="8" ry="10" fill="#8c3b54" stroke="' + NAVY + '" stroke-width="4.5" opacity="0"/>' +
            '</g>' +
          '</g>' +
        '</g>' +
      '</g>' +
    '</svg>';
  }

  /* ── Rig: hierarki transformasi + pivot sendi ─────────────────────
     torso(pinggang) ├ arm-left(bahu) └ forearm-left(siku) └ hand-left
                     ├ arm-right(bahu) └ forearm-right(siku) └ hand-right
                     └ head(leher) ├ pigtail-left/right(pangkal ikat)
                                   └ face (mata/alis/mulut/pipi)
     leg-left/right(pinggul) anak root. Rotasi selalu mengelilingi pivot
     sendinya, jadi gerakan satu bagian tidak merusak posisi bagian lain. */
  var PIVOT = {
    torso: [120, 254], head: [120, 148],
    'pigtail-left': [70, 54], 'pigtail-right': [170, 54],
    'arm-left': [74, 164], 'forearm-left': [74, 208], 'hand-left': [74, 244],
    'arm-right': [166, 164], 'forearm-right': [166, 208], 'hand-right': [166, 244],
    'leg-left': [97, 252], 'leg-right': [143, 252],
    'eye-left': [98, 98], 'eye-right': [142, 98]
  };
  var REST = {
    torsoTilt: 0, breath: 0, headTilt: 0, headX: 0, headY: 0,
    pigtailLeft: 0, pigtailRight: 0,
    armLeft: 17, forearmLeft: 6, handLeft: 0,
    armRight: -17, forearmRight: -6, handRight: 0,
    legLeft: 0, legRight: 0,
    eyeOpen: 1, eyeWide: 1, pupilX: 0, pupilY: 0,
    browLeftY: 0, browRightY: 0, browLeftTilt: 0, browRightTilt: 0,
    cheek: 0.85, mouthO: 0,
    mouth: { x1: 104, y1: 116, cx: 120, cy: 130, x2: 136, y2: 116 }
  };
  function rot(part, deg) {
    var p = PIVOT[part];
    return 'rotate(' + deg.toFixed(2) + ' ' + p[0] + ' ' + p[1] + ')';
  }
  function scaleAbout(cx, cy, sx, sy) {
    return 'translate(' + cx + ' ' + cy + ') scale(' + sx.toFixed(3) + ' ' + sy.toFixed(3) +
           ') translate(' + (-cx) + ' ' + (-cy) + ')';
  }

  /* ── Ekspresi: offset fitur wajah (mata/alis/mulut/pipi/pupil).
       Transisi dihaluskan mesin animasi; identitas wajah tetap sama. ── */
  var EXPRESSIONS = {
    neutral: {},
    happy: {
      browLeftY: -2.5, browRightY: -2.5, eyeWide: 0.94, pupilY: -0.5, cheek: 1,
      mouth: { x1: 99, y1: 113, cx: 120, cy: 138, x2: 141, y2: 113 }
    },
    surprised: {
      browLeftY: -6, browRightY: -6, eyeWide: 1.24, pupilY: -1, cheek: 0.45, mouthO: 0.95,
      mouth: { x1: 112, y1: 120, cx: 120, cy: 124, x2: 128, y2: 120 }
    },
    sad: {
      browLeftY: -1, browRightY: -1, browLeftTilt: -15, browRightTilt: 15,
      eyeWide: 0.9, pupilY: 1.6, cheek: 0.3, headY: 2.5,
      mouth: { x1: 105, y1: 124, cx: 120, cy: 109, x2: 135, y2: 124 }
    },
    curious: {
      browLeftY: -5.5, browRightY: 1, browRightTilt: 6, eyeWide: 1.06,
      pupilX: 2.3, pupilY: -0.4, cheek: 0.8, headTilt: 3,
      mouth: { x1: 107, y1: 119, cx: 124, cy: 127, x2: 139, y2: 113 }
    },
    scared: {
      browLeftY: -5, browRightY: -5, browLeftTilt: -13, browRightTilt: 13,
      eyeWide: 1.2, pupilY: -1.2, cheek: 0.2, mouthO: 0.55, headY: -1.5,
      armLeft: 9, armRight: -9, forearmLeft: 16, forearmRight: -16,
      mouth: { x1: 110, y1: 122, cx: 120, cy: 117, x2: 130, y2: 122 }
    },
    thinking: {
      browLeftY: 2, browLeftTilt: 9, browRightY: -3.5, eyeWide: 0.95,
      pupilX: -2.5, pupilY: -1.7, cheek: 0.65, headTilt: -2.5,
      mouth: { x1: 109, y1: 121, cx: 122, cy: 119, x2: 135, y2: 117 }
    }
  };

  function createController(el) {
    var parts = {};
    el.querySelectorAll('[data-part]').forEach(function (n) {
      parts[n.getAttribute('data-part')] = n;
    });
    var pose = JSON.parse(JSON.stringify(REST));

    function apply() {
      var b = pose.breath; /* napas: dada/bahu mengembang halus dari pinggang */
      parts.torso.setAttribute('transform',
        rot('torso', pose.torsoTilt) + ' ' +
        scaleAbout(120, 254, 1 + b * 0.012, 1 + b * 0.02));
      parts.head.setAttribute('transform',
        'translate(' + pose.headX.toFixed(2) + ' ' + pose.headY.toFixed(2) + ') ' +
        rot('head', pose.headTilt));
      parts['pigtail-left'].setAttribute('transform', rot('pigtail-left', pose.pigtailLeft));
      parts['pigtail-right'].setAttribute('transform', rot('pigtail-right', pose.pigtailRight));
      parts['arm-left'].setAttribute('transform', rot('arm-left', pose.armLeft));
      parts['forearm-left'].setAttribute('transform', rot('forearm-left', pose.forearmLeft));
      parts['hand-left'].setAttribute('transform', rot('hand-left', pose.handLeft));
      parts['arm-right'].setAttribute('transform', rot('arm-right', pose.armRight));
      parts['forearm-right'].setAttribute('transform', rot('forearm-right', pose.forearmRight));
      parts['hand-right'].setAttribute('transform', rot('hand-right', pose.handRight));
      parts['leg-left'].setAttribute('transform', rot('leg-left', pose.legLeft));
      parts['leg-right'].setAttribute('transform', rot('leg-right', pose.legRight));
      var eyeSy = Math.max(0.06, pose.eyeOpen * pose.eyeWide);
      parts['eye-left'].setAttribute('transform', scaleAbout(98, 98, pose.eyeWide, eyeSy));
      parts['eye-right'].setAttribute('transform', scaleAbout(142, 98, pose.eyeWide, eyeSy));
      var pup = 'translate(' + pose.pupilX.toFixed(2) + ' ' + pose.pupilY.toFixed(2) + ')';
      parts['pupil-left'].setAttribute('transform', pup);
      parts['pupil-right'].setAttribute('transform', pup);
      parts['brow-left'].setAttribute('transform',
        'translate(0 ' + pose.browLeftY.toFixed(2) + ') rotate(' + pose.browLeftTilt.toFixed(2) + ' 98 82)');
      parts['brow-right'].setAttribute('transform',
        'translate(0 ' + pose.browRightY.toFixed(2) + ') rotate(' + pose.browRightTilt.toFixed(2) + ' 142 82)');
      parts['cheek-left'].setAttribute('opacity', pose.cheek.toFixed(2));
      parts['cheek-right'].setAttribute('opacity', pose.cheek.toFixed(2));
      var m = pose.mouth;
      parts.mouth.setAttribute('d',
        'M' + m.x1.toFixed(1) + ' ' + m.y1.toFixed(1) +
        ' Q' + m.cx.toFixed(1) + ' ' + m.cy.toFixed(1) +
        ' ' + m.x2.toFixed(1) + ' ' + m.y2.toFixed(1));
      parts.mouth.setAttribute('opacity', (1 - Math.min(1, pose.mouthO * 1.6)).toFixed(2));
      parts['mouth-o'].setAttribute('opacity', Math.min(1, pose.mouthO).toFixed(2));
      parts['mouth-o'].setAttribute('transform',
        scaleAbout(120, 121, 0.4 + pose.mouthO * 0.6, 0.4 + pose.mouthO * 0.6));
    }
    function setPose(partial) {
      Object.keys(partial || {}).forEach(function (k) {
        if (k === 'mouth') { Object.assign(pose.mouth, partial.mouth); }
        else { pose[k] = partial[k]; }
      });
      apply();
      return pose;
    }

    /* ── Mesin animasi: pose target = REST + ekspresi + idle + gestur,
       lalu dihaluskan (damping) agar transisi tidak patah. ── */
    var NUMERIC = ['torsoTilt', 'breath', 'headTilt', 'headX', 'headY',
      'armLeft', 'forearmLeft', 'handLeft', 'armRight', 'forearmRight', 'handRight',
      'legLeft', 'legRight', 'eyeWide', 'pupilX', 'pupilY',
      'browLeftY', 'browRightY', 'browLeftTilt', 'browRightTilt', 'cheek', 'mouthO'];
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var state = {
      running: false, raf: 0, last: 0, t: Math.random() * 20,
      expression: {}, gesture: null, manual: false,
      pigL: { x: 0, v: 0 }, pigR: { x: 0, v: 0 },
      blinkAt: 0, blinkStart: -1, blinksLeft: 0,
      pupilTarget: { x: 0, y: 0 }, pupilAt: 0, visible: true
    };
    function scheduleBlink(now) {
      state.blinkAt = now + 1800 + Math.random() * 3400; /* interval acak */
      state.blinksLeft = Math.random() < 0.22 ? 2 : 1;    /* kadang kedip ganda */
    }
    function blinkValue(now) {
      if (state.blinkStart < 0 && now >= state.blinkAt) state.blinkStart = now;
      if (state.blinkStart < 0) return 1;
      var p = (now - state.blinkStart) / 230;
      if (p >= 1) {
        state.blinkStart = -1;
        if (--state.blinksLeft > 0) { state.blinkAt = now + 160; }
        else { scheduleBlink(now); }
        return 1;
      }
      return 1 - Math.sin(p * Math.PI) * 0.94; /* tutup-buka halus */
    }
    function idleOffsets(t) {
      var breathPhase = (Math.sin(t * (Math.PI * 2 / 3.6)) + 1) / 2;
      return {
        breath: breathPhase,
        torsoTilt: Math.sin(t * 0.42 + 0.7) * 0.7,
        headTilt: Math.sin(t * 0.37) * 2.1 + Math.sin(t * 0.93 + 1.3) * 0.8,
        headY: -breathPhase * 1.4,
        headX: Math.sin(t * 0.29 + 2.1) * 1.1,
        armLeft: Math.sin(t * 0.85) * 2.4,
        armRight: Math.sin(t * 0.85 + 0.9) * 2.4,   /* fase beda: tidak simetris */
        forearmLeft: Math.sin(t * 0.85 + 0.5) * 2,
        forearmRight: Math.sin(t * 0.85 + 1.4) * 2
      };
    }
    function frame(now) {
      if (!state.running) return;
      state.raf = requestAnimationFrame(frame);
      if (!state.visible || document.hidden) { state.last = now; return; }
      var dt = Math.min(0.05, (now - state.last) / 1000 || 0.016);
      state.last = now;
      state.t += dt;
      var t = state.t;
      if (now >= state.pupilAt) { /* mata melirik kecil, tidak mekanis */
        state.pupilTarget = { x: (Math.random() * 2 - 1) * 2.4, y: (Math.random() * 2 - 1) * 1.2 };
        state.pupilAt = now + 1600 + Math.random() * 2600;
      }
      var target = JSON.parse(JSON.stringify(REST));
      var idle = idleOffsets(t);
      Object.keys(idle).forEach(function (k) {
        target[k] = k === 'breath' ? idle[k] : target[k] + idle[k];
      });
      target.pupilX += state.pupilTarget.x;
      target.pupilY += state.pupilTarget.y;
      [state.expression, state.gesture ? state.gesture.offsets(t, now) : null]
        .forEach(function (src) {
          if (!src) return;
          Object.keys(src).forEach(function (k) {
            if (k === 'mouth') { Object.assign(target.mouth, src.mouth); }
            else if (k === 'breath' || k === 'eyeWide' || k === 'cheek' || k === 'mouthO') { target[k] = src[k]; }
            else { target[k] += src[k]; }
          });
        });
      /* damping per parameter: kepala/lengan menyusul dengan kecepatan beda */
      NUMERIC.forEach(function (k) {
        var speed = (k.indexOf('arm') === 0 || k.indexOf('forearm') === 0) ? 7
          : (k === 'breath' ? 10 : 5.5);
        pose[k] += (target[k] - pose[k]) * Math.min(1, dt * speed);
      });
      Object.keys(target.mouth).forEach(function (k) {
        pose.mouth[k] += (target.mouth[k] - pose.mouth[k]) * Math.min(1, dt * 9);
      });
      /* secondary motion kuncir: spring mengikuti kepala dengan lag */
      [['pigL', 'pigtailLeft', 1], ['pigR', 'pigtailRight', -1]].forEach(function (cfg) {
        var s = state[cfg[0]];
        var goal = -pose.headTilt * 1.7 * cfg[2] + Math.sin(t * 1.7 + cfg[2]) * 1.6;
        s.v += ((goal - s.x) * 42 - s.v * 7.5) * dt;  /* follow-through */
        s.x += s.v * dt;
        pose[cfg[1]] = s.x;
      });
      pose.eyeOpen = blinkValue(now);
      apply();
    }
    function start() {
      if (reduced || state.running) return;
      state.running = true;
      state.last = performance.now();
      scheduleBlink(state.last);
      state.raf = requestAnimationFrame(frame);
    }
    function stop() {
      state.running = false;
      cancelAnimationFrame(state.raf);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        state.visible = entries[0].isIntersecting;
      }, { threshold: 0.05 }).observe(el);
    }
    /* state machine ekspresi: satu ekspresi aktif, tidak bertabrakan */
    var expressionTimer = 0;
    function setExpression(name, holdMs) {
      if (!EXPRESSIONS.hasOwnProperty(name)) name = 'neutral';
      state.expression = EXPRESSIONS[name];
      state.expressionName = name;
      el.setAttribute('data-expression', name);
      clearTimeout(expressionTimer);
      if (holdMs) {
        expressionTimer = setTimeout(function () { setExpression('neutral'); }, holdMs);
      }
      if (reduced) { /* tanpa animasi: terapkan ekspresi seketika */
        var target = JSON.parse(JSON.stringify(REST));
        Object.keys(state.expression).forEach(function (k) {
          if (k === 'mouth') Object.assign(target.mouth, state.expression.mouth);
          else if (['eyeWide', 'cheek', 'mouthO'].indexOf(k) >= 0) target[k] = state.expression[k];
          else target[k] += state.expression[k];
        });
        Object.assign(pose, target); apply();
      }
      return name;
    }
    /* ── Gestur interaktif: timeline keyframe dengan anticipation,
       follow-through, dan timing berbeda tiap bagian tubuh. ── */
    function smooth(a, b, x) {
      var p = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return p * p * (3 - 2 * p);
    }
    function track(p, keys) { /* interpolasi keyframe [waktu, nilai] */
      for (var i = 1; i < keys.length; i++) {
        if (p <= keys[i][0]) {
          var a = keys[i - 1], b = keys[i];
          return a[1] + (b[1] - a[1]) * smooth(a[0], b[0], p);
        }
      }
      return keys[keys.length - 1][1];
    }
    var GESTURES = {
      wave: { duration: 2500, expression: 'happy', offsets: function (p) {
        var raised = track(p, [[0, 0], [0.14, 14], [0.34, -124], [0.82, -124], [1, 0]]);
        var waving = smooth(0.34, 0.45, p) * (1 - smooth(0.78, 0.9, p));
        return {
          armRight: raised,
          forearmRight: track(p, [[0, 0], [0.14, 8], [0.34, -18], [0.82, -18], [1, 0]]) +
            Math.sin(p * Math.PI * 7) * 26 * waving,
          handRight: Math.sin(p * Math.PI * 7 - 0.7) * 20 * waving, /* tangan menyusul */
          headTilt: track(p, [[0, 0], [0.3, -5], [0.8, -5], [1, 0]]),
          armLeft: track(p, [[0, 0], [0.3, 7], [1, 0]])
        };
      } },
      happy: { duration: 1700, expression: 'happy', offsets: function (p) {
        var up = track(p, [[0, 0], [0.16, -12], [0.38, 118], [0.8, 118], [1, 0]]);
        var hop = Math.abs(Math.sin(p * Math.PI * 3)) * smooth(0.3, 0.45, p) * (1 - smooth(0.8, 1, p));
        return {
          armLeft: up, armRight: -up,
          forearmLeft: Math.sin(p * Math.PI * 6) * 16 * smooth(0.35, 0.5, p),
          forearmRight: Math.sin(p * Math.PI * 6 + 1.1) * -16 * smooth(0.35, 0.5, p),
          headY: -hop * 7, torsoTilt: Math.sin(p * Math.PI * 3) * 2.4,
          legLeft: hop * 4, legRight: -hop * 4
        };
      } },
      thinking: { duration: 2800, expression: 'thinking', offsets: function (p) {
        return {
          headTilt: track(p, [[0, 0], [0.25, -7], [0.82, -7], [1, 0]]),
          headX: track(p, [[0, 0], [0.25, 3], [0.82, 3], [1, 0]]),
          armRight: track(p, [[0, 0], [0.3, -8], [0.82, -8], [1, 0]]),
          forearmRight: track(p, [[0, 0], [0.18, -10], [0.42, 162], [0.82, 162], [1, 0]]),
          handRight: track(p, [[0, 0], [0.42, -24], [0.82, -24], [1, 0]]),
          armLeft: track(p, [[0, 0], [0.3, -14], [0.82, -14], [1, 0]]),
          forearmLeft: track(p, [[0, 0], [0.3, -38], [0.82, -38], [1, 0]])
        };
      } },
      react: { duration: 1100, expression: 'surprised', offsets: function (p) {
        var flinch = track(p, [[0, 0], [0.18, 1], [0.55, 0.55], [1, 0]]);
        return {
          headY: -flinch * 5, headTilt: flinch * 4,
          armLeft: flinch * 42, armRight: -flinch * 42,
          forearmLeft: flinch * 30, forearmRight: -flinch * 30,
          torsoTilt: -flinch * 2
        };
      } }
    };
    var gestureTimer = 0;
    function playGesture(name) {
      var g = GESTURES[name];
      if (!g) return Promise.resolve(false);
      setExpression(g.expression);
      if (reduced) {
        return new Promise(function (resolve) {
          setTimeout(function () { setExpression('neutral'); resolve(true); }, 900);
        });
      }
      var started = performance.now();
      state.gesture = {
        name: name,
        offsets: function (t, now) {
          var p = (now - started) / g.duration;
          if (p >= 1) return {};
          return g.offsets(p);
        }
      };
      el.setAttribute('data-gesture', name);
      clearTimeout(gestureTimer);
      return new Promise(function (resolve) {
        gestureTimer = setTimeout(function () {
          state.gesture = null;
          el.removeAttribute('data-gesture');
          setExpression('neutral');
          resolve(true);
        }, g.duration + 60);
      });
    }
    /* klik Naura: gestur bergiliran */
    var clickCycle = ['wave', 'happy', 'thinking', 'react'], clickIdx = 0;
    el.addEventListener('click', function () {
      playGesture(clickCycle[clickIdx++ % clickCycle.length]);
    });
    apply();
    start();
    return {
      el: el, svg: el.querySelector('svg'), parts: parts, pose: pose,
      setPose: setPose, apply: apply, start: start, stop: stop,
      setExpression: setExpression, playGesture: playGesture,
      getExpression: function () { return state.expressionName || 'neutral'; },
      _state: state, reducedMotion: reduced
    };
  }

  function mount(el) {
    var label = el.getAttribute('data-naura-label') || 'Naura, tokoh utama semua episode';
    el.innerHTML = svgMarkup(label);
    return createController(el);
  }

  var instances = [];
  function byName(name) {
    return instances.filter(function (c) {
      return c.el.getAttribute('data-naura-rig') === name;
    })[0];
  }
  /* Integrasi website: Naura menyapa, bereaksi pada tombol & section. */
  function integrate() {
    var hero = byName('hero'), profile = byName('profile');
    instances.forEach(function (c) {
      c.el.setAttribute('tabindex', '0');
      c.el.setAttribute('role', 'button');
      c.el.setAttribute('aria-label', 'Naura — klik atau tekan Enter untuk menyapa');
      c.el.setAttribute('title', 'Klik Naura!');
      c.el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.el.click(); }
      });
    });
    if (hero && !hero.reducedMotion) {
      setTimeout(function () { hero.playGesture('wave'); }, 700); /* menyapa */
      document.querySelectorAll('.hero-cta .btn-pink').forEach(function (btn) {
        btn.addEventListener('mouseenter', function () { hero.setExpression('happy'); });
        btn.addEventListener('mouseleave', function () { hero.setExpression('neutral'); });
        btn.addEventListener('focus', function () { hero.setExpression('happy'); });
        btn.addEventListener('blur', function () { hero.setExpression('neutral'); });
      });
      document.querySelectorAll('.hero-cta .btn-paper').forEach(function (btn) {
        btn.addEventListener('mouseenter', function () { hero.setExpression('curious'); });
        btn.addEventListener('mouseleave', function () { hero.setExpression('neutral'); });
      });
    }
    if (profile && 'IntersectionObserver' in window) {
      var greeted = false;
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !greeted) {
          greeted = true;
          profile.playGesture('happy'); /* profil menyambut saat terlihat */
        }
      }, { threshold: 0.35 }).observe(profile.el);
    }
    /* ganti filter blog: Naura profil ikut penasaran/memikirkan */
    document.querySelectorAll('[data-filter]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        if (profile) profile.setExpression(
          chip.getAttribute('data-filter') === 'Horor' ? 'scared' : 'curious', 2200);
      });
    });
  }
  function mountAll() {
    document.querySelectorAll('[data-naura-rig]').forEach(function (el) {
      instances.push(mount(el));
    });
    integrate();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else { mountAll(); }

  window.NauraRig = {
    mount: mount, instances: instances, svgMarkup: svgMarkup,
    expressions: Object.keys(EXPRESSIONS)
  };
})();
