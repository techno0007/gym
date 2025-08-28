import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const BlogSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Wellness Tips', 'Pose Tutorials', 'Mindfulness', 'Nutrition', 'Philosophy'];

  const blogPosts = [
    {
      id: 1,
      title: '5 Morning Yoga Poses to Start Your Day Right',
      excerpt: 'Discover simple yet powerful yoga poses that will energize your body and calm your mind for the day ahead.',
      category: 'Pose Tutorials',
      author: 'Sarah Chen',
      authorImage: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',
      date: 'August 25, 2024',
      readTime: '5 min read',
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',
      tags: ['Morning Practice', 'Beginner Friendly', 'Energy'],
      featured: true,
      content: `Starting your day with yoga can transform not just your morning, but your entire day. These five gentle yet invigorating poses are perfect for beginners and experienced practitioners alike.\n\n1. **Cat-Cow Stretch** - Awakens the spine and improves flexibility\n2. **Downward Facing Dog** - Energizes the entire body\n3. **Sun Salutation A** - A complete warm-up sequence\n4. **Warrior I** - Builds strength and confidence\n5. **Child's Pose** - Centers the mind and body`
    },
    {
      id: 2,
      title: 'The Science Behind Mindful Breathing',excerpt: 'Explore how conscious breathing techniques can reduce stress, improve focus, and enhance your overall well-being.',category: 'Mindfulness',author: 'Michael Rodriguez',authorImage: 'https://images.pixabay.com/photo-2016/11/21/12/42/beard-1845166_1280.jpg',date: 'August 22, 2024',readTime: '7 min read',image: 'https://images.pixabay.com/photo-2017/08/01/08/29/woman-2563491_1280.jpg',
      tags: ['Breathing', 'Science', 'Stress Relief'],
      featured: false,
      content: `Pranayama, or breath control, is one of the most powerful tools in yoga. Modern science is now validating what yogis have known for thousands of years about the profound effects of conscious breathing.`
    },
    {
      id: 3,
      title: 'Nourishing Your Body: Yoga and Nutrition',excerpt: 'Learn how to fuel your yoga practice with the right foods and discover the connection between mindful eating and mindful movement.',category: 'Nutrition',author: 'Emma Thompson',authorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',date: 'August 20, 2024',readTime: '6 min read',image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      tags: ['Nutrition', 'Mindful Eating', 'Energy'],
      featured: false,
      content: `The relationship between what we eat and how we practice yoga is profound. Discover how to nourish your body for optimal practice and recovery.`
    },
    {
      id: 4,
      title: 'Understanding the Eight Limbs of Yoga',excerpt: 'Dive deep into Patanjali\'s eight-fold path and discover how these ancient principles can guide your modern life.',
      category: 'Philosophy',
      author: 'David Kim',
      authorImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
      date: 'August 18, 2024',
      readTime: '10 min read',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
      tags: ['Philosophy', 'Yoga Sutras', 'Spiritual Growth'],
      featured: true,
      content: `The eight limbs of yoga, or Ashtanga, provide a comprehensive framework for living a meaningful and purposeful life. Let's explore each limb and its practical applications.`
    },
    {
      id: 5,
      title: 'Creating a Sacred Space at Home',excerpt: 'Transform any corner of your home into a peaceful sanctuary for your personal yoga and meditation practice.',category: 'Wellness Tips',author: 'Lisa Park',authorImage: 'https://images.pixabay.com/photo-2017/08/01/08/29/woman-2563491_1280.jpg',date: 'August 15, 2024',readTime: '4 min read',image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',
      tags: ['Home Practice', 'Sacred Space', 'Meditation'],
      featured: false,
      content: `Creating a dedicated space for your practice doesn't require a large room or expensive equipment. Here's how to create your own sacred sanctuary.`
    },
    {
      id: 6,
      title: 'Yoga for Better Sleep: Evening Sequences',excerpt: 'Discover gentle yoga poses and breathing techniques that will help you unwind and prepare for restful sleep.',category: 'Pose Tutorials',author: 'Sarah Chen',authorImage: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',date: 'August 12, 2024',readTime: '6 min read',image: 'https://images.pixabay.com/photo-2016/11/21/12/42/beard-1845166_1280.jpg',
      tags: ['Sleep', 'Evening Practice', 'Relaxation'],
      featured: false,
      content: `End your day with these calming yoga sequences designed to release tension and prepare your body and mind for deep, restorative sleep.`
    },
    {
      id: 7,
      title: 'The Power of Meditation in Daily Life',excerpt: 'Learn practical meditation techniques that you can incorporate into your busy schedule for greater peace and clarity.',category: 'Mindfulness',author: 'Michael Rodriguez',authorImage: 'https://images.pixabay.com/photo-2016/11/21/12/42/beard-1845166_1280.jpg',date: 'August 10, 2024',readTime: '8 min read',image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
      tags: ['Meditation', 'Daily Practice', 'Mindfulness'],
      featured: false,
      content: `Meditation doesn't require hours of sitting in silence. Discover how to weave mindfulness into your everyday activities for lasting transformation.`
    },
    {
      id: 8,
      title: 'Ayurveda and Yoga: Ancient Wisdom for Modern Wellness',
      excerpt: 'Explore the sister science of yoga and learn how Ayurvedic principles can enhance your practice and overall health.',
      category: 'Wellness Tips',
      author: 'Emma Thompson',
      authorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
      date: 'August 8, 2024',
      readTime: '9 min read',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      tags: ['Ayurveda', 'Holistic Health', 'Ancient Wisdom'],
      featured: false,
      content: `Ayurveda and yoga are sister sciences that work together to create balance and harmony in body, mind, and spirit. Learn how to integrate both practices.`
    }
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts?.filter(post => post?.category === selectedCategory);

  const featuredPost = blogPosts?.find(post => post?.featured);
  const regularPosts = filteredPosts?.filter(post => !post?.featured);

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Wellness Tips': return 'bg-green-100 text-green-700';
      case 'Pose Tutorials': return 'bg-blue-100 text-blue-700';
      case 'Mindfulness': return 'bg-purple-100 text-purple-700';
      case 'Nutrition': return 'bg-orange-100 text-orange-700';
      case 'Philosophy': return 'bg-indigo-100 text-indigo-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full mb-4">
            Yoga Blog
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Wisdom & Wellness
            <span className="block text-indigo-600 italic">Insights</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Deepen your understanding of yoga with our collection of articles on practice, philosophy, and mindful living.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories?.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-elevation'
                  : 'bg-gray-100 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {selectedCategory === 'All' && featuredPost && (
          <div className="mb-16">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl overflow-hidden shadow-elevation-lg">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/2 p-8 lg:p-12 text-white">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-white/20 text-white text-sm font-medium rounded-full mb-4">
                      Featured Article
                    </span>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ml-2 ${getCategoryColor(featuredPost?.category)}`}>
                      {featuredPost?.category}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl lg:text-4xl font-serif mb-4 leading-tight">
                    {featuredPost?.title}
                  </h3>
                  
                  <p className="text-indigo-100 text-lg mb-6 leading-relaxed">
                    {featuredPost?.excerpt}
                  </p>
                  
                  <div className="flex items-center mb-6">
                    <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                      <Image
                        src={featuredPost?.authorImage}
                        alt={featuredPost?.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-sm">
                      <div className="font-medium">{featuredPost?.author}</div>
                      <div className="text-indigo-200">{featuredPost?.date} • {featuredPost?.readTime}</div>
                    </div>
                  </div>
                  
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-indigo-700"
                    iconName="ArrowRight"
                    iconPosition="right"
                    iconSize={16}
                  >
                    Read Full Article
                  </Button>
                </div>
                
                <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-[400px]">
                  <Image
                    src={featuredPost?.image}
                    alt={featuredPost?.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:bg-gradient-to-r lg:from-indigo-600/20 lg:to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Regular Posts Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {regularPosts?.map((post) => (
            <article key={post?.id} className="bg-white rounded-2xl shadow-elevation hover:shadow-elevation-lg transition-all duration-300 overflow-hidden group">
              {/* Post Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post?.image}
                  alt={post?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(post?.category)}`}>
                    {post?.category}
                  </span>
                </div>
                
                {/* Read Time */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-xs font-medium text-gray-700">{post?.readTime}</span>
                </div>
              </div>

              <div className="p-6">
                {/* Post Header */}
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {post?.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {post?.excerpt}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post?.tags?.slice(0, 2)?.map((tag, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                  {post?.tags?.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{post?.tags?.length - 2}
                    </span>
                  )}
                </div>

                {/* Author & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full overflow-hidden mr-3">
                      <Image
                        src={post?.authorImage}
                        alt={post?.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-sm">
                      <div className="font-medium text-gray-900">{post?.author}</div>
                      <div className="text-gray-500">{post?.date}</div>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                    iconName="ArrowRight"
                    iconPosition="right"
                    iconSize={14}
                  >
                    Read
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More / Newsletter CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8 max-w-4xl mx-auto border border-indigo-100">
            <h3 className="text-2xl font-serif text-gray-900 mb-4">Stay Connected</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Get the latest yoga insights, wellness tips, and mindfulness practices delivered to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <Button
                variant="default"
                className="bg-indigo-600 hover:bg-indigo-700"
                iconName="Mail"
                iconPosition="left"
                iconSize={16}
              >
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;