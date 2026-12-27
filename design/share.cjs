const sharp = require("sharp");
const bg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="bg" cx=".78" cy=".5" r=".7"><stop stop-color="#163d89"/><stop offset=".7" stop-color="#0b1325"/><stop offset="1" stop-color="#060912"/></radialGradient><pattern id="p" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#548eff" opacity=".25"/></pattern></defs><rect width="1200" height="630" fill="url(#bg)"/><rect x="640" width="560" height="630" fill="url(#p)"/><g fill="none" stroke="#719fe2" stroke-width="2" opacity=".44"><ellipse cx="908" cy="315" rx="269" ry="142" transform="rotate(-24 908 315)"/><ellipse cx="908" cy="315" rx="269" ry="142" transform="rotate(24 908 315)"/></g><g font-family="Liberation Sans"><text x="70" y="173" font-size="26" letter-spacing="4" fill="#89bbff" font-weight="bold">SOFTWARE ENGINEER</text><text x="64" y="295" font-size="102" fill="white" font-weight="bold" letter-spacing="-4">Ankit Kishor<tspan fill="#4893ff">.</tspan></text><text x="70" y="370" font-size="38" fill="#c8d8f9">Backend · Cloud · DevOps</text><text x="70" y="487" fill="#9cbfff" font-size="27">ankitkishor.netlify.app</text></g></svg>`,
);
sharp("public/ak-chip.webp")
  .resize(470)
  .png()
  .toBuffer()
  .then((input) =>
    sharp(bg)
      .composite([{ input, left: 670, top: 69 }])
      .jpeg({ quality: 91 })
      .toFile("public/portfolio.jpg"),
  );
