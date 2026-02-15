import { Button } from '@/components/ui/button'
import { Settings, Send, Terminal, Quote } from 'lucide-react'

export default function Header({ data, isAdmin, onEdit }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/50">
      {/* Background: gradient from primary, muted in light, richer in dark */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-primary/5 to-accent/10 dark:from-primary/25 dark:via-primary/10 dark:to-background" />

      {/* Subtle glow accent top-left */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/15 dark:bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-primary/10 dark:bg-primary/15 rounded-full blur-3xl" />

      {/* Dot pattern */}
      <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }} />
      </div>

      {data.imagen && (
        <div className="absolute inset-0">
          <img
            src={data.imagen}
            alt=""
            className="w-full h-full object-cover opacity-10 dark:opacity-15"
          />
        </div>
      )}

      <div className="relative px-8 py-10 sm:py-14 space-y-4">
        {/* University badge */}
        <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium tracking-wide uppercase">
          <div className="h-px w-8 bg-primary/40" />
          {data.universidad}
          {data.facultad && ` — ${data.facultad}`}
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-foreground">
          {data.titulo}
        </h1>

        {/* Frase - terminal style */}
        {data.frase && (
          <div className="inline-flex items-start gap-2 bg-card/80 dark:bg-black/30 backdrop-blur-sm rounded-lg px-4 py-2.5 font-mono text-sm border border-border/50">
            <Terminal className="h-4 w-4 text-green-500 dark:text-green-400 shrink-0 mt-0.5" />
            <span className="text-foreground/80 whitespace-pre-wrap">{data.frase}</span>
          </div>
        )}

        {/* Cita */}
        {data.cita && (
          <blockquote className="flex items-start gap-3 max-w-2xl mt-2">
            <Quote className="h-5 w-5 text-primary/50 shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground italic leading-relaxed">
              {data.cita}
            </p>
          </blockquote>
        )}

        {/* Actions row */}
        <div className="flex items-center gap-3 pt-2">
          {data.telegram && (
            <a
              href={data.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary/10 hover:bg-primary/20 dark:bg-primary/15 dark:hover:bg-primary/25 rounded-lg px-4 py-2 text-sm font-medium transition-colors border border-primary/20 text-foreground"
            >
              <Send className="h-4 w-4 text-primary" />
              Grupo de Telegram
            </a>
          )}
          {isAdmin && (
            <Button
              variant="outline"
              size="sm"
              onClick={onEdit}
              className="bg-primary/10 hover:bg-primary/20 border-primary/20"
            >
              <Settings className="h-4 w-4 mr-1" />
              Editar
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
