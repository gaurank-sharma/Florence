// ---------------------------------------------------------------------------
// FLORENCE — Project data (single source of truth)
//
// Images are Florence's own renders in  public/florence/  (f1.jpg … f12.jpg).
// `featured: true` items appear in the homepage hero slider + expanding works.
// The Work page shows everything.
// ---------------------------------------------------------------------------

const projects = [
  { id: 1,  title: "Skyline Suite",      category: "Residential",  location: "Master Bedroom",    year: "2024", img: "/florence/f6.jpg",  featured: true },
  { id: 2,  title: "Carrara Kitchen",    category: "Residential",  location: "Kitchen & Dining",  year: "2024", img: "/florence/f9.jpg",  featured: true },
  { id: 3,  title: "The Grand Banquet",  category: "Hospitality",  location: "Banquet Hall",      year: "2023", img: "/florence/f7.jpg",  featured: true },
  { id: 4,  title: "Teakwood Lounge",    category: "Residential",  location: "Living Room",       year: "2023", img: "/florence/f2.jpg",  featured: true },
  { id: 5,  title: "The Studio Offices", category: "Commercial",   location: "Workspace",         year: "2023", img: "/florence/f11.jpg", featured: true },
  { id: 6,  title: "Marble Retreat",     category: "Residential",  location: "Ensuite Bath",      year: "2022", img: "/florence/f12.jpg", featured: true },
  { id: 7,  title: "Twin Residences",    category: "Architecture", location: "Façade & Build",    year: "2022", img: "/florence/f8.jpg",  featured: true },
  { id: 8,  title: "Celebration Hall",   category: "Hospitality",  location: "Grand Ballroom",    year: "2022", img: "/florence/f5.jpg",  featured: true },
  { id: 9,  title: "Amber Kitchen",      category: "Residential",  location: "Modular Kitchen",   year: "2024", img: "/florence/f1.jpg" },
  { id: 10, title: "Golden Ballroom",    category: "Hospitality",  location: "Banquet Hall",      year: "2023", img: "/florence/f3.jpg" },
  { id: 11, title: "City-View Bedroom",  category: "Residential",  location: "Guest Suite",       year: "2023", img: "/florence/f4.jpg" },
  { id: 12, title: "Heritage Dining",    category: "Residential",  location: "Dining & Stair",    year: "2022", img: "/florence/f10.jpg" },
];

export const featured = projects.filter((p) => p.featured);

export default projects;
