import { Service, Project, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Cocinas de Autor",
    description: "Diseñamos el corazón de tu hogar. Cocinas funcionales, modernas y con materiales de primera calidad que resisten el paso del tiempo.",
    iconName: "ChefHat"
  },
  {
    id: 2,
    title: "Placares y Vestidores",
    description: "Organización inteligente con acabados de lujo. Maximizamos tu espacio con sistemas de almacenamiento personalizados.",
    iconName: "Archive"
  },
  {
    id: 3,
    title: "Muebles a Medida",
    description: "Desde mesas de comedor hasta muebles de TV. Creamos piezas únicas que se adaptan perfectamente a tu estilo y dimensiones.",
    iconName: "Ruler"
  },
  {
    id: 4,
    title: "Remodelaciones Integrales",
    description: "Transformamos tus ambientes por completo. Asesoramiento, diseño y ejecución de obra con carpintería arquitectónica.",
    iconName: "Home"
  }
];

export const PORTFOLIO: Project[] = [
  {
    id: 1,
    title: "Isla Central Granito & Madera",
    category: "Cocinas",
    imageUrl: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Rack TV Flotante",
    category: "Living",
    imageUrl: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Placard con Varillado",
    category: "Vestidores",
    imageUrl: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Escritorio Home Office",
    category: "Oficina",
    imageUrl: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Cocina Gris Cemento",
    category: "Cocinas",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Vanitory Suspendido",
    category: "Baños",
    imageUrl: "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=800&auto=format&fit=crop"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Carolina Méndez",
    role: "Arquitecta",
    content: "La atención al detalle de Amueblathom es excepcional. Entendieron perfectamente los planos y la ejecución fue impecable."
  },
  {
    id: 2,
    name: "Julián Rivas",
    role: "Cliente Particular",
    content: "Mi cocina quedó mejor de lo que imaginaba. Los materiales son increíbles y cumplieron con los tiempos pactados."
  },
  {
    id: 3,
    name: "Estudio B&D",
    role: "Interioristas",
    content: "Socios estratégicos en nuestras obras. La calidad de los herrajes y terminaciones marca la diferencia."
  }
];

export const INSTAGRAM_URL = "https://www.instagram.com/amueblathom_cocinas/";
export const WHATSAPP_NUMBER = "5491100000000"; // Placeholder