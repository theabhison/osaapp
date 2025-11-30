import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class IndustryService {



  constructor() { }

  private industryData:any[]=[
    {
      industry: "Banking",
      title: "Banks go boundaryless",
      tagline: "Banking on innovation",
      summary: "We help you drive holistic growth with a secure, boundaryless, and humane approach.",
      cta: "Let's talk",
      image: {
        alt: "Lady looking at a credit card and smiling",
        url: "assets/image/ind1.jpg"
      },
      description: "Banking is moving beyond banks. As banking services become embedded in other sectors, firms are pushing their traditional boundaries to build cross-industry ecosystems and create value at every stage of the customer journey.",
      icon: "fas fa-university"
    },
    {
      industry: "Capital Markets",
      title: "Future-ready finance",
      tagline: "Accelerating capital transformation",
      summary: "Reimagining trading, investment, and risk management through digital-first solutions.",
      cta: "Explore capital solutions",
      image: {
        alt: "Graph showing market performance",
        url: "assets/image/ind2.jpg"
      },
      description: "Digital innovation enables capital market firms to respond to volatility, meet compliance, and create transparent ecosystems that deliver real-time value.",
      icon: "fas fa-chart-line"
    },
    {
      industry: "Communications, Media, and Information Services",
      title: "Connected experiences",
      tagline: "Powering digital storytelling",
      summary: "Delivering impactful engagement through intelligent media ecosystems.",
      cta: "Reimagine engagement",
      image: {
        alt: "Media player icons with vibrant background",
        url: "assets/image/ind3.jpg"
      },
      description: "As consumers demand seamless access to content, media and communication firms are reinventing content distribution and monetization strategies.",
      icon: "fas fa-broadcast-tower"
    },
    {
      industry: "Consumer Goods and Distribution",
      title: "Next-gen consumer connections",
      tagline: "Smarter supply, happier customers",
      summary: "Helping brands deliver personalized, data-driven experiences and supply chain agility.",
      cta: "Optimize delivery",
      image: {
        alt: "People shopping in a modern store",
        url: "/assets/image/ind4.jpg"
      },
      description: "Consumer goods companies are modernizing supply chains and using data to build customer intimacy across all touchpoints.",
      icon: "fas fa-shopping-cart"
    },
    {
      industry: "Education",
      title: "Learning reimagined",
      tagline: "Empowering educators and learners",
      summary: "Digital platforms designed for engagement, personalization, and remote readiness.",
      cta: "Innovate education",
      image: {
        alt: "Student attending virtual class",
        url: "assets/image/ind5.jpg"
      },
      description: "From K-12 to universities, educational institutions are embracing online models and intelligent learning systems to enhance student success.",
      icon: "fas fa-graduation-cap"
    },
    {
      industry: "Energy, Resources, and Utilities",
      title: "Powering sustainable futures",
      tagline: "Clean, connected, intelligent",
      summary: "Transforming operations to meet the demands of a digital and green economy.",
      cta: "Empower transformation",
      image: {
        alt: "Wind turbines and solar panels",
        url: "assets/image/ind6.jpg"
      },
      description: "With increased focus on sustainability, utilities are digitizing grids and operations to create greener, more resilient infrastructure.",
      icon: "fas fa-bolt"
    },
    {
      industry: "Healthcare",
      title: "Care beyond boundaries",
      tagline: "Smarter health, stronger systems",
      summary: "Helping organizations improve outcomes and access with patient-centric innovation.",
      cta: "Transform care",
      image: {
        alt: "Doctor using digital tablet",
        url: "assets/image/ind7.jpg"
      },
      description: "Healthcare is undergoing a digital revolution with data integration, AI diagnostics, and telemedicine improving care delivery.",
      icon: "fas fa-heartbeat"
    },
    {
      industry: "High Tech",
      title: "Building tomorrow",
      tagline: "Where intelligence meets agility",
      summary: "Accelerating innovation across products and platforms.",
      cta: "Create with tech",
      image: {
        alt: "Engineer working on microchip",
        url: "assets/image/ind8.jpg"
      },
      description: "High tech companies are pushing boundaries in AI, robotics, and IoT to deliver smarter devices and systems.",
      icon: "fas fa-microchip"
    },
    {
      industry: "Insurance",
      title: "Confidence through coverage",
      tagline: "Digital-first insurance journeys",
      summary: "Enabling customer trust with transparent, personalized digital policies.",
      cta: "Rethink insurance",
      image: {
        alt: "Man reviewing insurance claim on tablet",
        url: "assets/image/ind9.jpg"
      },
      description: "Insurers are modernizing operations and adopting intelligent platforms to enhance customer service and risk analysis.",
      icon: "fas fa-shield-alt"
    },
    {
      industry: "Life Sciences",
      title: "Innovating to heal",
      tagline: "Discovery meets delivery",
      summary: "Empowering research and patient engagement with digital solutions.",
      cta: "Advance science",
      image: {
        alt: "Scientist in lab",
        url: "assets/image/ind10.jpg"
      },
      description: "Life sciences companies are integrating digital tools in R&D, clinical trials, and patient support for greater efficiency and impact.",
      icon: "fas fa-dna"
    },
    {
      industry: "Manufacturing",
      title: "The future factory",
      tagline: "Smart, connected, resilient",
      summary: "Modernizing operations with automation, AI, and real-time analytics.",
      cta: "Transform production",
      image: {
        alt: "Robot arms in automated factory",
        url: "assets/image/ind11.jpg"
      },
      description: "Manufacturers are embracing Industry 4.0 with IoT, edge computing, and predictive maintenance to increase productivity.",
      icon: "fas fa-industry"
    },
    {
      industry: "Public Services",
      title: "Governance redefined",
      tagline: "Serving citizens smarter",
      summary: "Helping governments digitize services and deliver secure, inclusive experiences.",
      cta: "Modernize public service",
      image: {
        alt: "Citizen interacting with government portal",
        url: "assets/image/ind12.jpg"
      },
      description: "Digital transformation in the public sector is streamlining access, transparency, and trust in citizen services.",
      icon: "fas fa-building"
    },
    {
      industry: "Retail",
      title: "Experiences that connect",
      tagline: "Omnichannel retailing reimagined",
      summary: "Helping brands meet shoppers where they are—with personalization and agility.",
      cta: "Reinvent retail",
      image: {
        alt: "Customer using mobile phone in store",
        url: "assets/image/ind13.jpg"
      },
      description: "Retailers are merging physical and digital commerce to drive engagement, loyalty, and operational efficiency.",
      icon: "fas fa-store"
    },
    {
      industry: "Travel and Logistics",
      title: "Journeys made smarter",
      tagline: "Moving the world efficiently",
      summary: "Transforming experiences and operations across transport and logistics.",
      cta: "Optimize logistics",
      image: {
        alt: "Airplane on runway with cargo loading",
        url: "assets/image/ind14.jpg"
      },
      description: "The sector is adopting digital technologies to improve supply chain visibility, route planning, and passenger convenience.",
      icon: "fas fa-plane"
    }
  ]



  getIndustry(){
    return this.industryData;
  }


   getCourseById(id: any):  undefined {
      return this.industryData.find((course) => course.industry === id);
    }
}
