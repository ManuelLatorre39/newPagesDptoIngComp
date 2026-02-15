import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Pencil, Trash2, Megaphone, ExternalLink, AlertTriangle } from 'lucide-react'

function isCurrentWeek(dateStr) {
  try {
    const date = new Date(dateStr + 'T12:00:00')
    if (isNaN(date.getTime())) return false
    const now = new Date()
    const startOfWeek = new Date(now)
    const day = startOfWeek.getDay()
    const diff = day === 0 ? 6 : day - 1
    startOfWeek.setDate(startOfWeek.getDate() - diff)
    startOfWeek.setHours(0, 0, 0, 0)
    const endOfWeek = new Date(startOfWeek)
    endOfWeek.setDate(endOfWeek.getDate() + 6)
    endOfWeek.setHours(23, 59, 59, 999)
    return date >= startOfWeek && date <= endOfWeek
  } catch {
    return false
  }
}

export default function Novedades({ novedades, isAdmin, onAdd, onEdit, onDelete }) {
  if (!novedades.length && !isAdmin) return null

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-primary" />
            Novedades
          </CardTitle>
          {isAdmin && (
            <Button variant="outline" size="sm" onClick={onAdd}>
              <Plus className="h-4 w-4 mr-1" />
              Agregar
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {novedades.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hay novedades por el momento.</p>
        ) : (
          <div className="space-y-3">
            {novedades.map((novedad, i) => {
              const isNew = isCurrentWeek(novedad.fecha)
              return (
                <div
                  key={i}
                  className={`flex gap-3 items-start group rounded-lg p-3 transition-colors ${
                    isNew
                      ? 'bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50'
                      : 'hover:bg-muted/50'
                  }`}
                >
                  {isNew && (
                    <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5 animate-alert-bounce" />
                  )}
                  <Badge
                    variant={isNew ? 'destructive' : 'secondary'}
                    className={`shrink-0 mt-0.5 ${isNew ? 'bg-red-500 text-white' : ''}`}
                  >
                    {novedad.fecha}
                  </Badge>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${isNew ? 'font-semibold text-red-700 dark:text-red-300' : ''}`}>
                      {novedad.texto}
                    </p>
                    {novedad.links?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-1.5">
                        {novedad.links.map((link, j) => (
                          <a
                            key={j}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                          >
                            <ExternalLink className="h-3 w-3" />
                            {link.nombre}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                  {isAdmin && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit(i)}>
                        <Pencil className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => onDelete(i)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
