import writingIcon from '../assets/products/writing_2327400 1.png'
import designIcon from '../assets/products/design-tool.png'
import socialIcon from '../assets/products/social-media.png'
import operationIcon from '../assets/products/operation.png'
import portfolioIcon from '../assets/products/portfolio.png'

const stockCameraIcon = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 48 48%22%3E%3Crect x=%227%22 y=%2212%22 width=%2234%22 height=%2225%22 rx=%224%22 fill=%22%230daee0%22/%3E%3Cpath d=%22M16 12l2.5-4h11l2.5 4%22 fill=%22%230daee0%22/%3E%3Ccircle cx=%2224%22 cy=%2224.5%22 r=%227.5%22 fill=%22white%22/%3E%3Ccircle cx=%2224%22 cy=%2224.5%22 r=%224.5%22 fill=%22%230daee0%22/%3E%3C/svg%3E'

const products = [
  {
    id: 'ai-writing-pro',
    name: 'AI Writing Pro',
    description: 'Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.',
    price: 29,
    period: 'monthly',
    tag: 'Best Seller',
    tagType: 'best-seller',
    features: ['Unlimited AI generations', '50+ writing templates', 'Grammar checker'],
    icon: writingIcon,
  },
  {
    id: 'design-templates-pack',
    name: 'Design Templates Pack',
    description: '2000+ premium templates for social media, presentations, and marketing materials.',
    price: 49,
    period: 'one-time',
    tag: 'Popular',
    tagType: 'popular',
    features: ['2000+ templates', 'Monthly updates', 'Commercial license'],
    icon: designIcon,
  },
  {
    id: 'premium-stock-assets',
    name: 'Premium Stock Assets',
    description: 'Access millions of royalty-free photos, videos, and graphics for your projects.',
    price: 19,
    period: 'monthly',
    tag: 'New',
    tagType: 'new',
    features: ['10M+ assets', 'Commercial use', 'No attribution'],
    icon: stockCameraIcon,
  },
  {
    id: 'automation-toolkit',
    name: 'Automation Toolkit',
    description: 'Automate repetitive tasks and streamline your workflow with powerful tools.',
    price: 79,
    period: 'monthly',
    tag: 'Popular',
    tagType: 'popular',
    features: ['50+ automations', 'API access', 'Custom workflows'],
    icon: operationIcon,
  },
  {
    id: 'resume-builder-pro',
    name: 'Resume Builder Pro',
    description: 'Create professional resumes and cover letters that land interviews.',
    price: 15,
    period: 'one-time',
    tag: 'New',
    tagType: 'new',
    features: ['100+ templates', 'ATS optimization', 'Export to PDF'],
    icon: portfolioIcon,
  },
  {
    id: 'social-media-content-kit',
    name: 'Social Media Content Kit',
    description: 'Complete toolkit for creating engaging social media content across all platforms.',
    price: 39,
    period: 'monthly',
    tag: 'Best Seller',
    tagType: 'best-seller',
    features: ['5000+ assets', 'Scheduler included', 'Analytics dashboard'],
    icon: socialIcon,
  },
]

export default products
