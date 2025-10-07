import { useState, useEffect } from 'react';
import { Terminal, Code, Briefcase, GraduationCap, Mail, Github, MessageSquare, ChevronRight } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('profile');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sections = [
    { id: 'profile', label: 'profile.md', icon: Terminal },
    { id: 'experience', label: 'experience.md', icon: Briefcase },
    { id: 'projects', label: 'projects.md', icon: Code },
    { id: 'education', label: 'education.md', icon: GraduationCap },
  ];

  const experiences = [
    {
      company: 'SYNGENTA DIGITAL',
      location: 'India',
      role: 'Backend Developer',
      type: 'Contract / Remote',
      period: 'November 2024 - March 2025',
      highlights: [
        'Built Admin Portal Backend API using Java Spring Boot for 7+ APAC countries',
        'Implemented bulk notification system for thousands of users',
        'Created feature flags for country-specific releases',
        'Achieved 80%+ unit test coverage'
      ]
    },
    {
      company: 'PT SEKAWAN MEDIA INFORMATIKA',
      location: 'Malang, East Java',
      role: 'Mobile Developer',
      type: 'Contract / Hybrid',
      period: 'October 2023 - October 2024',
      highlights: [
        'Led mobile team building ERP system with React Native Expo',
        'Published apps to Google Play Store and App Store',
        'Migrated legacy POS from Apache Cordova to Flutter'
      ]
    },
    {
      company: 'PT INOVASI UTAMA NUSANTARA',
      location: 'Malang, East Java',
      role: 'Software Developer',
      type: 'Part-Time / Remote',
      period: 'December 2022 - August 2023',
      highlights: [
        'Developed food ordering application features',
        'Maintained code quality through reviews',
        'Published Android apps on Google Play Store'
      ]
    },
    {
      company: 'PUI PT DLI',
      location: 'UM Malang, East Java',
      role: 'Software Developer',
      type: 'Part-Time / Remote',
      period: 'April 2022 - December 2022',
      highlights: [
        'Developed mobile and web applications',
        'Designed system requirements from business needs',
        'Collaborated in development teams'
      ]
    }
  ];

  const projects = [
    {
      name: 'Assessment Link',
      client: 'Universitas Negeri Surabaya',
      description: 'Mobile app helping students craft quizzes and tests',
      highlights: [
        'Led team of 6 developers',
        'Implemented multilingual support (Indonesian, Malay, English)',
        'Bridged client-developer communication'
      ]
    },
    {
      name: 'EduAssess',
      client: 'Universitas Negeri Surabaya',
      description: 'Improved version of Assessment Link with admin tools',
      highlights: [
        'Developed mobile app and backend',
        'Enabled content updates and feedback exchange',
        'Gathered and implemented client requirements'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#1e1e2e] text-[#cdd6f4] font-mono">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        
        * {
          font-family: 'JetBrains Mono', 'Courier New', monospace;
        }
        
        .fade-in {
          animation: fadeIn 0.3s ease-in;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .highlight-line {
          border-left: 2px solid #89b4fa;
          padding-left: 12px;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #181825;
        }

        ::-webkit-scrollbar-thumb {
          background: #45475a;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #585b70;
        }
      `}</style>

      {/* Header */}
      <header className="border-b border-[#45475a] bg-[#181825] px-6 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-[#89b4fa]" />
            <span className="text-[#f5e0dc] font-semibold">eka@robyanto</span>
            <span className="text-[#6c7086]">~</span>
            <span className="text-[#a6e3a1]">/portfolio</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:robyantoeka@gmail.com" className="text-[#cba6f7] hover:text-[#f5e0dc] transition-colors">
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://github.com/ekarobyanto" target="_blank" rel="noopener noreferrer" className="text-[#cba6f7] hover:text-[#f5e0dc] transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://wa.me/62895339141738" target="_blank" rel="noopener noreferrer" className="text-[#cba6f7] hover:text-[#f5e0dc] transition-colors">
              <MessageSquare className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className="w-64 border-r border-[#45475a] bg-[#181825] min-h-[calc(100vh-57px)]">
          <div className="p-4">
            <div className="text-[#6c7086] text-xs uppercase tracking-wider mb-3 px-2">Explorer</div>
            <nav className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded transition-colors ${activeSection === section.id
                      ? 'bg-[#313244] text-[#89b4fa]'
                      : 'text-[#cdd6f4] hover:bg-[#313244]'
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{section.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Tech Stack */}
          <div className="p-4 border-t border-[#45475a]">
            <div className="text-[#6c7086] text-xs uppercase tracking-wider mb-3 px-2">Stack</div>
            <div className="space-y-2 text-xs">
              <div className="px-2">
                <div className="text-[#f9e2af] mb-1">Languages</div>
                <div className="text-[#a6adc8] space-y-0.5">
                  <div>• Dart, Java, Golang</div>
                  <div>• JavaScript, TypeScript</div>
                </div>
              </div>
              <div className="px-2">
                <div className="text-[#f9e2af] mb-1">Frameworks</div>
                <div className="text-[#a6adc8] space-y-0.5">
                  <div>• Flutter, React Native</div>
                  <div>• Spring, Fiber</div>
                </div>
              </div>
              <div className="px-2">
                <div className="text-[#f9e2af] mb-1">Database</div>
                <div className="text-[#a6adc8]">
                  <div>• PostgreSQL, SQL Server</div>
                  <div>• Firestore, Redis</div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto max-h-[calc(100vh-57px)]">
          <div className="p-8">
            {mounted && (
              <div className="fade-in max-w-4xl">
                {/* Profile Section */}
                {activeSection === 'profile' && (
                  <div className="space-y-6">
                    <div>
                      <h1 className="text-3xl font-bold text-[#f5e0dc] mb-2">Eka Robyanto</h1>
                      <div className="text-[#89b4fa] text-lg mb-4">Software Engineer</div>
                      <div className="text-[#a6adc8] space-y-1 text-sm">
                        <div>📍 Jln.Raya Candi V / 174, Jawa Timur</div>
                        <div>📧 robyantoeka@gmail.com</div>
                        <div>📱 +62895339141738</div>
                      </div>
                    </div>

                    <div className="bg-[#313244] border border-[#45475a] rounded-lg p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <ChevronRight className="w-4 h-4 text-[#89b4fa]" />
                        <span className="text-[#f5e0dc] font-semibold">About</span>
                      </div>
                      <p className="text-[#cdd6f4] leading-relaxed">
                        Passionate software engineer experienced in Java, Golang, Flutter, and React Native.
                        I specialize in building reliable and scalable applications while ensuring code quality
                        and maintainability. My background includes developing mobile and backend solutions,
                        with a focus on improving application performance and usability.
                      </p>
                    </div>
                  </div>
                )}

                {/* Experience Section */}
                {activeSection === 'experience' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-[#f5e0dc] mb-6">Professional Experience</h2>
                    {experiences.map((exp, idx) => (
                      <div key={idx} className="bg-[#313244] border border-[#45475a] rounded-lg p-6">
                        <div className="mb-4">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-[#89b4fa] font-semibold text-lg">{exp.company}</h3>
                            <span className="text-[#6c7086] text-sm">{exp.location}</span>
                          </div>
                          <div className="text-[#f5e0dc]">{exp.role}</div>
                          <div className="text-[#a6adc8] text-sm">{exp.type} • {exp.period}</div>
                        </div>
                        <div className="space-y-2">
                          {exp.highlights.map((highlight, hidx) => (
                            <div key={hidx} className="text-[#cdd6f4] text-sm highlight-line">
                              {highlight}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Projects Section */}
                {activeSection === 'projects' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-[#f5e0dc] mb-6">Projects</h2>
                    {projects.map((project, idx) => (
                      <div key={idx} className="bg-[#313244] border border-[#45475a] rounded-lg p-6">
                        <div className="mb-4">
                          <h3 className="text-[#89b4fa] font-semibold text-lg mb-1">{project.name}</h3>
                          <div className="text-[#a6adc8] text-sm mb-2">{project.client}</div>
                          <p className="text-[#cdd6f4]">{project.description}</p>
                        </div>
                        <div className="space-y-2">
                          {project.highlights.map((highlight, hidx) => (
                            <div key={hidx} className="text-[#cdd6f4] text-sm highlight-line">
                              {highlight}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Education Section */}
                {activeSection === 'education' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-[#f5e0dc] mb-6">Education</h2>
                    <div className="bg-[#313244] border border-[#45475a] rounded-lg p-6">
                      <h3 className="text-[#89b4fa] font-semibold text-lg mb-2">State University Of Malang</h3>
                      <div className="text-[#f5e0dc] mb-1">Informatic Engineering</div>
                      <div className="text-[#a6adc8] text-sm">2021 - 2025 (expected)</div>
                    </div>
                    <div className="bg-[#313244] border border-[#45475a] rounded-lg p-6">
                      <h3 className="text-[#89b4fa] font-semibold text-lg mb-2">Muhammadiyah High School 1 Malang</h3>
                      <div className="text-[#a6adc8] text-sm">2018 - 2021</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <footer className="border-t border-[#45475a] bg-[#181825] px-8 py-3 text-xs text-[#6c7086]">
            <div className="flex items-center justify-between max-w-4xl">
              <div className="flex items-center gap-4">
                <span>UTF-8</span>
                <span>•</span>
                <span>LF</span>
                <span>•</span>
                <span className="text-[#a6e3a1]">portfolio.tsx</span>
              </div>
              <div>Powered by React + Catppuccin Mocha</div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
