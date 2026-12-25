const craftPhotos = import.meta.glob("../craftsmanship-*.webp", { eager: true, import: "default" });
const craftGallery = (photos, fallback) => {
  const available = photos.map(([n, caption]) => [craftPhotos[`../craftsmanship-${n}.webp`], caption]).filter(([src]) => src);
  return available.length >= 2 ? available : fallback;
};

export const detailData = {
  mastery: {
    title: "MASTERY",
    kicker: "The Sai Granito approach",
    heading: "From raw stone to refined excellence.",
    text: "Every exceptional slab is shaped through skilled craftsmanship, advanced machinery and meticulous attention to detail. Surface preparation, reinforcement, precision grinding and polishing help reveal the natural beauty of stone. From careful handling to the final finish, each stage contributes to the character and quality of the surface.",
    facts: [["Surface preparation","Careful preparation and reinforcement of the slab."],["Precision machinery","Grinding and polishing refine the natural surface."],["Final finish","Skilled attention to texture, edges and detail."]],
    images: craftGallery([[3,"Slab reinforcement"],[4,"Careful surface preparation"],[5,"Precision placement"],[6,"Skilled craftsmanship"]], [
      [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "Architectural precision",
      ],
      [
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85",
        "Careful material selection",
      ],
      [
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
        "Finishing with intention",
      ],
    ]),
    video: "mastery.mp4",
  },
  stone: {
    title: "STONE",
    kicker: "The natural collection",
    heading: "Nature, unrepeatable by design.",
    text: "Every block of natural stone carries a pattern formed over time. From expressive marble to durable granite and distinctive imported surfaces, each material brings its own movement, tone and personality to architectural spaces. Choose by colour, veining, finish and the feeling you want a space to express.",
    facts: [
      ["Marble", "Expressive veining and timeless elegance."],
      ["Granite", "Strength, depth and distinctive pattern."],
      ["Italian & exotic", "Individual colours and rare visual character."],
    ],
    images: [
      [
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
        "Marble and natural movement",
      ],
      [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "Stone in architectural spaces",
      ],
      [
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
        "Surface, tone and texture",
      ],
    ],
    video: "stone.mp4",
  },
  art: {
    title: "ART",
    kicker: "Stone as a creative medium",
    heading: "The art of the perfect finish.",
    text: "Art begins where nature meets craftsmanship. Through careful surface refinement, skilled hand-finishing and precision polishing, the natural textures, colours and intricate patterns of every slab are brought to life. Each finishing step helps transform raw material into a distinctive architectural surface.",
    facts: [["Natural character","Reveal the individual pattern of each slab."],["Hand finishing","Refine the surface with careful craftsmanship."],["Surface expression","Bring texture, colour and detail together."]],
    images: craftGallery([[1,"Precision edge finishing"],[2,"Surface grinding and refinement"],[5,"Preparing the natural surface"],[6,"Craftsmanship in every detail"]], [
      [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
        "Sculptural form and proportion",
      ],
      [
        "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85",
        "Architecture as art",
      ],
      [
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
        "Quiet luxury in detail",
      ],
    ]),
    video: "art.mp4",
  },
  material: {
    title: "MATERIAL ALCHEMISTS",
    kicker: "A closer look at surfaces",
    heading: "A study in texture, tone and finish.",
    text: "A surface changes how a room feels. Polished, honed and textured finishes respond to light in different ways, while colour and veining can create calm, drama or a strong architectural statement. The right selection begins with how a space will be used and experienced.",
    facts: [
      ["Surface & light", "Understand reflection, depth and tone."],
      ["Texture & touch", "Choose a finish that suits the design."],
      ["Made for the space", "Balance aesthetic and practical needs."],
    ],
    images: [
      [
        "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=85",
        "Polished surface and light",
      ],
      [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "Ivory tones and natural pattern",
      ],
      [
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
        "Texture, depth and finish",
      ],
    ],
    video: "mastery.mp4",
  },
  legacy: {
    title: "A LIVING LEGACY",
    kicker: "Since 1982 · Kishangarh, Rajasthan",
    heading: "A story rooted in Kishangarh.",
    text: "Sai Granito India traces its beginnings to 1982, when Shri Balmukund Heda envisioned a company dedicated to excellence in stone. Based in Kishangarh, Rajasthan, and part of the Heda Group, the company continues to build on that foundation of quality, vision and long-term relationships.",
    facts: [
      ["1982", "The beginning of the Sai Granito journey."],
      ["Kishangarh", "A home in Rajasthan’s marble city."],
      ["Heda Group", "A legacy of vision and enterprise."],
    ],
    images: [
      [
        "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85",
        "A legacy shaped by architecture",
      ],
      [
        "https://images.unsplash.com/photo-1503387762-592dead58ef4?auto=format&fit=crop&w=1400&q=85",
        "Enduring design language",
      ],
      [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
        "Built to stand the test of time",
      ],
    ],
    video: "six.mp4",
  },
  collections: {
    title: "THE COLLECTIONS",
    kicker: "Explore natural stone",
    heading: "Find the stone that defines your space.",
    text: "Marble offers distinctive veining and timeless elegance; granite brings strength and character; Italian and exotic stones introduce unique colours, patterns and visual depth. Share your project requirements with the team to explore suitable materials and available selections.",
    facts: [
      ["Marble", "Distinctive movement and classic appeal."],
      ["Granite", "Characterful surfaces with enduring strength."],
      ["Italian & exotic", "Memorable patterns and colours."],
    ],
    images: [
      [
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
        "Marble and expressive veining",
      ],
      [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "Natural stone for interiors",
      ],
      [
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
        "Explore tones and finishes",
      ],
    ],
    video: "stone.mp4",
  },
  craft: {
    title: "BEYOND THE SURFACE",
    kicker: "Craft & technology",
    heading: "Precision that respects nature.",
    text: "Great stonework starts with the right material and continues through careful cutting, finishing and quality checks. Technology helps achieve consistency, while skilled attention protects the individuality that makes every natural slab different.",
    facts: [
      ["Processing", "Careful steps from slab to finished surface."],
      ["Finishing", "Details that influence look and feel."],
      ["Quality", "Attention to consistency and presentation."],
    ],
    images: [
      [
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85",
        "Precision in every stage",
      ],
      [
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
        "The craft of finishing",
      ],
      [
        "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85",
        "Technology meets design",
      ],
    ],
    video: "art.mp4",
  },
};
