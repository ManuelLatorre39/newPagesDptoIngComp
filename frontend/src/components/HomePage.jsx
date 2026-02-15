import { Link } from 'react-router'
import { useTheme } from '@/context/ThemeContext'
import { GraduationCap, Cpu, Monitor, Sun, Moon, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { COLOR_THEMES, getThemeVars } from '@/lib/colorThemes'
import { useState, useEffect } from 'react'
import { fetchSubject } from '@/services/api'

const SUBJECT_IDS = ['so', 'ayodc1']

const ICON_MAP = {
  so: Monitor,
  ayodc1: Cpu,
}

export default function HomePage() {
  const { isDark, toggleDark } = useTheme()
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const data = await Promise.all(
          SUBJECT_IDS.map(id => fetchSubject(id))
        )
        setSubjects(data)
      } catch (err) {
        console.error('Error cargando materias:', err)
      } finally {
        setLoading(false)
      }
    }
    loadSubjects()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Dark mode toggle */}
      <div className="absolute top-4 right-4 z-10">
        <Button variant="ghost" size="icon" onClick={toggleDark} className="h-9 w-9" title={isDark ? 'Modo claro' : 'Modo oscuro'}>
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Hero section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shadow-lg">
              <GraduationCap className="h-10 w-10" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Departamento de Ingeniería
            <br />
            <span className="text-primary">de Computadoras</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Universidad Nacional del Comahue — Facultad de Informática
          </p>
        </div>

        {/* Subject cards */}
        <div className="grid gap-6 md:grid-cols-2 animate-slide-up">
          {loading ? (
            <>
              <div className="h-[180px] rounded-xl border border-border/50 bg-muted/30 animate-pulse" />
              <div className="h-[180px] rounded-xl border border-border/50 bg-muted/30 animate-pulse" />
            </>
          ) : (
            subjects.map((subject) => {
              const Icon = ICON_MAP[subject.id] || Monitor
              const themeStyle = getThemeVars(subject.tema, isDark)
              return (
                <Link key={subject.id} to={`/${subject.id}`} className="no-underline group">
                  <div className="relative overflow-hidden rounded-xl border border-border/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 cursor-pointer min-h-[180px]" style={themeStyle}>
                    {/* Background gradient */}
                    <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-primary/5 to-accent/10 dark:from-primary/25 dark:via-primary/10 dark:to-background" />
                    
                    {/* Image background */}
                    {subject.imagen && (
                      <div className="absolute inset-0">
                        <img
                          src={subject.imagen}
                          alt=""
                          className="w-full h-full object-cover opacity-10 dark:opacity-15"
                        />
                      </div>
                    )}
                    
                    {/* Subtle glow accents */}
                    <div className="absolute -top-16 -left-16 w-48 h-48 bg-primary/10 dark:bg-primary/15 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-primary/10 dark:bg-primary/15 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Dot pattern */}
                    <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
                        backgroundSize: '20px 20px',
                      }} />
                    </div>

                    <div className="relative p-6 flex flex-col justify-between h-full">
                      <div>
                        <div className="h-12 w-12 bg-primary/15 dark:bg-primary/20 backdrop-blur-sm rounded-lg flex items-center justify-center mb-4 border border-primary/20">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <h2 className="text-xl font-bold leading-tight mb-1 text-foreground">{subject.titulo}</h2>
                        <p className="text-muted-foreground text-sm">{subject.frase || subject.descripcion}</p>
                      </div>

                      <div className="flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all mt-4">
                        Ingresar
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })
          )}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12">
          Seleccioná una materia para ver su contenido.
        </p>
      </div>
    </div>
  )
}
