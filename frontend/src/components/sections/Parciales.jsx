import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Pencil, Trash2, CalendarDays, FileText, ExternalLink } from 'lucide-react'

export default function Parciales({ parciales, isAdmin, onAddFecha, onEditFecha, onDeleteFecha, onAddCalificacion, onEditCalificacion, onDeleteCalificacion }) {
  const { fechas = [], calificaciones = [] } = parciales
  if (!fechas.length && !calificaciones.length && !isAdmin) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-primary" />
          Parciales y Calificaciones
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Fechas */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium">Fechas de examen</h4>
            {isAdmin && (
              <Button variant="outline" size="sm" onClick={onAddFecha}>
                <Plus className="h-3 w-3 mr-1" /> Agregar
              </Button>
            )}
          </div>
          {fechas.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sin fechas definidas.</p>
          ) : (
            <div className="space-y-2">
              {fechas.map((f, i) => (
                <div key={i} className="flex items-center justify-between py-2 group">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">{f.fecha}</Badge>
                    <span className="text-sm">{f.nombre}</span>
                  </div>
                  {isAdmin && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEditFecha(i)}>
                        <Pencil className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => onDeleteFecha(i)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Calificaciones */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium">Calificaciones</h4>
            {isAdmin && (
              <Button variant="outline" size="sm" onClick={onAddCalificacion}>
                <Plus className="h-3 w-3 mr-1" /> Agregar
              </Button>
            )}
          </div>
          {calificaciones.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sin calificaciones publicadas.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {calificaciones.map((c, i) => (
                <div key={i} className="flex items-center gap-1 group">
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                  >
                    <FileText className="h-3 w-3" />
                    {c.nombre}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  {isAdmin && (
                    <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onEditCalificacion(i)}>
                        <Pencil className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => onDeleteCalificacion(i)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
