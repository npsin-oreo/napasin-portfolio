/* What a still figure needs beside the covers' kit (kit.js, copied from covers/_kit).
   Fig.scene(h): a scene 1600 wide and h high (fig.css shows it 1920 wide).
   Fig.text: a code or a number larger than the kit's 72 (a ticket, a code plate). Never smaller.
   Fig.arrow: the play glyph as a small arrow between two things.
   Fig.over(s): the piece drawn last lies over every other piece (a play button over a page). */
window.Fig = {
  scene: (h) => Kit.scene({ w: 1600, h }),
  text: (t, x, y, size, o) => {
    o = o || {}
    return `<text class="k-num${o.on === "lime" ? " on-lime" : ""}" style="font-size:${size}px;letter-spacing:${-size / 36}px" x="${x}" y="${y}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}>${t}</text>`
  },
  arrow: (s, cx, cy, size) => s.add(Kit.icon("play", cx - size / 2, cy - size / 2, size, { o: 0.6 })),
  over: (s) => { s.top.unshift(s.shadows.pop(), s.comps.pop().svg); return s },
}
