import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent {
  isBookingModalOpen = false;
  isConsentModalOpen = false;

  featuredPost = {
    id: 1,
    title: 'The Art of Wedding Photography: Capturing Emotions That Last Forever',
    excerpt: 'Wedding photography is more than just taking pictures; it\'s about capturing the raw emotions, intimate moments, and timeless memories that couples will treasure for a lifetime.',
    content: 'Full article content here...',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'VisionFrame Team',
    date: '2025-01-15',
    readTime: '5 min read',
    category: 'Wedding Photography',
    tags: ['wedding', 'photography', 'emotions', 'tips']
  };

  blogPosts = [
    {
      id: 2,
      title: 'Corporate Video Production: Essential Tips for Success',
      excerpt: 'Learn the key elements that make corporate videos engaging and effective for your business communication.',
      image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600',
      author: 'VisionFrame Team',
      date: '2025-01-10',
      readTime: '4 min read',
      category: 'Videography',
      tags: ['corporate', 'video', 'business', 'tips']
    },
    {
      id: 3,
      title: 'Portrait Photography: Bringing Out Your Subject\'s Personality',
      excerpt: 'Discover techniques for creating compelling portraits that truly capture the essence of your subjects.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
      author: 'VisionFrame Team',
      date: '2025-01-05',
      readTime: '6 min read',
      category: 'Portrait Photography',
      tags: ['portrait', 'photography', 'lighting', 'personality']
    },
    {
      id: 4,
      title: 'Behind the Scenes: Equipment We Use for Professional Shoots',
      excerpt: 'Get an inside look at the professional equipment and tools we rely on for exceptional results.',
      image: 'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=600',
      author: 'VisionFrame Team',
      date: '2025-01-01',
      readTime: '3 min read',
      category: 'Equipment',
      tags: ['equipment', 'gear', 'professional', 'camera']
    },
    {
      id: 5,
      title: 'Event Photography: Capturing the Energy and Atmosphere',
      excerpt: 'Learn how to document events effectively while maintaining the natural flow and energy of the occasion.',
      image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=600',
      author: 'VisionFrame Team',
      date: '2024-12-28',
      readTime: '5 min read',
      category: 'Event Photography',
      tags: ['event', 'photography', 'energy', 'atmosphere']
    },
    {
      id: 6,
      title: 'Color Grading in Video Production: Creating the Perfect Mood',
      excerpt: 'Understanding how color grading can transform your video content and evoke specific emotions.',
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600',
      author: 'VisionFrame Team',
      date: '2024-12-25',
      readTime: '4 min read',
      category: 'Video Production',
      tags: ['color grading', 'video', 'mood', 'post-production']
    },
    {
      id: 7,
      title: 'Preparing for Your Photography Session: A Client\'s Guide',
      excerpt: 'Essential tips for clients to ensure they get the most out of their photography session.',
      image: 'https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=600',
      author: 'VisionFrame Team',
      date: '2024-12-20',
      readTime: '3 min read',
      category: 'Client Tips',
      tags: ['client', 'preparation', 'session', 'tips']
    }
  ];

  categories = [
    { name: 'All Posts', count: 7 },
    { name: 'Wedding Photography', count: 2 },
    { name: 'Videography', count: 2 },
    { name: 'Portrait Photography', count: 2 },
    { name: 'Equipment', count: 1 },
    { name: 'Client Tips', count: 1 }
  ];

  selectedCategory = 'All Posts';

  get filteredPosts() {
    if (this.selectedCategory === 'All Posts') {
      return this.blogPosts;
    }
    return this.blogPosts.filter(post => post.category === this.selectedCategory);
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  openBookingModal() {
    this.isBookingModalOpen = true;
  }

  closeBookingModal() {
    this.isBookingModalOpen = false;
  }

  openConsentModal() {
    this.isConsentModalOpen = true;
  }

  closeConsentModal() {
    this.isConsentModalOpen = false;
  }
}