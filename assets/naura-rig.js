/* naura-rig phase1 layered-assets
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

          /* hoodie pink ikon jam */
          '<g data-part="body">' +
            '<path d="M70 148h100l10 96q1 14-14 14H74q-15 0-14-14z" fill="' + PINK + '" stroke="' + NAVY + '" stroke-width="6"/>' +
            '<path d="M96 148q24 18 48 0l-6 22H102z" fill="' + PINK_SOFT + '"/>' +
            '<path d="M92 236h56l-4 18H96z" fill="' + PINK_SOFT + '" opacity=".55"/>' +
            '<circle cx="120" cy="204" r="27" fill="' + CREAM + '" stroke="' + NAVY + '" stroke-width="6"/>' +
            '<path d="M120 186v18l13 9" fill="none" stroke="' + NAVY + '" stroke-width="6" stroke-linecap="round"/>' +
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

  function mount(el) {
    var label = el.getAttribute('data-naura-label') || 'Naura, tokoh utama semua episode';
    el.innerHTML = svgMarkup(label);
    return { el: el, svg: el.querySelector('svg') };
  }

  var instances = [];
  function mountAll() {
    document.querySelectorAll('[data-naura-rig]').forEach(function (el) {
      instances.push(mount(el));
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else { mountAll(); }

  window.NauraRig = { mount: mount, instances: instances, svgMarkup: svgMarkup };
})();
