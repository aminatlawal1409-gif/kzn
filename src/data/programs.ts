import type { Program } from '../types';

export const programs: Program[] = [
  {
    id: 1,
    title: 'Strength Training',
    description: 'Build raw power and muscle mass with our structured strength programs designed for all levels, from beginner to advanced lifters.',
    icon: 'Dumbbell',
    image: '/kz3.jpg',
    tag: 'Most Popular',
  },
  {
    id: 2,
    title: 'Cardio Fitness',
    description: 'Boost endurance, burn calories and improve cardiovascular health through dynamic cardio sessions with professional guidance.',
    icon: 'Heart',
    image: '/kz5.jpg',
    tag: 'High Energy',
  },
  {
    id: 3,
    title: 'Weight Loss',
    description: 'Targeted fat-burning programs combining HIIT, nutrition guidance and metabolic conditioning for sustainable weight loss results.',
    icon: 'TrendingDown',
    image: '/kz7.jpg',
    tag: 'Transformation',
  },
  {
    id: 4,
    title: 'Bodybuilding',
    description: 'Sculpt an elite physique with our professional bodybuilding programs focusing on muscle symmetry, definition and peak performance.',
    icon: 'Trophy',
    image: '/kz9.jpg',
    tag: 'Elite',
  },
  {
    id: 5,
    title: 'Personal Training',
    description: 'One-on-one sessions with certified trainers who build a custom plan around your unique goals, schedule and fitness level.',
    icon: 'User',
    image: '/kz11.jpg',
    tag: '1-on-1',
  },
  {
    id: 6,
    title: 'Group Fitness',
    description: 'High-energy group classes that build community while delivering serious results. Motivated by others, coached by experts.',
    icon: 'Users',
    image: '/kz13.jpg',
    tag: 'Community',
  },
];
