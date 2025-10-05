"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Github, 
  Mail, 
  Heart, 
  Calendar, 
  Users, 
  ExternalLink,
  Home,
  Info,
  CalendarDays,
  Star,
  BookOpen,
  Code,
  Bug,
  MessageCircle,
  Award,
  Twitter,
  Linkedin,
  Globe,
  Sparkles
} from 'lucide-react';
import { Button } from './button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Product',
      icon: <Sparkles className="w-5 h-5" />,
      links: [
        { name: 'Home', href: '/', internal: true, icon: <Home className="w-4 h-4" /> },
        { name: 'About', href: '/about', internal: true, icon: <Info className="w-4 h-4" /> },
        { name: 'Events', href: '/event', internal: true, icon: <CalendarDays className="w-4 h-4" /> },
        { name: 'Features', href: '/about#features', internal: true, icon: <Star className="w-4 h-4" /> },
      ]
    },
    {
      title: 'Resources',
      icon: <BookOpen className="w-5 h-5" />,
      links: [
        { name: 'Documentation', href: 'https://github.com/mukundsolanki/Schedulo#readme', internal: false, icon: <BookOpen className="w-4 h-4" /> },
        { name: 'API Reference', href: 'https://github.com/mukundsolanki/Schedulo/tree/main/backend', internal: false, icon: <Code className="w-4 h-4" /> },
        { name: 'Contributing', href: 'https://github.com/mukundsolanki/Schedulo/blob/main/CONTRIBUTING.md', internal: false, icon: <Heart className="w-4 h-4" /> },
        { name: 'Issues', href: 'https://github.com/mukundsolanki/Schedulo/issues', internal: false, icon: <Bug className="w-4 h-4" /> },
      ]
    },
    {
      title: 'Community',
      icon: <Users className="w-5 h-5" />,
      links: [
        { name: 'GitHub', href: 'https://github.com/mukundsolanki/Schedulo', internal: false, icon: <Github className="w-4 h-4" /> },
        { name: 'Contributors', href: '/about#contributors', internal: true, icon: <Award className="w-4 h-4" /> },
        { name: 'Discussions', href: 'https://github.com/mukundsolanki/Schedulo/discussions', internal: false, icon: <MessageCircle className="w-4 h-4" /> },
        { name: 'Peerlist', href: 'https://peerlist.io/mukundsolanki/project/schedulo-simplifying-event-scheduling-with-ease', internal: false, icon: <Globe className="w-4 h-4" /> },
      ]
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/mukundsolanki/Schedulo',
      icon: <Github className="w-5 h-5" />,
      hoverColor: 'hover:text-gray-900'
    },
    {
      name: 'Email',
      href: 'mailto:contact@schedulo.dev',
      icon: <Mail className="w-5 h-5" />,
      hoverColor: 'hover:text-blue-500'
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/scheduloapp',
      icon: <Twitter className="w-5 h-5" />,
      hoverColor: 'hover:text-sky-500'
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/company/schedulo',
      icon: <Linkedin className="w-5 h-5" />,
      hoverColor: 'hover:text-blue-600'
    }
  ];

  const stats = [
    { icon: <Calendar className="w-4 h-4" />, label: 'Events Created', value: '1000+' },
    { icon: <Users className="w-4 h-4" />, label: 'Active Users', value: '500+' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 border-t border-gray-200" role="contentinfo" aria-label="Footer">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-1.5 rounded-lg">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Schedulo
              </h3>
            </div>
            <p className="text-gray-600 mb-4 max-w-sm text-sm leading-relaxed">
              Streamline your event scheduling and management with our intuitive platform. 
              Create, manage, and organize events seamlessly.
            </p>
            
            {/* Compact Stats */}
            <div className="space-y-2">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center space-x-2 p-2 bg-white rounded-md shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                  <div className="bg-indigo-50 p-1.5 rounded-full">
                    <div className="w-3 h-3 text-indigo-600">{stat.icon}</div>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">{stat.label}</span>
                    <div className="text-sm font-bold text-indigo-600">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                <span className="text-indigo-500">{section.icon}</span>
                <span>{section.title}</span>
              </h4>
              <ul className="space-y-3" role="list">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.internal ? (
                      <Link 
                        href={link.href}
                        className="group flex items-center space-x-3 text-gray-600 hover:text-indigo-600 transition-all duration-200 hover:translate-x-1 py-1"
                        aria-label={`Navigate to ${link.name}`}
                      >
                        <span className="text-gray-400 group-hover:text-indigo-500 transition-colors duration-200">{link.icon}</span>
                        <span className="group-hover:font-medium">{link.name}</span>
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center space-x-3 text-gray-600 hover:text-indigo-600 transition-all duration-200 hover:translate-x-1 py-1"
                        aria-label={`${link.name} (opens in new tab)`}
                      >
                        <span className="text-gray-400 group-hover:text-indigo-500 transition-colors duration-200">{link.icon}</span>
                        <span className="group-hover:font-medium">{link.name}</span>
                        <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity duration-200" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 bg-gradient-to-r from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <p className="text-sm text-gray-600 font-medium">
                © {currentYear} Schedulo. All rights reserved.
              </p>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" />
                <span>by the</span>
                <a 
                  href="/about#contributors" 
                  className="text-indigo-600 hover:text-indigo-700 font-medium hover:underline transition-colors duration-200"
                  aria-label="View contributors"
                >
                  community
                </a>
              </div>
            </div>

            {/* License & Links */}
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8">
              <div className="flex items-center space-x-6">
                <a
                  href="https://github.com/mukundsolanki/Schedulo/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-indigo-600 transition-all duration-200 hover:font-medium flex items-center space-x-1"
                  aria-label="View MIT License (opens in new tab)"
                >
                  <BookOpen className="w-3 h-3" />
                  <span>MIT License</span>
                </a>
                <a
                  href="https://github.com/mukundsolanki/Schedulo/blob/main/CONTRIBUTING.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-indigo-600 transition-all duration-200 hover:font-medium flex items-center space-x-1"
                  aria-label="View Contributing Guidelines (opens in new tab)"
                >
                  <Heart className="w-3 h-3" />
                  <span>Contributing</span>
                </a>
              </div>
              
              {/* Enhanced Social Links */}
              <div className="flex items-center space-x-4">
                <span className="text-xs text-gray-400 uppercase tracking-wide hidden sm:block">Connect</span>
                <div className="flex items-center space-x-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 rounded-full bg-gray-100 text-gray-500 ${social.hoverColor} transition-all duration-200 hover:scale-110 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`}
                      aria-label={`Follow us on ${social.name} (opens in new tab)`}
                      title={`Follow us on ${social.name}`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;