
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  featured?: boolean;
  icon: string;
  githubUrl?: string;
  demoUrl?: string;
}

interface GameProject {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
  icon: string;
  image: string;
}
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  readonly nav = [
    'Home',
    'About',
    'Experience',
    'Projects',
    'Skills',
    'Blog',
    'Contact'
  ];

  activeFilter = 'All';

  readonly filters = [
    'All',
    'AI / GenAI',
    'Python',
    'Game',
    'Business'
  ];

  // =====================================
  // PERSONAL PRODUCTS & PROJECTS
  // =====================================

  readonly personalProjects: Project[] = [

    {
      title: 'NexaAI',
      category: 'AI / GenAI',
      description:
        'Full-stack Generative AI platform integrating Angular, ASP.NET Core, Python FastAPI, LLMs and AI-powered workflows.',
      tags: [
        'Angular',
        '.NET',
        'Python',
        'RAG',
        'LangGraph',
        'Ollama'
      ],
      featured: true,
      icon: '✦',
      githubUrl: 'https://github.com/binapani',
       demoUrl: '' // Add deployed URL
    },

    {
      title: 'LLM Chat API',
      category: 'AI / GenAI',
      description:
        'Conversational AI application using ASP.NET Core Web API with locally hosted language models through Ollama and Qwen 2.5.',
      tags: [
        '.NET',
        'C#',
        'Ollama',
        'Qwen',
        'LLM',
        'REST API'
      ],
      featured: true,
      icon: '◈',
      githubUrl: 'https://github.com/binapani',
       demoUrl: '' // Add deployed URL
    },

    {
      title: 'Career Discovery API',
      category: 'Python',
      description:
        'Python FastAPI backend exploring structured career discovery, API development, validation and automated testing.',
      tags: [
        'Python',
        'FastAPI',
        'Pydantic',
        'Pytest'
      ],
      icon: '⌁'
    },

   
   

  ];

  // =====================================
  //Game
  // =====================================
  readonly games: GameProject[] = [
  {
    id: 'sky-catch',
  title: 'Sky Catch',
  category: 'Mobile Arcade Game',
  description: 'A casual mobile game developed by Sky Catch Dev.',
  technologies: ['Unity', 'C#', 'Android'],
  status: 'Launching',
  icon: '☁',
  image: 'assets/games/sky-catch/sky-catch-icon.png'
  },
  // {
  //   id: 'color-rush',
  //   title: 'Color Rush',
  //   category: '2D Mobile Arcade Game',
  //   description: 'A colorful arcade game featuring matching, progressive levels and power-ups.',
  //   technologies: ['Unity 6', 'C#', '2D'],
  //   status: 'In Development',
  //   icon: '●',
  //   image:""
  // }
];
  // =====================================
  // CORPORATE PROJECT EXPERIENCE
  // =====================================

  readonly corporateProjects: Project[] = [

    {
      title: 'OT2 - One Touch',
      category: 'Recruitment',
      description:
        'Enterprise recruitment portal serving multiple regions across 32 countries. Contributed to project delivery, code reviews, client interaction and sprint execution.',
      tags: [
        'Angular 12',
        'Java',
        'Recruitment',
        'Enterprise'
      ],
      featured: true,
      icon: '🌐'
    },

    {
      title: 'Retail on Connected Service',
      category: 'Retail Analytics',
      description:
        'Enterprise retail analytics and reporting application supporting grocery retailers with business reporting and sales forecasting.',
      tags: [
        'C#',
        'ASP.NET 4.5',
        'SQL Server',
        'SSAS',
        'DevExpress'
      ],
      featured: true,
      icon: '▥'
    },

    {
      title: 'VSS - VitalSalesSuites',
      category: 'Insurance',
      description:
        'Insurance comparison web portal supporting policy comparisons and report generation.',
      tags: [
        'MVC 4',
        'jQuery',
        'SQL Server'
      ],
      icon: '▤'
    },

    {
      title: 'RRF - Robin Raina Foundation',
      category: 'Social Impact',
      description:
        'Web application supporting foundation and orphanage services.',
      tags: [
        'ASP.NET MVC',
        'Entity Framework',
        'LINQ',
        'SQL Server'
      ],
      icon: '♡'
    },

    {
      title: 'WinFlex Product Conversion',
      category: 'Insurance',
      description:
        'Insurance product development and conversion solutions for US insurance companies.',
      tags: [
        'ASP.NET',
        'C#',
        'SQL Server',
        'AngularJS'
      ],
      icon: '▣'
    }

  ];
// =====================================
  // GAME
  // =====================================

  openGame(gameId: string): void {
  const basePath = document.querySelector('base')?.getAttribute('href') || '/';

  window.location.href =
    `${basePath}games/${gameId}`;
}
  // =====================================
  // PERSONAL PROJECT FILTERING
  // =====================================

  get filteredProjects(): Project[] {

    if (this.activeFilter === 'All') {
      return this.personalProjects;
    }

    return this.personalProjects.filter(
      project => project.category === this.activeFilter
    );

  }

  get filteredCorporateProjects(): Project[] {
    return this.corporateProjects;
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
  }

  // =====================================
  // SMOOTH NAVIGATION
  // =====================================

  scrollTo(id: string): void {

    const targetId = id.toLowerCase();

    document
      .getElementById(targetId)
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

  }

}
