import { SpotlightBackground } from "@/components/spotlight-background"
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function Portfolio() {
  const skills = [
    "C#",
    ".NET Core",
    "ASP.NET Core Web API",
    "PHP",
    "Laravel",
    "MVC",
    "Entity Framework",
    "PostgreSQL",
    "MS SQL",
    "Oracle",
    "Git",
    "JWT",
    "OOP",
  ]

  const experiences = [
    {
      period: "2024 - HAL-HAZIRDA",
      title: ".NET C# Backend Developer",
      company: "Vision Academy",
      description:
        "C# və .NET texnologiyalarından istifadə edərək RESTful API-ların hazırlanması. Məlumat bazası əməliyyatları üçün ADO.NET və Entity Framework vasitəsilə MS SQL Server ilə işləmək.",
      tech: ["C#", "ASP.NET Core", "MS SQL", "EF Core"],
    },
    {
      period: "2024 - 2025",
      title: "PHP Laravel Təcrübəçi",
      company: "Azərbaycan Texniki Universiteti",
      description:
        "Back-End Developer olaraq təcrübə proqramının tamamlanması. Müxtəlif layihə funksionallıqları üçün RESTful API-ların hazırlanması və PostgreSQL istifadə edərək 2 tam layihənin sıfırdan qurulması.",
      tech: ["PHP", "Laravel", "PostgreSQL", "REST API"],
    },
  ]

  return (
    <div className="relative min-h-screen font-sans selection:bg-primary/30">
      <SpotlightBackground />

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* Sol Sütun: Sabit Başlıq */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl animate-in fade-in slide-in-from-left duration-700">
                Telman Bayramov
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-800 sm:text-xl animate-in fade-in slide-in-from-left duration-700 delay-100">
                Backend Developer
              </h2>
              <p className="mt-4 max-w-xs leading-normal text-muted-foreground animate-in fade-in slide-in-from-left duration-700 delay-200">
                Müasir backend texnologiyaları ilə yüksək performanslı, təhlükəsiz və genişləndirilə bilən sistemlər
                qururam.
              </p>

              <nav className="nav hidden lg:block" aria-label="Səhifə içi keçidlər">
                <ul className="mt-16 w-max">
                  <li>
                    <a className="group flex items-center py-3 active" href="#about">
                      <span className="nav-indicator mr-4 h-px w-8 bg-slate-300 transition-all group-hover:w-16 group-hover:bg-slate-900 group-focus-visible:w-16 group-focus-visible:bg-slate-900 motion-reduce:transition-none"></span>
                      <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-900 group-focus-visible:text-slate-900">
                        Haqqımda
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="group flex items-center py-3" href="#experience">
                      <span className="nav-indicator mr-4 h-px w-8 bg-slate-300 transition-all group-hover:w-16 group-hover:bg-slate-900 group-focus-visible:w-16 group-focus-visible:bg-slate-900 motion-reduce:transition-none"></span>
                      <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-900 group-focus-visible:text-slate-900">
                        Təcrübə
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="group flex items-center py-3" href="#skills">
                      <span className="nav-indicator mr-4 h-px w-8 bg-slate-300 transition-all group-hover:w-16 group-hover:bg-slate-900 group-focus-visible:w-16 group-focus-visible:bg-slate-900 motion-reduce:transition-none"></span>
                      <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-900 group-focus-visible:text-slate-900">
                        Bacarıqlar
                      </span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            <ul
              className="ml-1 mt-8 flex items-center gap-5 animate-in fade-in slide-in-from-bottom duration-700 delay-500 text-slate-600"
              aria-label="Sosial media və əlaqə"
            >
              <li className="text-xs">
                <a
                  className="block hover:text-slate-900 transition-colors"
                  href="https://github.com/telmanbayramov"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="sr-only">GitHub</span>
                  <Github className="h-6 w-6" />
                </a>
              </li>
              <li className="text-xs">
                <a
                  className="block hover:text-slate-900 transition-colors"
                  href="https://www.linkedin.com/in/telman-bayramov-41140728b/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="sr-only">LinkedIn</span>
                  <Linkedin className="h-6 w-6" />
                </a>
              </li>
              <li className="text-xs">
                <a className="block hover:text-slate-900 transition-colors" href="mailto:telmanbayramov450@gmail.com">
                  <span className="sr-only">Email</span>
                  <Mail className="h-6 w-6" />
                </a>
              </li>
            </ul>
          </header>

          {/* Sağ Sütun: Skroll oluna biləəən məzmun */}
          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Haqqımda">
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 lg:sr-only">Haqqımda</h2>
              </div>
              <div>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  Mən <span className="text-slate-900 font-medium">C# .NET</span> və{" "}
                  <span className="text-slate-900 font-medium">PHP Laravel</span> sahəsində güclü bünövrəyə malik
                  həvəsli bir Backend Developerəm. Proqram təminatı sahəsindəki yolçuluğum müasir rəqəmsal təcrübələri
                  dəstəkləyən, yüksək performanslı və təhlükəsiz sistemlər qurmaq istəyindən qaynaqlanır.
                </p>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  Hazırda <span className="text-slate-900 font-medium">Sistem Arxitekturası</span> və{" "}
                  <span className="text-slate-900 font-medium">Məlumat Bazası Dizaynı</span> sahəsində biliklərimi
                  dərinləşdirirəm. PostgreSQL və MS SQL Server kimi bazalarla işləyərək məlumatların sürətini və
                  dürüstlüyünü təmin edirəm.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Kod yazmadığım vaxtlarda yeni texnologiyaları araşdırmağı, alqoritmik tapşırıqları həll etməyi və
                  mövcud iş axınlarını daha yaxşı performans üçün optimallaşdırmağı sevirəm.
                </p>
              </div>
            </section>

            <section
              id="experience"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
              aria-label="İş təcrübəsi"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 lg:sr-only">Təcrübə</h2>
              </div>
              <div>
                <ol className="group/list">
                  {experiences.map((exp, index) => (
                    <li key={index} className="mb-12">
                      <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-white lg:group-hover:shadow-sm lg:group-hover:border lg:group-hover:border-slate-100"></div>
                        <header
                          className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400 sm:col-span-2"
                          aria-label={exp.period}
                        >
                          {exp.period}
                        </header>
                        <div className="z-10 sm:col-span-6">
                          <h3 className="font-medium leading-snug text-slate-900">
                            <div>
                              <a
                                className="inline-flex items-baseline font-medium leading-tight text-slate-900 hover:text-primary focus-visible:text-primary group/link text-base"
                                href="#"
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${exp.title} - ${exp.company}`}
                              >
                                <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                                <span>
                                  {exp.title} ·{" "}
                                  <span className="inline-block">
                                    {exp.company}{" "}
                                    <ExternalLink className="inline-block h-4 w-4 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1" />
                                  </span>
                                </span>
                              </a>
                            </div>
                          </h3>
                          <p className="mt-2 text-sm leading-normal text-muted-foreground">{exp.description}</p>
                          <ul className="mt-4 flex flex-wrap gap-2" aria-label="İstifadə olunan texnologiyalar">
                            {exp.tech.map((t, i) => (
                              <li key={i}>
                                <Badge
                                  variant="secondary"
                                  className="bg-primary/10 text-primary border-none hover:bg-primary/20"
                                >
                                  {t}
                                </Badge>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section
              id="skills"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
              aria-label="Texniki bacarıqlar"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 lg:sr-only">Bacarıqlar</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, i) => (
                  <Badge
                    key={i}
                    variant="outline"
                    className="px-4 py-2 text-sm border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </section>

            <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
              <p>
                Bu portfel <span className="text-slate-400">Next.js</span>,{" "}
                <span className="text-slate-400">Tailwind CSS</span> və{" "}
                <span className="text-slate-400">Lucide İkonları</span> ilə hazırlanıb. Performans və əlçatanlıq üçün
                optimallaşdırılıb.
              </p>
              <p className="mt-2">© 2025 Telman Bayramov. Bütün hüquqlar qorunur.</p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  )
}
