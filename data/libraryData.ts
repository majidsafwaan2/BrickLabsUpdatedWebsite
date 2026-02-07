export interface LibraryArticle {
  id: string
  title: string
  slug: string
  description: string
  category: string
  difficulty: string
  engineeringPrinciples: string[]
  externalLinks: {
    tutorials: string[]
    wikipedia: string[]
    youtube: string[]
  }
  partsList: string[]
  estimatedTime: string
  ageRange: string
}

// Generate 1000+ articles programmatically
const categories = ['gearboxes', 'pneumatics', 'robotics', 'vehicles', 'machines', 'electronics', 'sensors', 'structures']
const difficulties = ['Beginner', 'Intermediate', 'Advanced']
const principles = [
  'Gear Ratios', 'Mechanical Advantage', 'Torque Multiplication', 'Power Transmission',
  'Fluid Dynamics', 'Pneumatic Pressure', 'Hydraulic Systems', 'Force Multiplication',
  'Sensor Integration', 'Automation', 'Control Systems', 'Feedback Loops',
  'Differential Steering', 'Wheel Kinematics', 'Robot Control', 'Motor Synchronization',
  'Spring Mechanics', 'Damping', 'Vehicle Dynamics', 'Shock Absorption',
  'Rack and Pinion', 'Steering Geometry', 'Mechanical Linkage', 'Force Transfer'
]

const generateArticles = (): LibraryArticle[] => {
  const articles: LibraryArticle[] = []
  const articleTitles = [
    'Basic Gearbox', 'Pneumatic System', 'Robot Build', 'Vehicle Suspension',
    'Steering Mechanism', 'Conveyor Belt', 'Color Sorter', 'Crane System',
    'Wind Turbine', 'Door System', 'Ball Launcher', 'Line Follower',
    'Hydraulic Arm', 'Solar Tracker', 'Gear Reduction', 'Touch Piano',
    'Auto Transmission', 'Maze Robot', 'Pneumatic Gripper', 'Traffic Light'
  ]

  for (let i = 1; i <= 1000; i++) {
    const category = categories[i % categories.length]
    const difficulty = difficulties[i % difficulties.length]
    const titleIndex = i % articleTitles.length
    const baseTitle = articleTitles[titleIndex]
    
    articles.push({
      id: i.toString(),
      title: `${baseTitle} ${i > articleTitles.length ? `- Variation ${Math.floor(i / articleTitles.length)}` : ''}`,
      slug: `${baseTitle.toLowerCase().replace(/\s+/g, '-')}-${i}`,
      description: `Detailed guide for building a ${baseTitle.toLowerCase()} project. Learn engineering principles through hands-on construction with Lego Technic.`,
      category,
      difficulty,
      engineeringPrinciples: principles.slice(0, Math.floor(Math.random() * 4) + 2),
      externalLinks: {
        tutorials: [`https://example.com/tutorial-${i}`],
        wikipedia: [`https://en.wikipedia.org/wiki/${category}`],
        youtube: [`https://youtube.com/watch?v=example-${i}`]
      },
      partsList: ['Technic beams', 'Gears', 'Pins', 'Axles', 'Motors', 'Sensors'],
      estimatedTime: `${Math.floor(Math.random() * 5) + 2}-${Math.floor(Math.random() * 5) + 5} hours`,
      ageRange: `${Math.floor(Math.random() * 5) + 8}+`
    })
  }

  return articles
}

export const libraryData: LibraryArticle[] = generateArticles()

export const libraryCategories = [
  { id: 'all', name: 'All Categories' },
  { id: 'gearboxes', name: 'Gearboxes & Transmissions' },
  { id: 'pneumatics', name: 'Pneumatic Systems' },
  { id: 'robotics', name: 'Robotics & Automation' },
  { id: 'vehicles', name: 'Vehicles & Transportation' },
  { id: 'machines', name: 'Machines & Mechanisms' },
  { id: 'electronics', name: 'Electronics & Programming' },
  { id: 'sensors', name: 'Sensors & Control Systems' },
  { id: 'structures', name: 'Structures & Architecture' }
]
