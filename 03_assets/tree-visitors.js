(function (root) {
  'use strict';
  let serial = 0;

  function render(count, golden) {
    count = Number(count);
    count = Number.isFinite(count) ? Math.max(0, Math.min(3, Math.trunc(count))) : 0;
    golden = Boolean(golden);
    if (count === 0) return '<g data-tree-visitors="0" aria-hidden="true"></g>';

    // Random render scope plus a counter: safe in simultaneous SVGs and without crypto.
    let entropy;
    const crypto = root.crypto || (typeof globalThis !== 'undefined' && globalThis.crypto);
    if (crypto && typeof crypto.getRandomValues === 'function') {
      entropy = Array.from(crypto.getRandomValues(new Uint32Array(2)), n => n.toString(36)).join('-');
    } else {
      entropy = Math.random().toString(36).slice(2) + '-' + Math.random().toString(36).slice(2);
    }
    const prefix = 'tv-' + (++serial) + '-' + entropy;
    let local = 0;
    const definitions = [];
    const gradient = (name, light, middle, shade) => {
      const id = prefix + '-' + (++local) + '-' + name;
      definitions.push(`<linearGradient id="${id}" x1="17%" y1="0%" x2="80%" y2="100%"><stop offset="0" stop-color="${light}"/><stop offset=".48" stop-color="${middle}"/><stop offset="1" stop-color="${shade}"/></linearGradient>`);
      return `url(#${id})`;
    };
    const shadowId = prefix + '-' + (++local) + '-contact';
    definitions.push(`<radialGradient id="${shadowId}"><stop offset="0" stop-color="${golden ? '#736447' : '#506756'}" stop-opacity=".20"/><stop offset=".56" stop-color="${golden ? '#736447' : '#506756'}" stop-opacity=".10"/><stop offset="1" stop-color="${golden ? '#736447' : '#506756'}" stop-opacity="0"/></radialGradient>`);
    const shadow = `url(#${shadowId})`;
    const bird = gradient('bird', golden ? '#b5c4a5' : '#b0c6b1', '#789b90', '#50796f');
    const birdWing = gradient('wing', golden ? '#91ad92' : '#91afa0', '#64887a', '#466f63');
    const cream = gradient('cream', golden ? '#fff1d5' : '#f6f1df', '#e6e2cb', '#c8cbb9');
    let animals = `<g data-animal="bird">
      <ellipse cx="423" cy="429.2" rx="18.2" ry="4.2" fill="${shadow}"/>
      <g data-visitor-body="bird">
        <path d="M430 416Q437 415 439 419L433 424Z" fill="#537569"/>
        <path d="M418 423.5L417.5 428M426 423.6L426.6 428M415.7 428L420.2 428.1M424.7 428.1L429 428.2" fill="none" stroke="#7c7353" stroke-width="1.15" stroke-linecap="round"/>
        <path d="M410 412C409.2 404.5 414.5 399 421 399.4C428.4 399.7 433.6 405.2 433.8 413.3C434.6 420.3 430.1 425 423 425.3C415.4 425.7 410 421.1 410 412Z" fill="${bird}"/>
        <path d="M410.6 413.2C412.8 410.7 416.7 410.7 419.9 413.4C423.2 416.4 424.1 421.5 422.1 424.6C415.6 424.5 411.6 420.8 410.6 413.2Z" fill="${cream}"/>
        <path d="M422 410.4C426.8 409.5 431.6 413.3 431.2 418.4C430.4 421.1 426.7 422.2 423.7 420.3C421.5 418.8 420.8 414.4 422 410.4Z" fill="${birdWing}"/>
        <path d="M423.5 412.2Q427.2 411.8 429.2 415.2" fill="none" stroke="#c4d2b4" stroke-width=".8" stroke-linecap="round" opacity=".48"/>
        <path d="M410.8 407.5L405.5 409.5L411.3 411Z" fill="#b89762"/>
        <path d="M407 409.4L411 409.4" fill="none" stroke="#e1c08c" stroke-width=".6"/>
        <circle cx="415.5" cy="407.5" r="1.05" fill="#2e3b33"/>
        <circle cx="415.2" cy="407.2" r=".28" fill="#f2f0db"/>
        <path d="M415.6 401.9Q418.4 400.5 421.2 401.3" fill="none" stroke="#d1dac0" stroke-width=".9" stroke-linecap="round" opacity=".55"/>
      </g>
    </g>`;

    if (count >= 2) {
      const fur = gradient('rabbit', golden ? '#fff3dc' : '#f5f2e8', '#dedfd5', '#b6c3b8');
      const back = gradient('rabbit-leg', golden ? '#e8ddc5' : '#e2e4d9', '#ccd3c5', '#a6b5a7');
      const ear = gradient('ear', golden ? '#dfbdaa' : '#d6bab1', '#d0b8ae', '#bdaaa1');
      animals += `<g data-animal="rabbit">
        <ellipse cx="168" cy="438.4" rx="24" ry="5" fill="${shadow}"/>
        <g data-visitor-body="rabbit">
          <path d="M174 414C175.5 406 174.8 393.2 178.3 387.2C180.2 384.4 182.4 388.3 182 394.5C181.5 403 180 410.1 179.2 415Z" fill="${back}"/>
          <path d="M177.5 408.9Q177.1 394.4 179.4 391.2Q180.4 399 179 410.7Z" fill="${ear}" opacity=".75"/>
          <path d="M168 414C165.7 406.3 161.7 393.6 164 386.3C165.8 382 169.1 386.3 170.5 392.4C172.6 400.8 174 407.1 173.9 413.9Z" fill="${fur}"/>
          <path d="M168.7 408.6Q165.1 395.5 165.6 389.4Q168.5 391.9 171 410.3Z" fill="${ear}" opacity=".83"/>
          <path d="M154.9 425.7C149.1 422.3 146.8 426.7 148.6 430.3C149.8 433.1 153.4 433.7 156.3 430.8Z" fill="${fur}"/>
          <path d="M156 417.5C160.8 413 169.3 415.8 173.4 421.8C177.1 427.5 175.6 434.6 169.2 436C162.3 437.4 151.3 435.7 151.7 429.8C151.9 425 153.1 420.4 156 417.5Z" fill="${fur}"/>
          <path d="M162 425.2C167.2 423.9 171.9 427.6 170.7 431.2C170.1 433.5 167.1 435 163.3 434.1L159.8 435.5C155.1 436.8 153.7 433.5 158.5 432.2C155.9 429.4 158.1 426 162 425.2Z" fill="${back}"/>
          <path d="M164.3 426.4Q168.7 426.4 169.1 429.1" fill="none" stroke="#f4f1df" stroke-width=".85" stroke-linecap="round" opacity=".66"/>
          <path d="M172.7 422.1Q175.3 426.9 175 432.4Q180.4 432.3 181.1 434.7C181.3 436.6 175.4 437.1 172.2 435.5Q169.5 430.2 169.8 425Z" fill="${fur}"/>
          <path d="M165.1 409.3C169.9 405.8 177.4 408.7 180.1 413C181.3 415.3 184.1 416.2 184.8 418.3C184.4 421.8 179.4 423.7 174.7 423.5C168.3 423.2 162.2 415.4 165.1 409.3Z" fill="${fur}"/>
          <path d="M177.6 418.1Q181.3 416.8 183.2 418.8Q180.7 422.3 176.8 421.3Z" fill="${cream}"/>
          <circle cx="177.4" cy="414.4" r="1.03" fill="#41463c"/>
          <circle cx="177.1" cy="414.1" r=".25" fill="#fff9eb"/>
          <path d="M184.1 417.6Q185.3 417.9 184.9 419.1L183.6 418.8Z" fill="#a38d81"/>
          <path d="M169 409.6Q171.7 408.3 174.1 409.5" fill="none" stroke="#fffaf0" stroke-width="1" stroke-linecap="round" opacity=".72"/>
        </g>
      </g>`;
    }

    if (count >= 3) {
      const orange = gradient('fox', golden ? '#eab77a' : '#e9b37c', '#ce8956', '#a75f40');
      const tail = gradient('fox-tail', golden ? '#e4aa70' : '#dfa575', '#c18050', '#975a3e');
      const dark = gradient('fox-paws', '#ad7855', '#8e634b', '#6d5141');
      animals += `<g data-animal="fox">
        <ellipse cx="465.5" cy="447.1" rx="35" ry="5.5" fill="${shadow}"/>
        <g data-visitor-body="fox">
          <path d="M469 432.3C478.8 433.6 482.4 426.9 488.2 424C492.5 421.8 496 420.9 498 421.8C497.1 429.6 493.6 439.3 485.2 442.4C478.4 444.5 471.5 442 468.1 438Z" fill="${tail}"/>
          <path d="M488.2 424C492.5 421.8 496 420.9 498 421.8C497.2 426.9 495.8 431.6 493.3 435.4C492.8 432.7 491 432.4 489.5 433.4C490.3 430.7 488.4 429.3 486.8 429.7C488.1 427.8 487.7 426 488.2 424Z" fill="${cream}"/>
          <path d="M475 436.5Q481.8 438.9 487.7 435.5" fill="none" stroke="#ecc393" stroke-width="1.1" stroke-linecap="round" opacity=".42"/>
          <path d="M465 436.6L468.2 443.1Q472.2 442.9 472.2 445.1Q468.8 447.1 464.6 445.2L462.3 438.5Z" fill="${dark}"/>
          <path d="M447.5 423.5C454.9 419.3 465.5 421.5 471.7 427.7C477.6 433.4 477.8 440.9 470.6 442.8C464.9 444.4 453.4 440.8 448.8 436.2C445.7 433.2 444.8 427.4 447.5 423.5Z" fill="${orange}"/>
          <path d="M446.9 425.6C449.4 425.5 454.6 428.2 456.2 432.1Q458.1 436.7 463.8 439.9C457.7 440.5 449.9 437.6 447.6 433.5Z" fill="${cream}"/>
          <path d="M454.9 435.8Q457.4 438.6 456.6 442.6Q461.3 442.2 461.8 444.5C461.7 446.2 456 446.5 453.3 445.2L451.7 438.7Z" fill="${orange}"/>
          <path d="M453.3 442.4Q456.4 443.3 460.4 443.6L461.8 444.5Q459.6 446.2 453.3 445.2Z" fill="${dark}"/>
          <path d="M446.1 420.7L439.7 403C445.5 404.3 450.6 408.4 452.5 414.4Z" fill="${orange}"/>
          <path d="M449.1 414.9L456.2 402.6Q460.4 410.4 457.4 420.5Z" fill="${tail}"/>
          <path d="M442.3 406.8L445.9 416.4L449.1 413.4Z" fill="#84624f"/>
          <path d="M453.1 413.2L455.9 406.8Q457.8 412.4 456.2 416Z" fill="#866351"/>
          <path d="M444.2 412.1C449.6 409.7 456.9 413.3 458.1 419.6C459.3 425.6 454.2 430.2 448.6 431.2C444.7 432 440.8 428.8 437.4 426.9L433.6 424.2L439.3 419.8C440.3 416.2 441.4 413.3 444.2 412.1Z" fill="${orange}"/>
          <path d="M434 424.5Q441.5 425.1 445.9 420.9Q447.5 427.1 452.1 427.1Q448.6 432.1 444.4 429.6Z" fill="${cream}"/>
          <path d="M432.9 423.5Q434.5 422.7 435.7 423.7L435 425.2Q433.1 425.4 432.9 423.5Z" fill="#4c473c"/>
          <circle cx="443.6" cy="419.1" r="1.02" fill="#3e3d32"/>
          <circle cx="443.3" cy="418.8" r=".25" fill="#fff0d7"/>
          <path d="M444.8 413.6Q448.5 412.4 451.5 415" fill="none" stroke="#f0c796" stroke-width=".95" stroke-linecap="round" opacity=".65"/>
          <path d="M458.6 425Q464.2 424.6 468.1 428.2" fill="none" stroke="#f0c796" stroke-width="1.1" stroke-linecap="round" opacity=".42"/>
        </g>
      </g>`;
    }
    return `<g data-tree-visitors="${count}" data-visitor-light="${golden ? 'warm' : 'day'}" aria-hidden="true"><defs>${definitions.join('')}</defs>${animals}</g>`;
  }

  root.TreeVisitors = Object.freeze({ render });
})(typeof window !== 'undefined' ? window : globalThis);
