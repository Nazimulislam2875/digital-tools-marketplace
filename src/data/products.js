import writingIcon from '../assets/products/writing_2327400 1.png'
import designIcon from '../assets/products/design-tool.png'
import socialIcon from '../assets/products/social-media.png'
import portfolioIcon from '../assets/products/portfolio.png'
import operationIcon from '../assets/products/operation.png'
import packageIcon from '../assets/products/package.png'
import rocketIcon from '../assets/products/rocket.png'
import playIcon from '../assets/products/Play.png'

const products = [
  {
    id: 'wordcraft-pro',
    name: 'WordCraft Pro',
    description: 'A focused writing workspace for articles, briefs, and polished first drafts.',
    price: 12,
    period: 'monthly',
    tag: 'Popular',
    tagType: 'popular',
    features: ['Distraction-free editor', 'Reusable writing templates', 'Export to common formats'],
    icon: writingIcon,
  },
  {
    id: 'pixel-perfect-kit',
    name: 'Pixel Perfect UI Kit',
    description: 'A flexible collection of interface components for your next product design.',
    price: 29,
    period: 'one-time',
    tag: 'Best value',
    tagType: 'value',
    features: ['120+ interface components', 'Light and dark styles', 'Personal project license'],
    icon: designIcon,
  },
  {
    id: 'social-spark',
    name: 'Social Spark Planner',
    description: 'Plan a consistent social presence with an easy-to-use content calendar.',
    price: 8,
    period: 'monthly',
    tag: 'For creators',
    tagType: 'creator',
    features: ['Visual content calendar', 'Caption and post prompts', 'Campaign planning board'],
    icon: socialIcon,
  },
  {
    id: 'folio-studio',
    name: 'Folio Studio',
    description: 'Build a clean portfolio that puts your projects and process in focus.',
    price: 79,
    period: 'yearly',
    tag: 'Creative pick',
    tagType: 'creative',
    features: ['Customizable portfolio layouts', 'Project case study pages', 'Responsive presentation'],
    icon: portfolioIcon,
  },
  {
    id: 'workflow-flow',
    name: 'Workflow Flow',
    description: 'Keep projects moving with a lightweight system for tasks and team routines.',
    price: 15,
    period: 'monthly',
    tag: 'Team ready',
    tagType: 'team',
    features: ['Project workflow boards', 'Task and milestone views', 'Shared team workspace'],
    icon: operationIcon,
  },
  {
    id: 'launch-assets',
    name: 'Launch Assets Bundle',
    description: 'A practical starter pack of editable graphics for a product launch.',
    price: 24,
    period: 'one-time',
    tag: 'Bundle',
    tagType: 'bundle',
    features: ['Editable launch graphics', 'Web and social formats', 'Quick-start usage guide'],
    icon: packageIcon,
  },
  {
    id: 'focus-sprint',
    name: 'Focus Sprint',
    description: 'A simple planning toolkit for breaking big goals into focused work sessions.',
    price: 6,
    period: 'monthly',
    tag: 'Get focused',
    tagType: 'focus',
    features: ['Sprint planning templates', 'Progress check-ins', 'Personal goal tracker'],
    icon: rocketIcon,
  },
  {
    id: 'demo-deck',
    name: 'Demo Deck Templates',
    description: 'Tell a clear product story with presentation layouts made for demos.',
    price: 19,
    period: 'one-time',
    tag: 'New',
    tagType: 'new',
    features: ['12 presentation layouts', 'Editable slide components', 'Presenter notes prompts'],
    icon: playIcon,
  },
]

export default products
