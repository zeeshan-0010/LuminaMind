
import React from 'react';
import { LayoutDashboard, MessageCircle, Calendar, BookOpen, Users } from 'lucide-react';
import { View, Resource, PeerPost } from './types';

interface NavItem {
  id: View;
  label: string;
  icon: React.ElementType;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'chat', label: 'AI First-Aid', icon: MessageCircle },
  { id: 'booking', label: 'Book Session', icon: Calendar },
  { id: 'resources', label: 'Resource Hub', icon: BookOpen },
  { id: 'peer-support', label: 'Peer Support', icon: Users },
];

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 1,
    type: 'video',
    title: 'Mindful Breathing Exercise',
    description: 'A 5-minute guided video to help you calm your mind and reduce stress.',
    imageUrl: 'https://picsum.photos/seed/mindful/400/200',
  },
  {
    id: 2,
    type: 'audio',
    title: 'Deep Sleep Relaxation Audio',
    description: 'Listen to this calming audio track to help you fall asleep faster and sleep deeper.',
    imageUrl: 'https://picsum.photos/seed/sleep/400/200',
  },
  {
    id: 3,
    type: 'guide',
    title: 'Understanding Anxiety',
    description: 'An interactive guide to learn about the symptoms of anxiety and how to manage them.',
    imageUrl: 'https://picsum.photos/seed/anxiety/400/200',
  },
  {
    id: 4,
    type: 'video',
    title: 'Positive Affirmations for Students',
    description: 'Boost your confidence and start your day with these positive affirmations.',
    imageUrl: 'https://picsum.photos/seed/positive/400/200',
  },
   {
    id: 5,
    type: 'guide',
    title: 'Coping with Exam Stress',
    description: 'Practical tips and strategies to handle the pressure of exams effectively.',
    imageUrl: 'https://picsum.photos/seed/exam/400/200',
  },
  {
    id: 6,
    type: 'audio',
    title: 'Focus Music for Studying',
    description: 'Instrumental music designed to improve concentration and productivity.',
    imageUrl: 'https://picsum.photos/seed/study/400/200',
  },
];

export const MOCK_PEER_POSTS: PeerPost[] = [
    {
        id: 1,
        author: 'AnonymousStudent1',
        title: 'Feeling overwhelmed with coursework. Any tips?',
        content: "Lately, the amount of assignments and upcoming exams is really getting to me. I'm finding it hard to focus. How do you all manage?",
        replies: 12,
        timestamp: '2 hours ago'
    },
    {
        id: 2,
        author: 'CourageousCat',
        title: 'Small victory today: I attended all my classes!',
        content: "It might seem small, but I've been struggling with social anxiety and just getting to class has been a huge challenge. Proud of myself today.",
        replies: 25,
        timestamp: '8 hours ago'
    },
    {
        id: 3,
        author: 'QuietObserver',
        title: 'How to deal with roommate conflicts?',
        content: "My roommate and I have very different lifestyles and it's causing a lot of tension. Any advice on how to talk to them about it without making things worse?",
        replies: 7,
        timestamp: '1 day ago'
    }
];
